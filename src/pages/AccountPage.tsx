import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, LifeBuoy, LogOut, ShieldCheck, Trash2 } from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';

const DEMO_EMAIL = 'demo@appdusalon.com';

const AccountPage = () => {
  const { user, signOut } = useAuth();
  const email = user?.email ?? '';
  const isDemo = email === DEMO_EMAIL;

  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const matches = typed.trim().toLowerCase() === email.toLowerCase() && email !== '';

  const deleteAccount = async () => {
    if (!matches || deleting) return;
    setDeleting(true);
    setError('');
    try {
      const { data, error: invokeError } = await supabase.functions.invoke('delete-account', {
        body: { confirmEmail: typed.trim() },
      });
      if (invokeError || !data?.success) {
        throw new Error(data?.error || 'La suppression n\'a pas pu aboutir.');
      }
      toast({ title: 'Compte supprimé', description: 'Votre compte et vos données ont été effacés.' });
      // Le compte n'existe plus côté serveur : on efface la session de cet appareil
      await supabase.auth.signOut({ scope: 'local' });
      window.location.assign('/auth');
    } catch (err) {
      setError(
        err instanceof Error && err.message && !/non-2xx|Failed to/i.test(err.message)
          ? err.message
          : 'La suppression n\'a pas pu aboutir. Vérifiez votre connexion et réessayez.'
      );
      setDeleting(false);
    }
  };

  const linkRow =
    'flex min-h-[56px] items-center gap-3 border-b border-border px-3 text-[15px] font-semibold text-foreground transition-colors last:border-b-0 hover:bg-muted active:bg-muted';
  const linkIcon = 'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground';

  return (
    <MainLayout>
      <div className="mx-auto max-w-xl space-y-6">
        <h1 className="font-display text-2xl font-bold tracking-tight md:hidden">Mon compte</h1>

        <div className="flex items-center gap-3 rounded-2xl bg-sidebar p-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sidebar-primary font-semibold text-sidebar-primary-foreground">
            {email[0]?.toUpperCase() || 'U'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground">Connecté avec</p>
            <p className="truncate text-sm font-medium text-white">{email}</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <Link to="/aide" className={linkRow}>
            <span className={linkIcon}><LifeBuoy className="h-[18px] w-[18px]" /></span>
            <span className="flex-1">Aide et contact</span>
            <ChevronRight className="h-[18px] w-[18px] text-muted-foreground" />
          </Link>
          <Link to="/confidentialite" className={linkRow}>
            <span className={linkIcon}><ShieldCheck className="h-[18px] w-[18px]" /></span>
            <span className="flex-1">Politique de confidentialité</span>
            <ChevronRight className="h-[18px] w-[18px] text-muted-foreground" />
          </Link>
        </div>

        <Button variant="outline" onClick={() => signOut()} className="h-12 w-full justify-center gap-2 rounded-2xl">
          <LogOut className="h-4 w-4" />
          Déconnexion
        </Button>

        <div className="space-y-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-4">
          <h2 className="font-display text-lg font-bold">Supprimer mon compte</h2>
          <p className="text-sm text-muted-foreground">
            Votre salon, vos clients, vos rendez-vous, vos encaissements et les accès de votre équipe
            sont effacés immédiatement. Cette action est définitive : rien ne peut être récupéré ensuite.
          </p>
          {isDemo ? (
            <p className="text-sm font-medium">Le compte de démonstration ne peut pas être supprimé.</p>
          ) : (
            <Button
              variant="outline"
              onClick={() => { setTyped(''); setError(''); setOpen(true); }}
              className="h-12 w-full justify-center gap-2 rounded-2xl border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
              Supprimer mon compte
            </Button>
          )}
        </div>
      </div>

      <AlertDialog open={open} onOpenChange={(next) => { if (!deleting) setOpen(next); }}>
        <AlertDialogContent className="max-w-[calc(100vw-32px)] rounded-2xl sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer définitivement votre compte ?</AlertDialogTitle>
            <AlertDialogDescription>
              Toutes vos données seront effacées et ne pourront pas être récupérées. Si vous voulez en
              garder une copie, exportez d'abord vos clients depuis l'onglet Clients.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-2">
            <Label htmlFor="confirm-email">Pour confirmer, saisissez votre adresse e-mail</Label>
            <Input
              id="confirm-email"
              type="email"
              inputMode="email"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder={email}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              disabled={deleting}
              className="h-12 text-base"
            />
            {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
          </div>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel disabled={deleting} className="h-12">Annuler</AlertDialogCancel>
            <Button
              variant="destructive"
              onClick={deleteAccount}
              disabled={!matches || deleting}
              className="h-12"
            >
              {deleting ? 'Suppression…' : 'Supprimer définitivement'}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </MainLayout>
  );
};

export default AccountPage;
