# Meta (Facebook + Instagram) — Campagne 1, prête à saisir

Statut : **brouillon, rien n'est lancé ni dépensé.** À saisir dans le Gestionnaire de publicités
(adsmanager.facebook.com) et à laisser en brouillon tant que le montant et la date ne sont pas validés.

Version écrite pour le scénario **Petit** du plan (`../plan-campagnes.md`) : **5 € par jour, 10 jours,
plafond 50 €**. Pour les autres scénarios, seuls le budget, la durée et (pour « Confortable ») l'objectif
changent : voir la fin du document.

Les intitulés du Gestionnaire changent souvent. Si un champ ne porte pas exactement le nom écrit ici,
prenez le plus proche et notez-le pour moi.

---

## Niveau 1 — La campagne

| Champ | À saisir |
|---|---|
| Type d'achat | Enchères |
| Objectif | **Trafic** |
| Nom de la campagne | `ADS_BE-FR_Test1_Trafic_2027-01` |
| Catégories publicitaires spéciales | Aucune |
| Test A/B | Désactivé |
| Budget de la campagne Advantage (budget réparti automatiquement) | **Désactivé** — le budget se règle à l'étage en dessous |
| Limite de dépenses de la campagne (si le champ est proposé) | **50 €** |

Pourquoi « Trafic » et pas « Prospects » ou « Ventes » : ces objectifs ont besoin du pixel (le petit code
qui signale les inscriptions à Meta). Il n'y en a pas sur le site. Avec « Trafic », Meta cherche
simplement des gens qui cliquent.

## Niveau 2 — L'ensemble de publicités (un seul)

| Champ | À saisir |
|---|---|
| Nom | `BE-FR_Gerants-salons_23-60` |
| Lieu de conversion | Site web |
| Objectif de performance | **Maximiser le nombre de clics sur un lien** (ne pas choisir « vues de la page de destination » : il faut le pixel) |
| Contenu dynamique | Désactivé |
| Budget | **Budget quotidien : 5,00 €** |
| Date de début | Un lundi à 07h00 — [DATE À DÉCIDER ; proposition : lundi 4 ou 11 janvier 2027] |
| Date de fin | **Obligatoire** : 10 jours plus tard à 23h00 (la campagne s'arrête seule) |
| Bénéficiaire et payeur (obligatoire en Europe) | Votre nom ou celui de votre entreprise : [À COMPLÉTER] |
| Lieux | Belgique → retirer « Belgique » entière et ajouter **Région wallonne** + **Région de Bruxelles-Capitale**. Option « personnes qui vivent dans ce lieu ». |
| Âge | 23 à 60 ans |
| Genre | Tous |
| Langues | Français |
| Ciblage détaillé | Voir ci-dessous |
| Audience Advantage+ | Si Meta l'impose, mettre les critères ci-dessous comme « suggestions » et garder l'âge minimum à 23 ans |
| Emplacements | **Manuels** (voir ci-dessous) |

**Ciblage détaillé** — tapez ces mots dans la recherche et cochez ce que Meta propose de plus proche
(les intitulés exacts varient ; relevez la taille d'audience estimée affichée à droite et donnez-la-moi) :

- Intitulés de poste : Coiffeur, Coiffeuse, Barbier, Gérant de salon de coiffure
- Centres d'intérêt : Salon de coiffure, Barbier (métier), Coiffure professionnelle
- Marques professionnelles (signe qu'on est du métier) : L'Oréal Professionnel, Wella Professionals,
  Schwarzkopf Professional, Wahl

Repère : visez une audience estimée entre 30 000 et 300 000 personnes. En dessous de 20 000, élargissez
(ajoutez des marques professionnelles) ; je n'ai pas pu vérifier la taille réelle, elle ne se voit que
dans votre compte.

**Emplacements** — cocher uniquement :
- Facebook : Fil d'actualité, Stories, Reels
- Instagram : Fil, Stories, Reels

Décocher tout le reste (Audience Network, Messenger, colonne de droite, Marketplace, résultats de
recherche) : ces emplacements font des clics bon marché mais souvent accidentels.

## Niveau 3 — Les annonces (5 annonces dans l'ensemble)

Réglages communs à toutes :

| Champ | À saisir |
|---|---|
| Identité | Page Facebook « L'app du salon » + compte Instagram relié : [À COMPLÉTER] |
| Améliorations Advantage+ du contenu (retouches automatiques, musique, texte généré) | **Tout désactiver** : on veut savoir ce que valent *nos* textes et *nos* images |
| Lien d'affichage | `appdusalon.com` |
| Adresse du site | Toujours l'adresse **racine** (jamais `/auth`, qui répond « introuvable » aux robots) avec les étiquettes de suivi indiquées pour chaque annonce |
| Bouton | **En savoir plus** |

Rappel sur les étiquettes `utm` : ce sont de simples mots ajoutés à l'adresse pour savoir de quelle
annonce vient un visiteur. Elles ne contiennent aucune donnée personnelle. Rien ne les lit encore sur le
site ; elles serviront dès qu'un outil de mesure sera en place.

Longueurs : texte principal lisible sans « voir plus » sur environ 125 caractères (la première phrase
doit donc suffire) ; titre 40 caractères au plus ; description 30 au plus.

Les captures font 1290 × 2796 px (format téléphone) : parfaites en Stories et Reels. Pour le fil, à
l'étape « Recadrer » de chaque image, choisir **4:5** et cadrer sur le titre et le haut de l'écran.

---

### Annonce 1 — Vidéo « Tout au même endroit »

| Champ | Contenu |
|---|---|
| Nom | `A1_video_tout-en-un` |
| Format | Vidéo unique |
| Fichier | `pub-remotion/out/app-du-salon-pub.mp4` — 16 secondes, vertical 1080 × 1920, avec musique (libre de droits, licence CC0, voir `pub-remotion/LISEZ-MOI.md`). Version sans son : `pub-remotion/out/app-du-salon-pub-sans-son.mp4` |
| Texte principal | Agenda, caisse, fiches clients et chiffres de votre salon : tout au même endroit, sur votre téléphone ou votre ordinateur.<br><br>Essayez la démo : un salon d'exemple déjà rempli, sans créer de compte. |
| Titre | Votre salon, à portée de main |
| Description | Démo gratuite, sans inscription |
| Adresse | `https://appdusalon.com/?utm_source=meta&utm_medium=paid&utm_campaign=be-fr_test1&utm_content=a1_video_tout-en-un` |

À vérifier avant d'utiliser cette vidéo : elle affiche « Version web + application mobile ». Voir la
décision n°7 du plan.

### Annonce 2 — Image « Le cahier de rendez-vous »

| Champ | Contenu |
|---|---|
| Nom | `A2_image_agenda` |
| Format | Image unique |
| Fichier | `marketing/app-store/captures/2-agenda.png` (légende déjà incrustée : « Vos rendez-vous, heure par heure ») |
| Texte principal | Encore un cahier de rendez-vous et un stylo ?<br><br>Avec L'app du salon, toute votre journée tient sur un écran : touchez un créneau libre, le rendez-vous est noté. Un agenda par collaborateur, ou toute l'équipe ensemble.<br><br>Essayez la démo gratuite, sans créer de compte. |
| Titre | Vos rendez-vous, heure par heure |
| Description | Essayez la démo gratuite |
| Adresse | `https://appdusalon.com/?utm_source=meta&utm_medium=paid&utm_campaign=be-fr_test1&utm_content=a2_image_agenda` |

### Annonce 3 — Image « La caisse du soir »

| Champ | Contenu |
|---|---|
| Nom | `A3_image_caisse` |
| Format | Image unique |
| Fichier | `marketing/app-store/captures/3-caisse.png` (légende incrustée : « Encaissez en deux touchers ») |
| Texte principal | Refaire les comptes à la fermeture, sur un coin de comptoir : terminé.<br><br>Touchez les services, le total se calcule tout seul. Espèces ou carte, rattaché au bon collaborateur. Le soir, votre chiffre du jour est déjà prêt.<br><br>Essayez la démo gratuite, sans créer de compte. |
| Titre | Encaissez en deux touchers |
| Description | Votre chiffre du jour, déjà prêt |
| Adresse | `https://appdusalon.com/?utm_source=meta&utm_medium=paid&utm_campaign=be-fr_test1&utm_content=a3_image_caisse` |

### Annonce 4 — Carrousel « Le tour de l'app en 5 écrans »

| Champ | Contenu |
|---|---|
| Nom | `A4_carrousel_tour` |
| Format | Carrousel, 5 cartes, ordre fixe (décocher « afficher d'abord les cartes les plus performantes ») |
| Texte principal | Votre salon dans votre poche, en 5 écrans : la journée, l'agenda, la caisse, les clients, les chiffres.<br><br>Faites défiler, puis essayez la démo gratuite : un salon d'exemple déjà rempli, sans créer de compte. |
| Adresse (identique sur chaque carte) | `https://appdusalon.com/?utm_source=meta&utm_medium=paid&utm_campaign=be-fr_test1&utm_content=a4_carrousel_tour` |

| Carte | Fichier (dans `marketing/app-store/captures/`) | Titre de la carte | Description |
|---|---|---|---|
| 1 | `1-accueil.png` | Votre journée en un coup d'œil | Chiffre du jour et rendez-vous |
| 2 | `2-agenda.png` | Vos rendez-vous, heure par heure | Un agenda par collaborateur |
| 3 | `3-caisse.png` | Encaissez en deux touchers | Le total se calcule tout seul |
| 4 | `4-clients.png` | Vos clients, toujours avec vous | Visites, dépenses, dernière venue |
| 5 | `5-chiffres.png` | Suivez votre chiffre d'affaires | Jour, semaine, mois |

Le carrousel s'affiche en carré ou en 4:5 : recadrer chaque capture en 4:5 en gardant le titre en haut.

### Annonce 5 — Image « Vos chiffres »

| Champ | Contenu |
|---|---|
| Nom | `A5_image_chiffres` |
| Format | Image unique |
| Fichier | `marketing/app-store/captures/5-chiffres.png` (légende incrustée : « Suivez votre chiffre d'affaires ») |
| Texte principal | Combien votre salon a-t-il fait cette semaine ? Et ce mois-ci par rapport au précédent ?<br><br>L'app du salon vous le dit sans calcul : chiffre du jour, de la semaine, du mois, et où vous en serez à la fin du mois à ce rythme.<br><br>Essayez la démo gratuite, sans créer de compte. |
| Titre | Vos chiffres, sans calculette |
| Description | Jour, semaine, mois |
| Adresse | `https://appdusalon.com/?utm_source=meta&utm_medium=paid&utm_campaign=be-fr_test1&utm_content=a5_image_chiffres` |

### En réserve — Annonce 6 « Fait par un coiffeur » (seulement avec votre accord)

Vidéo de vous, filmée au téléphone dans votre salon : c'est le script 3 de `../tiktok/campagne-1.md`,
réutilisable tel quel sur Meta (Reels et Stories).

| Champ | Contenu |
|---|---|
| Nom | `A6_video_fondateur` |
| Texte principal | Je suis coiffeur. J'ai fait l'app que je voulais pour mon propre salon : agenda, caisse, clients, chiffres, au même endroit.<br><br>Essayez la démo, dites-moi ce que vous en pensez. |
| Titre | Faite par un coiffeur |
| Description | Démo gratuite, sans inscription |
| Adresse | `https://appdusalon.com/?utm_source=meta&utm_medium=paid&utm_campaign=be-fr_test1&utm_content=a6_video_fondateur` |

Ce texte parle à votre place : à réécrire avec vos mots avant toute utilisation.

**Variante de phrase finale, si vous confirmez que le compte reste gratuit** : remplacer « Essayez la
démo gratuite, sans créer de compte. » par « Essayez la démo, puis créez votre compte gratuitement. »

---

## Ce que les annonces ne disent pas, et pourquoi

- Aucun prix : les formules (lues dans `src/components/SubscriptionManagement.tsx`) ne sont pas encore
  visibles du public.
- Aucun chiffre sur le nombre de salons utilisateurs, aucun avis : pas de donnée disponible.
- Pas de réservation en ligne ni de rappels SMS : encore « à confirmer » dans `marketing/app-store/fiche.md`.
- Les noms et montants visibles dans les captures sont ceux du salon de démonstration (fictifs).

## Suivi pendant les 10 jours

Chaque jour, relever dans le Gestionnaire (colonnes à afficher) : montant dépensé, impressions, clics sur
un lien, taux de clic sur un lien, coût par clic sur un lien — par annonce. Et dans Supabase : nouveaux
comptes du jour, passages de la fonction `seed-demo-data` (démos lancées).

Règles décidées à l'avance :
- Annonce vue 1 000 fois avec moins de 5 clics sur le lien → la désactiver.
- Annonce à plus de 2,50 € le clic après 10 € dépensés → la désactiver.
- À 25 € dépensés au total, aucune démo ni aucun compte de plus que d'habitude → tout mettre en pause.
- Ne rien modifier les 3 premiers jours (Meta a besoin de ce temps pour répartir).

## Pour les autres scénarios

| | Moyen | Confortable |
|---|---|---|
| Budget quotidien | 10,00 € | 15,00 € |
| Durée | 10 jours | 14 jours |
| Plafond Meta | 100 € | 210 € |
| Objectif | Trafic (identique) | **Prospects** ou **Ventes** selon ce que propose le Gestionnaire, lieu de conversion « Site web », événement « Inscription terminée » — possible seulement une fois le bandeau cookies et le pixel installés |
| Annonces | Les 2 ou 3 meilleures du test Petit + la n°6 si vous l'acceptez | Les gagnantes, plus un second ensemble « France » si la Belgique a fait ses preuves |
