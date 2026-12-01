import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import logoImg from '@/assets/logo-dore.png';

interface PublicPageLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

/** Mise en page des pages publiques (Confidentialité, Aide) : lisibles sans être connecté. */
const PublicPageLayout = ({ title, subtitle, children }: PublicPageLayoutProps) => (
  <div className="min-h-screen bg-background">
    <header className="bg-sidebar px-5 pb-10 pt-[calc(env(safe-area-inset-top)+20px)] text-white">
      <div className="mx-auto max-w-2xl">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-sidebar-foreground hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Retour à l'app
        </Link>
        <div className="mt-4 flex items-center gap-3">
          <img src={logoImg} alt="" className="h-10 w-10 rounded-xl" />
          <span className="font-display text-lg font-bold">L'app du salon</span>
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-2 text-[15px] text-sidebar-foreground">{subtitle}</p>}
      </div>
    </header>
    <main className="mx-auto -mt-5 max-w-2xl rounded-t-[28px] bg-background px-5 pb-[calc(env(safe-area-inset-bottom)+48px)] pt-8">
      <div className="space-y-8 text-[15px] leading-relaxed text-foreground [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-tight [&_li]:ml-5 [&_li]:list-disc [&_section]:space-y-3 [&_ul]:space-y-1.5">
        {children}
      </div>
      <footer className="mt-12 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-6 text-sm text-muted-foreground">
        <Link to="/aide" className="underline">Aide</Link>
        <Link to="/confidentialite" className="underline">Confidentialité</Link>
        <Link to="/" className="underline">Ouvrir l'app</Link>
      </footer>
    </main>
  </div>
);

export default PublicPageLayout;
