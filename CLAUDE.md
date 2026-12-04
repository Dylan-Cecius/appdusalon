# L'app du salon

Logiciel de gestion pour salons de coiffure et barbiers : agenda, caisse, clients,
équipe, stocks, statistiques, SMS et réservation en ligne. Le propriétaire est
coiffeur, pas développeur : il faut lui répondre en **français simple**, sans jargon.

- Site : https://appdusalon.com (GitHub Pages, fichier `public/CNAME`)
- App iPhone : le même site, emballé avec Capacitor (`ios/`, id `com.appdusalon.app`)
- Données et serveur : Supabase (base, connexion, fonctions dans `supabase/functions/`)

## Technique

- React 18 + TypeScript + Vite + Tailwind + shadcn/ui (`src/components/ui/`)
- Alias d'import : `@/` = `src/`
- Pages dans `src/pages/`, routes dans `src/App.tsx`, logique dans `src/hooks/`
- Fonctions serveur (Deno) : `supabase/functions/<nom>/index.ts`
- Migrations SQL : `supabase/migrations/` (ne jamais modifier une migration existante,
  en ajouter une nouvelle)
- API de réservation publique documentée dans `API_INTEGRATION.md`
- `README.md` est celui généré par Lovable, il ne décrit pas le projet actuel

## Commandes

```sh
npm install --legacy-peer-deps   # comme dans les workflows GitHub (dépendances en conflit)
npm run dev                      # serveur local sur le port 8080
npx vite build                   # vérifier que le projet compile avant de rendre la main
npm run lint
```

Il n'y a pas de tests automatisés : vérifier en compilant, puis dans le navigateur.

## Publication

- **Tout push sur `main` publie le site en ligne** (`.github/workflows/deploy-pages.yml`).
  Travailler sur une branche ; ne fusionner dans `main` qu'avec l'accord du propriétaire.
- L'app iPhone part sur TestFlight uniquement à la main
  (`.github/workflows/ios-testflight.yml`, lancé depuis GitHub Actions). Compiler l'app
  iPhone demande un Mac : impossible depuis Linux ou Windows.

## Règles importantes

- **Abonnements** (`src/hooks/useSubscriptionRights.ts`) :
  - `SUBSCRIPTION_GATING_ENABLED = false` : aucune fonction n'est bloquée pour l'instant.
    Ne passer à `true` que sur demande explicite (quand Stripe sera en mode réel).
  - `SUBSCRIPTIONS_PUBLIC = false` : la page Abonnement n'est visible que du propriétaire
    et du compte démo.
  - Dans l'app iPhone (`IS_STORE_APP`), **ne jamais afficher ni vendre d'abonnement**, ni
    renvoyer vers un paiement : Apple l'interdit. L'abonnement se gère sur le site.
- Ne jamais ajouter de secret (clé Stripe, clé Apple, clé de service Supabase) dans le
  code. Le fichier `.env` ne contient que des clés publiques Supabase.
- Tout le texte visible par l'utilisateur est en français.

## Style

- Thème : encre (fond sombre `#17132B`), violet et doré. Dans la caisse, les services sont
  en violet clair et les produits en doré clair.
- Penser mobile d'abord : beaucoup de pages ont une version mobile dédiée (onglets en bas).

## Messages de commit

En français, sous la forme `Zone : ce qui change`, compréhensible par un non-développeur.
Exemples tirés de l'historique :

- `Caisse : services en violet clair, produits en doré clair`
- `Menu : entrée « Stats » dans la rubrique Gestion`
- `App iPhone : abonnement retiré (géré uniquement sur le site)`
