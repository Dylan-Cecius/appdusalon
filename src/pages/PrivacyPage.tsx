import PublicPageLayout from '@/components/PublicPageLayout';
import { LEGAL, legalValue } from '@/lib/legal';

const PrivacyPage = () => {
  const email = legalValue(LEGAL.contactEmail);
  return (
    <PublicPageLayout
      title="Politique de confidentialité"
      subtitle={`Dernière mise à jour : ${LEGAL.lastUpdated}`}
    >
      <section>
        <p>
          L'app du salon est un outil de gestion pour salons de coiffure et barbiers : agenda, caisse et
          fichier clients. Cette page explique quelles données l'application enregistre, pourquoi, et
          comment les faire supprimer. Elle vaut pour le site appdusalon.com et pour l'application mobile.
        </p>
      </section>

      <section>
        <h2>Qui est responsable</h2>
        <p>
          L'application est éditée par {legalValue(LEGAL.publisherName)}
          {LEGAL.publisherAddress ? `, ${LEGAL.publisherAddress}` : ''}
          {LEGAL.companyNumber ? ` (numéro d'entreprise ${LEGAL.companyNumber})` : ''}.
        </p>
        <p>
          Pour toute question sur vos données : <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </section>

      <section>
        <h2>Les données que nous enregistrons</h2>
        <p>Uniquement ce que vous saisissez vous-même dans l'application :</p>
        <ul>
          <li><strong>Votre compte</strong> : adresse e-mail et mot de passe (conservé sous forme chiffrée, illisible pour nous).</li>
          <li><strong>Votre salon</strong> : nom, horaires, services, produits, stocks et membres de l'équipe.</li>
          <li><strong>Vos clients</strong> : nom, téléphone, e-mail et notes que vous ajoutez à leur fiche.</li>
          <li><strong>Votre activité</strong> : rendez-vous, encaissements (montant, moyen de paiement, date) et messages envoyés.</li>
        </ul>
        <p>
          L'application n'enregistre aucun numéro de carte bancaire. Elle n'utilise ni publicité, ni
          outil de suivi publicitaire, ni mesure d'audience, et n'accède ni à votre position, ni à vos
          contacts, ni à vos photos.
        </p>
      </section>

      <section>
        <h2>Pourquoi nous les utilisons</h2>
        <ul>
          <li>Faire fonctionner l'application : afficher votre agenda, vos encaissements et vos fiches clients.</li>
          <li>Vous connecter et protéger votre compte.</li>
          <li>Envoyer, à votre demande, des rappels de rendez-vous et des rapports d'activité.</li>
          <li>Répondre à vos demandes d'assistance.</li>
        </ul>
        <p>Vos données ne sont ni vendues, ni louées, ni utilisées à des fins publicitaires.</p>
      </section>

      <section>
        <h2>Les données de vos clients</h2>
        <p>
          Les fiches de vos clients vous appartiennent. Vous en êtes le responsable au sens du RGPD ;
          nous les hébergeons pour votre compte et n'y accédons que pour faire fonctionner le service ou
          vous dépanner à votre demande. Vous pouvez à tout moment les exporter ou supprimer la fiche
          d'un client depuis l'application.
        </p>
      </section>

      <section>
        <h2>Les prestataires qui traitent ces données</h2>
        <ul>
          <li><strong>Supabase</strong> : hébergement de la base de données et gestion de la connexion.</li>
          <li><strong>GitHub Pages</strong> : hébergement du site appdusalon.com.</li>
          <li><strong>Twilio</strong> : envoi des SMS, si vous utilisez cette fonction (numéro du destinataire et texte du message).</li>
          <li><strong>Resend</strong> : envoi des e-mails, si vous utilisez cette fonction (adresse du destinataire et contenu).</li>
          <li><strong>Stripe</strong> : paiement de l'abonnement souscrit sur le site. Stripe traite vos coordonnées bancaires ; nous n'y avons pas accès.</li>
        </ul>
        <p>
          Certains de ces prestataires sont établis aux États-Unis. Les transferts de données sont alors
          encadrés par les garanties prévues par le RGPD.
        </p>
      </section>

      <section>
        <h2>Combien de temps nous les gardons</h2>
        <p>
          Vos données sont conservées tant que votre compte existe. Lorsque vous supprimez votre compte,
          elles sont effacées de l'application immédiatement et de façon définitive.
        </p>
      </section>

      <section>
        <h2>Supprimer votre compte et vos données</h2>
        <p>
          Dans l'application : menu <strong>Plus</strong>, puis <strong>Mon compte</strong>, puis{' '}
          <strong>Supprimer mon compte</strong>. Le salon, les clients, les rendez-vous, les
          encaissements et les accès de votre équipe sont alors supprimés, et un éventuel abonnement
          est arrêté.
        </p>
        <p>
          Vous pouvez aussi le demander par e-mail à <a href={`mailto:${email}`}>{email}</a>, depuis
          l'adresse de votre compte.
        </p>
      </section>

      <section>
        <h2>Vos droits</h2>
        <p>
          Vous pouvez demander à consulter, corriger, récupérer ou effacer vos données, ou vous opposer
          à leur utilisation, en écrivant à <a href={`mailto:${email}`}>{email}</a>. Si vous estimez que
          vos droits ne sont pas respectés, vous pouvez saisir l'Autorité de protection des données
          (Belgique) : <a href="https://www.autoriteprotectiondonnees.be" target="_blank" rel="noreferrer">autoriteprotectiondonnees.be</a>.
        </p>
      </section>

      <section>
        <h2>Sécurité</h2>
        <p>
          Les échanges entre l'application et nos serveurs sont chiffrés, et l'accès à un salon est
          protégé par le mot de passe de son compte.
        </p>
      </section>

      <section>
        <h2>Modifications</h2>
        <p>
          Si cette politique change, la date en haut de page est mise à jour.
        </p>
      </section>
    </PublicPageLayout>
  );
};

export default PrivacyPage;
