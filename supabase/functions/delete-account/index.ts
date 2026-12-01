import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

// Suppression définitive du compte de l'utilisateur connecté.
// - Propriétaire d'un salon : le salon, toutes ses données et les accès de son équipe sont supprimés.
// - Membre d'une équipe : seul son accès est supprimé ; les données du salon restent au propriétaire.
// Exigée par Apple (App Store 5.1.1) et par le RGPD (droit à l'effacement).

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const DEMO_EMAIL = "demo@appdusalon.com";

// Tables rattachées à un salon, dans l'ordre de suppression (les dépendances d'abord)
const SALON_TABLES = [
  "stock_movements", "sms_logs", "sms_campaigns", "sms_settings", "activity_logs",
  "appointments", "transactions", "lunch_breaks", "custom_blocks", "todo_items",
  "opening_hours", "clients", "services", "products", "barbers", "staff",
  "employees", "user_roles",
];
// Tables rattachées directement au compte
const USER_TABLES = [
  "activity_logs", "appointments", "transactions", "lunch_breaks", "custom_blocks",
  "todo_items", "clients", "services", "barbers", "automated_reports",
  "salon_settings", "promo_code_usage", "subscribers", "employees", "user_roles",
];
// Lignes qu'un membre d'équipe a créées pour le salon : on les rend au propriétaire
const SHARED_TABLES = [
  "appointments", "transactions", "lunch_breaks", "custom_blocks", "todo_items",
  "clients", "services", "barbers", "activity_logs",
];

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
    status,
  });

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const admin = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { autoRefreshToken: false, persistSession: false } },
    );

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return json({ error: "Non connecté" }, 401);
    const { data: userData, error: userError } = await admin.auth.getUser(authHeader.replace("Bearer ", ""));
    const user = userData?.user;
    if (userError || !user) return json({ error: "Non connecté" }, 401);

    if (user.email === DEMO_EMAIL) {
      return json({ error: "Le compte de démonstration ne peut pas être supprimé." }, 403);
    }

    // Garde-fou : l'app envoie l'e-mail retapé par l'utilisateur
    const { confirmEmail } = await req.json().catch(() => ({}));
    if (!user.email || String(confirmEmail ?? "").trim().toLowerCase() !== user.email.toLowerCase()) {
      return json({ error: "L'adresse e-mail de confirmation ne correspond pas." }, 400);
    }

    const problems: string[] = [];
    const run = async (label: string, query: PromiseLike<{ error: { message: string } | null }>) => {
      const { error } = await query;
      if (error) {
        console.error(`[delete-account] ${label} : ${error.message}`);
        problems.push(label);
      }
    };

    // 1. Arrêter un éventuel abonnement payant, pour ne plus rien prélever
    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (stripeKey) {
      try {
        const stripe = new Stripe(stripeKey, { apiVersion: "2023-10-16" });
        const customers = await stripe.customers.list({ email: user.email, limit: 10 });
        for (const customer of customers.data) {
          const subs = await stripe.subscriptions.list({ customer: customer.id, status: "all", limit: 100 });
          for (const sub of subs.data) {
            if (["active", "trialing", "past_due", "unpaid", "incomplete"].includes(sub.status)) {
              await stripe.subscriptions.cancel(sub.id);
            }
          }
        }
      } catch (err) {
        // On ne supprime pas le compte si l'abonnement n'a pas pu être arrêté
        console.error("[delete-account] Stripe :", err);
        return json({ error: "Impossible d'arrêter votre abonnement. Réessayez ou contactez l'assistance." }, 502);
      }
    }

    // 2. Salons dont l'utilisateur est propriétaire
    const { data: salons, error: salonsError } = await admin
      .from("salons").select("id").eq("owner_user_id", user.id);
    if (salonsError) throw new Error(salonsError.message);
    const salonIds = (salons ?? []).map((s) => s.id);

    const teamUserIds = new Set<string>();
    if (salonIds.length > 0) {
      for (const table of ["employees", "user_roles"]) {
        const { data } = await admin.from(table).select("user_id").in("salon_id", salonIds);
        for (const row of data ?? []) {
          if (row.user_id && row.user_id !== user.id) teamUserIds.add(row.user_id);
        }
      }
      for (const table of SALON_TABLES) {
        await run(`${table} (salon)`, admin.from(table).delete().in("salon_id", salonIds));
      }
    } else {
      // Membre d'une équipe : ce qu'il a saisi pour le salon reste au propriétaire
      const { data: role } = await admin
        .from("user_roles").select("salon_id").eq("user_id", user.id).maybeSingle();
      if (role?.salon_id) {
        const { data: salon } = await admin
          .from("salons").select("owner_user_id").eq("id", role.salon_id).maybeSingle();
        if (salon?.owner_user_id && salon.owner_user_id !== user.id) {
          for (const table of SHARED_TABLES) {
            await run(
              `${table} (transfert)`,
              admin.from(table).update({ user_id: salon.owner_user_id })
                .eq("user_id", user.id).eq("salon_id", role.salon_id),
            );
          }
        }
      }
    }

    // 3. Données rattachées directement au compte
    for (const table of USER_TABLES) {
      await run(`${table} (compte)`, admin.from(table).delete().eq("user_id", user.id));
    }
    await run("subscribers (e-mail)", admin.from("subscribers").delete().eq("email", user.email));
    await run("profiles", admin.from("profiles").delete().eq("id", user.id));
    if (salonIds.length > 0) {
      await run("salons", admin.from("salons").delete().in("id", salonIds));
    }

    // 4. Comptes de connexion : l'équipe du salon supprimé, puis l'utilisateur
    for (const teamUserId of teamUserIds) {
      const { error } = await admin.auth.admin.deleteUser(teamUserId);
      if (error) console.error(`[delete-account] accès équipe ${teamUserId} : ${error.message}`);
    }
    const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);
    if (deleteError) {
      console.error("[delete-account] compte :", deleteError.message, "| étapes en échec :", problems.join(", "));
      return json({ error: "La suppression n'a pas pu aboutir. Contactez l'assistance." }, 500);
    }

    console.log(`[delete-account] compte ${user.id} supprimé`, problems.length ? `(étapes en échec : ${problems.join(", ")})` : "");
    return json({ success: true });
  } catch (error) {
    console.error("[delete-account]", error);
    return json({ error: "La suppression n'a pas pu aboutir. Contactez l'assistance." }, 500);
  }
});
