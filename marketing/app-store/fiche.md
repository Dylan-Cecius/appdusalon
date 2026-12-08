# Fiche App Store — L'app du salon

Textes prêts à coller dans App Store Connect (onglet « Distribution », version iOS 1.0).
Les longueurs maximales d'Apple sont indiquées entre parenthèses. Tout ce qui est entre
crochets [ ] est à compléter ou à confirmer par vous avant la soumission.

## Identité

| Champ | Texte | Longueur |
|---|---|---|
| Nom (30 max) | L'app du salon | 14 |
| Sous-titre (30 max) | Agenda, caisse et clients | 25 |
| Catégorie principale | Économie et entreprise | |
| Catégorie secondaire | Productivité | |
| Langue principale | Français | |

## Texte promotionnel (170 max — modifiable à tout moment sans nouvelle validation)

> Gérez votre salon depuis votre téléphone : rendez-vous, encaissements et fiches clients au même endroit.

## Mots-clés (100 max, séparés par des virgules, sans espace)

```
coiffeur,barbier,beauté,coiffure,rendez-vous,rdv,agenda,planning,caisse,clients,réservation,gestion
```

98 caractères. « salon » n'y figure pas volontairement : il est déjà dans le nom de l'app, et Apple
indexe le nom ; le répéter gaspillerait de la place.

## Description (4000 max)

```
L'app du salon réunit tout ce dont un salon de coiffure ou un barbier a besoin au quotidien : l'agenda, la caisse et le fichier clients. Elle a été pensée pour être utilisée debout, entre deux clients, avec une seule main.

VOTRE AGENDA, HEURE PAR HEURE
• Toute la journée d'un coup d'œil, de l'ouverture à la fermeture
• Touchez un créneau libre pour ajouter un rendez-vous
• Un agenda par collaborateur, ou toute l'équipe ensemble
• Passez d'un jour ou d'une semaine à l'autre en un geste

ENCAISSEZ EN DEUX TOUCHERS
• Vos services et vos produits en grandes tuiles, classés par catégorie
• Le panier se remplit au toucher, le total se calcule tout seul
• Paiement en espèces ou par carte, rattaché au bon collaborateur
• L'historique de tous vos encaissements

VOS CLIENTS, TOUJOURS AVEC VOUS
• Retrouvez un client par son nom ou son téléphone
• Nombre de visites, total dépensé, dernière venue
• Appelez-le ou envoyez-lui un SMS depuis sa fiche
• Vos notes : préférences, allergies, habitudes

SUIVEZ VOTRE ACTIVITÉ
• Chiffre d'affaires du jour, de la semaine et du mois
• Projection de fin de mois selon votre rythme actuel
• Évolution sur six mois
• Vos prochains rendez-vous dès l'écran d'accueil

ET AUSSI
• [Réservation en ligne par vos clients — à confirmer : disponible dès la sortie ?]
• [Rappels de rendez-vous par SMS et e-mail — à confirmer]
• Gestion des produits et des stocks
• Gestion de l'équipe et des horaires
• Export de vos données

Créez votre compte et commencez tout de suite avec l'agenda, la caisse et le fichier clients.

Une question ? Écrivez-nous : dylan.cecius@gmail.com
```

## Liens à fournir

| Champ | Valeur |
|---|---|
| URL d'assistance (obligatoire) | https://appdusalon.com/aide |
| URL de la politique de confidentialité (obligatoire) | https://appdusalon.com/confidentialite |
| URL marketing (facultatif) | https://appdusalon.com |
| Copyright | 2026 Dylan Cecius |

Les deux pages sont en ligne (coordonnées dans `src/lib/legal.ts`).

## Informations pour l'équipe de validation d'Apple

- **Compte de démonstration** : l'e-mail et le mot de passe du compte démo, ceux qu'utilise le bouton
  « Essayer la démo gratuite » de l'écran de connexion. À saisir dans « Informations de connexion ».
- **Notes** (à coller, en anglais car l'équipe est anglophone) :

```
L'app du salon is a management app for hair salons and barbershops (appointments, point of sale, customer records).
Use the demo account above, or tap "Essayer la démo gratuite" on the sign-in screen: it loads a full sample salon.
Main flows: bottom tabs "Agenda" (tap an empty slot to create an appointment), "Caisse" (tap services, then "Encaisser"), "Clients" (tap a customer).
Account deletion: "Plus" > "Mon compte" > "Supprimer mon compte". It is disabled for the shared demo account; create a new account from the sign-in screen to try it.
The app is in French. Contact: [YOUR NAME], [PHONE], [EMAIL].
```

## Captures d'écran

Dans `captures/`, au format iPhone 6,9 pouces (1290 × 2796 px), dans l'ordre d'affichage :

| Fichier | Légende | Écran montré |
|---|---|---|
| `1-accueil.png` | Votre journée en un coup d'œil | Accueil |
| `2-agenda.png` | Vos rendez-vous, heure par heure | Agenda |
| `3-caisse.png` | Encaissez en deux touchers | Caisse avec panier |
| `4-clients.png` | Vos clients, toujours avec vous | Liste des clients |
| `5-chiffres.png` | Suivez votre chiffre d'affaires | Courbe sur six mois |

Ce sont de vrais écrans de l'app, pris avec le compte de démonstration (noms et montants fictifs).
Les captures sans légende sont dans `captures/brutes/`. Pour les refaire après un changement de
l'app : lancer le serveur local, puis `node outils/capture.mjs captures outils` depuis ce dossier.

## Points à régler avant de soumettre

1. **Abonnement : réglé dans le code, à envoyer sur TestFlight.** L'app iPhone ne montre plus ni
   bouton « S'abonner », ni page Abonnement, ni lien vers les formules ; l'abonnement se gère
   uniquement sur appdusalon.com. Les captures ont été refaites dans ce mode. La fiche ne parle
   donc ni de prix ni de formules payantes : ne pas en rajouter.
2. **Politique de confidentialité et page d'assistance** : en ligne.
3. **Fonctions à confirmer** dans la description (réservation en ligne, rappels SMS et e-mail).
4. **Suppression de compte** : écran « Mon compte » ajouté ; la partie serveur (`delete-account`)
   installée sur Supabase ; reste à tester avec un compte d'essai.
5. **Statut de commerçant, contrats et coordonnées bancaires** dans App Store Connect.
