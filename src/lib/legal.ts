// Coordonnées de l'éditeur, affichées sur les pages Confidentialité et Aide.
// Une valeur vide s'affiche « à compléter » : ne pas publier tant qu'il en reste.
export const LEGAL = {
  publisherName: 'Dylan Cecius', // nom de l'entreprise ou de l'indépendant qui édite l'app
  publisherAddress: '',   // adresse postale, facultative
  companyNumber: '',      // numéro d'entreprise (BCE), facultatif
  contactEmail: 'dylan.cecius@gmail.com', // adresse e-mail d'assistance et de protection des données
  lastUpdated: '1er décembre 2026',
} as const;

export const legalValue = (value: string) => value || '[à compléter]';
