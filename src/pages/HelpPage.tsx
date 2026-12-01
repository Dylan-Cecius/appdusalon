import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import PublicPageLayout from '@/components/PublicPageLayout';
import { LEGAL, legalValue } from '@/lib/legal';

const QUESTIONS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'Comment ajouter un rendez-vous ?',
    answer: (
      <>Ouvrez l'onglet <strong>Agenda</strong> et touchez un créneau libre, ou le bouton <strong>+</strong> en bas à droite. Choisissez le service et le collaborateur, puis validez.</>
    ),
  },
  {
    question: 'Comment encaisser un client ?',
    answer: (
      <>Ouvrez l'onglet <strong>Caisse</strong>, touchez les services ou les produits vendus, puis <strong>Encaisser</strong>. Choisissez le moyen de paiement et confirmez.</>
    ),
  },
  {
    question: 'Comment ajouter mes services et mes prix ?',
    answer: (
      <>Menu <strong>Plus</strong>, puis <strong>Services</strong>. Chaque service a un nom, une durée et un prix ; il apparaît ensuite dans l'agenda et dans la caisse.</>
    ),
  },
  {
    question: 'Comment retrouver ou modifier une fiche client ?',
    answer: (
      <>Ouvrez l'onglet <strong>Clients</strong> et cherchez par nom ou par téléphone. Touchez la fiche pour l'ouvrir, puis <strong>Modifier</strong>.</>
    ),
  },
  {
    question: "J'ai oublié mon mot de passe",
    answer: (
      <>Sur l'écran de connexion, touchez <strong>Mot de passe oublié</strong> et saisissez votre adresse e-mail : vous recevrez un lien pour en choisir un nouveau.</>
    ),
  },
  {
    question: 'Comment supprimer mon compte ?',
    answer: (
      <>Menu <strong>Plus</strong>, puis <strong>Mon compte</strong>, puis <strong>Supprimer mon compte</strong>. La suppression est immédiate et définitive : salon, clients, rendez-vous et encaissements sont effacés.</>
    ),
  },
];

const HelpPage = () => {
  const email = legalValue(LEGAL.contactEmail);
  return (
    <PublicPageLayout title="Aide" subtitle="Les réponses aux questions les plus fréquentes, et comment nous joindre.">
      <section>
        <h2>Nous contacter</h2>
        <p>Une question, un problème, une idée ? Écrivez-nous, nous répondons par e-mail.</p>
        <a
          href={`mailto:${email}`}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-primary px-5 !text-primary-foreground !no-underline"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          {email}
        </a>
      </section>

      <section>
        <h2>Questions fréquentes</h2>
        <div className="divide-y divide-border rounded-2xl border border-border bg-card">
          {QUESTIONS.map(({ question, answer }) => (
            <details key={question} className="group px-4">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-3 font-semibold [&::-webkit-details-marker]:hidden">
                {question}
                <span className="text-xl text-muted-foreground transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="pb-4 text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section>
        <h2>Vos données</h2>
        <p>
          Ce que l'application enregistre et comment le faire supprimer est expliqué dans la{' '}
          <Link to="/confidentialite">politique de confidentialité</Link>.
        </p>
      </section>
    </PublicPageLayout>
  );
};

export default HelpPage;
