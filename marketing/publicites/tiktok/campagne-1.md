# TikTok — Campagne 1, prête à saisir, et 5 scripts vidéo

Statut : **brouillon, rien n'est lancé ni dépensé.**

À savoir d'abord : TikTok impose un budget minimum de **plus de 20 $ par jour par groupe d'annonces**
([aide officielle TikTok, juillet 2026](https://ads.tiktok.com/help/article/budget?lang=fr)) ; l'équivalent
exact en euros s'affiche dans TikTok Ads Manager au moment de la saisie. Ce n'est donc pas un canal à
« quelques euros par jour ».

Ma recommandation (voir `../plan-campagnes.md`) :
1. **D'abord gratuit** : publier les vidéos ci-dessous sur le compte TikTok de l'app, une tous les 2 à
   3 jours. Coût : 0 €.
2. **Ensuite seulement, avec votre accord sur le montant** : sponsoriser celle qui a le mieux marché
   toute seule. Cela s'appelle une **Spark Ad** (on paie pour montrer à plus de monde une vidéo déjà
   publiée sur son compte ; elle garde ses « j'aime » et ses commentaires).

La campagne ci-dessous correspond au scénario **Moyen** : **20 € par jour, 5 jours, plafond 100 €**.

---

## Partie A — La campagne, champ par champ (TikTok Ads Manager)

Si TikTok propose par défaut un mode automatique (« Smart+ » ou « mode simplifié »), choisir le mode
**manuel / personnalisé** pour retrouver les champs ci-dessous. Les intitulés peuvent varier.

### Niveau 1 — Campagne

| Champ | À saisir |
|---|---|
| Objectif publicitaire | **Trafic** (vers un site web) |
| Nom de la campagne | `ADS_BE-FR_Test1_Trafic_2027-01` |
| Catégories publicitaires spéciales | Aucune |
| Budget de la campagne | **Ne pas en fixer** (« aucune limite » à ce niveau) : sinon le minimum passe à plus de 50 $ par jour. Le budget se règle au niveau du groupe d'annonces, qui a sa propre date de fin. |
| Optimisation du budget de la campagne | Désactivée |
| Test A/B | Désactivé |

Pourquoi « Trafic » : comme pour Meta, les objectifs « Conversions » ou « Prospects sur site » demandent
le pixel TikTok, absent du site.

### Niveau 2 — Groupe d'annonces (un seul)

| Champ | À saisir |
|---|---|
| Nom | `BE-FR_Coiffure_25plus` |
| Emplacement de promotion / destination | Site web |
| Emplacements | **Sélection manuelle : TikTok uniquement** (décocher Pangle, Global App Bundle et tout autre réseau partenaire) |
| Commentaires | Activés (les répondre vous-même, c'est une part du résultat) |
| Téléchargement de la vidéo par les utilisateurs | Désactivé |
| Lieu | Belgique — si les régions sont proposées : Wallonie + Bruxelles-Capitale |
| Langue | Français |
| Genre | Tous |
| Âge | 25-34, 35-44, 45-54 (décocher 18-24 et 55+ pour ce premier test ; à élargir si l'audience estimée est trop petite) |
| Centres d'intérêt et comportements | Centres d'intérêt : « Beauté et soins personnels » → Coiffure / Soins des cheveux. Interactions avec des hashtags : #coiffeur #coiffeuse #barbier #barber #salondecoiffure. Interactions avec des créateurs : catégorie Beauté / Coiffure. |
| Ciblage automatique / élargissement | Désactivé pour ce test |
| Budget | **Quotidien : 20,00 €** (ou le minimum en euros affiché, s'il est un peu au-dessus : me le signaler, le plafond total change) |
| Calendrier | **Date de début et date de fin obligatoires** : 5 jours, du lundi 07h00 au vendredi 23h00 — [DATE À DÉCIDER] |
| Objectif d'optimisation | **Clics** |
| Stratégie d'enchère | Coût le plus bas (sans plafond d'enchère) |
| Diffusion | Standard |

Je n'ai pas pu vérifier la taille de l'audience : elle s'affiche à droite de l'écran pendant la saisie.
Relevez-la et donnez-la-moi. La Belgique francophone est un petit marché : si TikTok signale une
audience « trop étroite », enlever les hashtags et ne garder que le centre d'intérêt.

### Niveau 3 — Annonces (2 annonces, pas plus, avec 100 €)

| Champ | À saisir |
|---|---|
| Identité | **Utiliser le compte TikTok** de l'app (Spark Ads) : [NOM DU COMPTE À COMPLÉTER] |
| Vidéo | Choisir « utiliser une publication du compte » : les **2 vidéos qui ont le mieux marché** en publication gratuite (meilleur pourcentage de gens qui regardent jusqu'au bout) |
| Texte de l'annonce | La légende de la vidéo (voir chaque script) |
| Appel à l'action | **En savoir plus** (choix fixe, pas « dynamique ») |
| Adresse de destination | Adresse racine + étiquettes de suivi, par exemple : `https://appdusalon.com/?utm_source=tiktok&utm_medium=paid&utm_campaign=be-fr_test1&utm_content=t1_cahier` (changer la fin selon la vidéo : `t1_cahier`, `t2_caisse-du-soir`, `t3_fondateur`, `t4_tour-de-l-app`, `t5_fiche-client`) |
| Suivi / pixel | Aucun (pas de pixel sur le site pour l'instant) |
| Noms des annonces | `T1_cahier`, `T2_caisse-du-soir`, etc. |

Ne jamais mettre `/auth` dans l'adresse : cette adresse répond « introuvable » aux robots de vérification.

### Règles décidées à l'avance

- À 40 € dépensés (fin du 2e jour) : une vidéo à moins de 0,5 % de taux de clic ou à plus de 2,50 € le
  clic → la désactiver, laisser l'autre.
- À 50 € dépensés, aucune démo lancée ni compte créé de plus que d'habitude → tout mettre en pause.
- La date de fin arrête la campagne toute seule au bout de 5 jours.

---

## Partie B — Les scripts vidéo

Règles communes :
- **Vertical 9:16**, filmé au téléphone, lumière du salon, pas de montage sophistiqué : sur TikTok, ce
  qui ressemble à une pub se fait zapper.
- **Sous-titres incrustés** sur toute la vidéo (fonction « Sous-titres » de TikTok ou de CapCut) :
  beaucoup regardent sans le son.
- Garder le texte au centre de l'écran : le bas et la droite sont recouverts par les boutons de TikTok.
- **Musique** : uniquement la « Bibliothèque de musique commerciale » de TikTok (proposée aux comptes
  Entreprise) ou la musique libre du projet (`pub-remotion/public/audio/musique.mp3`, licence CC0). Pas
  de chanson connue : ce n'est pas autorisé pour une publicité.
- **Personnes filmées** : pas de client reconnaissable sans son accord. Montrez vos mains, le comptoir,
  l'écran.
- **Écrans de l'app** : filmer ou enregistrer le **mode démo** (salon d'exemple), jamais vos vrais
  clients ni vos vrais chiffres. Enregistrement d'écran du téléphone sur appdusalon.com, bouton
  « Essayer la démo gratuite ».
- Les voix sont une proposition : **dites-les avec vos mots**. Tout ce qui est dit à la première
  personne doit être vrai pour vous.

Hashtags pour toutes les légendes (4 ou 5 suffisent) : `#coiffeur #barbier #salondecoiffure #coiffure #gestionsalon`

---

### Script 1 — « Le cahier » (20 secondes) — angle : le cahier de rendez-vous

Accroche des 2 premières secondes : gros plan sur un cahier de rendez-vous raturé, texte « Ton agenda
ressemble à ça ? »

| Temps | Image | Texte à l'écran | Voix |
|---|---|---|---|
| 0–2 s | Gros plan : votre main feuillette un cahier de rendez-vous bien rempli et raturé (masquer les noms) | **Ton agenda ressemble à ça ?** | « Ton agenda, il ressemble à ça ? » |
| 2–6 s | Vous cherchez une page, vous barrez une ligne au stylo | Ratures. Doubles rendez-vous. Cahier oublié au salon. | « Les ratures, les doubles rendez-vous, et le cahier qui reste au salon quand un client appelle le soir. » |
| 6–8 s | Vous fermez le cahier d'un geste et prenez le téléphone | Et si on faisait autrement ? | « Moi j'ai arrêté. » |
| 8–14 s | Enregistrement d'écran, mode démo : l'agenda du jour, vous touchez un créneau libre, le rendez-vous s'ajoute | Un créneau libre → un toucher → c'est noté | « Toute la journée sur un écran. Je touche un créneau libre, c'est noté. » |
| 14–17 s | Enregistrement d'écran : passage de « Toute l'équipe » à un collaborateur | Un agenda par collaborateur | « Et chacun a son agenda. » |
| 17–20 s | Vous, téléphone en main, ou l'écran final de la vidéo existante (logo + adresse) | **Démo gratuite · appdusalon.com** | « La démo est gratuite, le lien est juste là. » |

Légende : `Le cahier de rendez-vous, c'est fini. Démo gratuite sur appdusalon.com, sans créer de compte. #coiffeur #barbier #salondecoiffure #coiffure #gestionsalon`
Appel à l'action : En savoir plus.

---

### Script 2 — « La caisse du soir » (20 secondes) — angle : les comptes à la fermeture

Accroche : salon vide, lumière du soir, texte « 19h30. Le dernier client est parti. »

| Temps | Image | Texte à l'écran | Voix |
|---|---|---|---|
| 0–2 s | Plan large du salon vide, vous retournez le panneau « fermé » ou éteignez une lampe | **19h30. Le dernier client est parti.** | (pas de voix, bruit du salon) |
| 2–6 s | Comptoir : tickets, calculette, billets (ne pas montrer de vraie somme lisible) | Et là, il reste… les comptes. | « Avant, c'est là que commençait ma deuxième journée : refaire les comptes. » |
| 6–12 s | Enregistrement d'écran, mode démo : caisse, vous touchez deux services, le total monte, « Encaisser » | Un toucher par service. Le total se fait tout seul. | « Maintenant j'encaisse au fur et à mesure. Je touche le service, le total se calcule. » |
| 12–16 s | Enregistrement d'écran : écran d'accueil avec « Chiffre d'affaires du jour » | Le soir : le chiffre du jour est déjà là | « Et le soir, mon chiffre du jour est déjà prêt. » |
| 16–20 s | Vous éteignez la lumière et sortez, téléphone en main | **Démo gratuite · appdusalon.com** | « Essaie la démo, c'est gratuit. » |

Petite ligne à garder en bas des plans d'écran : « Données de démonstration ».
Légende : `Les comptes à la fermeture, plus jamais. Démo gratuite sur appdusalon.com #coiffeur #barbier #salondecoiffure #coiffure #gestionsalon`
Appel à l'action : En savoir plus.

---

### Script 3 — « Fait par un coiffeur » (25 secondes) — angle : le fondateur

**Seulement avec votre accord, et avec vos mots.** Face caméra, au salon, entre deux clients. Pas de
texte lu : parlez comme à un collègue.

Accroche : vous, face caméra, ciseaux ou tondeuse encore en main : « Je suis coiffeur. Et j'ai fait une app. »

| Temps | Image | Texte à l'écran | Voix |
|---|---|---|---|
| 0–2 s | Vous, face caméra, dans le salon, outil en main | **Je suis coiffeur. Et j'ai fait une app.** | « Je suis coiffeur. Et j'ai fait une app pour mon salon. » |
| 2–8 s | Même plan, ou plan sur votre poste de travail | Agenda sur papier. Caisse à la main. Clients dans la tête. | « J'en avais marre : l'agenda d'un côté, la caisse de l'autre, les habitudes des clients dans ma tête. » |
| 8–18 s | Vous montrez le téléphone à la caméra ; incrustation rapide de 3 écrans en mode démo : agenda, caisse, clients | Agenda · Caisse · Clients · Chiffres | « Alors j'ai fait ce que je voulais avoir : mes rendez-vous, ma caisse, mes clients et mes chiffres au même endroit. Sur le téléphone, d'une main, entre deux clients. » |
| 18–25 s | Retour face caméra | **Essayez la démo · appdusalon.com** | « Il y a une démo gratuite. Essayez-la et dites-moi en commentaire ce qui vous manque. » |

À compléter par vous si vous le souhaitez : le nom de votre salon, votre ville, depuis combien de temps
vous coiffez : [À COMPLÉTER]. Je ne les invente pas.
Légende : `Coiffeur, j'ai fait l'app que je voulais pour mon salon. Démo gratuite : appdusalon.com. Dites-moi ce qui manque. #coiffeur #barbier #salondecoiffure #coiffure #gestionsalon`
Appel à l'action : En savoir plus.

---

### Script 4 — « Le tour de l'app en 15 secondes » — montage sans tournage

À monter dans CapCut à partir de la vidéo existante `pub-remotion/out/app-du-salon-pub-sans-son.mp4` et
des captures `marketing/app-store/captures/brutes/` (écrans sans légende), ou à remplacer simplement par
un enregistrement d'écran du mode démo. Rythme rapide, un écran toutes les 2,5 secondes.

Accroche : texte plein écran sur fond encre `#17132B`, lettres dorées `#FFB86B` : « Tout ton salon en 15 secondes ».

| Temps | Image | Texte à l'écran | Voix (facultative) |
|---|---|---|---|
| 0–2 s | Fond encre, texte doré, police Bricolage Grotesque | **Tout ton salon en 15 secondes** | « Tout ton salon, en quinze secondes. » |
| 2–4,5 s | `brutes/1-accueil.png`, léger zoom | 1. Ta journée d'un coup d'œil | « Ta journée. » |
| 4,5–7 s | `brutes/2-agenda.png` | 2. Tes rendez-vous, heure par heure | « Tes rendez-vous. » |
| 7–9,5 s | `brutes/3-caisse.png` | 3. Tu encaisses en deux touchers | « Ta caisse. » |
| 9,5–12 s | `brutes/4-clients.png` | 4. Tes clients, toujours avec toi | « Tes clients. » |
| 12–13,5 s | `brutes/5-chiffres.png` | 5. Ton chiffre, sans calculette | « Tes chiffres. » |
| 13,5–15 s | Logo `src/assets/logo-dore.png` sur fond encre | **Démo gratuite · appdusalon.com** | « Démo gratuite, lien juste là. » |

Musique : `pub-remotion/public/audio/musique.mp3` (CC0).
Légende : `Agenda, caisse, clients, chiffres : tout ton salon dans ta poche. Démo gratuite sur appdusalon.com #coiffeur #barbier #salondecoiffure #coiffure #gestionsalon`
Appel à l'action : En savoir plus.

Version encore plus simple : publier telle quelle la vidéo de 16 s `pub-remotion/out/app-du-salon-pub.mp4`
(sous réserve de la décision n°7 du plan sur la mention « application mobile »).

---

### Script 5 — « Il prend quoi d'habitude, déjà ? » (18 secondes) — angle : la fiche client

Accroche : vous, de dos ou en plan épaule, un client (non reconnaissable) s'installe : « Comme d'habitude ! »

| Temps | Image | Texte à l'écran | Voix |
|---|---|---|---|
| 0–2 s | Un client s'assoit (de dos, flou), vous derrière lui | **« Comme d'habitude ! »** | Le client (ou vous qui l'imitez) : « Comme d'habitude ! » |
| 2–5 s | Gros plan sur votre visage, regard perdu vers la caméra | …c'était quoi, d'habitude ? | (silence, effet comique) |
| 5–12 s | Enregistrement d'écran, mode démo : liste des clients, vous tapez un nom, la fiche s'ouvre (visites, dernière venue, notes) | Nom ou téléphone → sa fiche : visites, dernière venue, tes notes | « Je tape son nom : ses visites, sa dernière venue, et mes notes. » |
| 12–15 s | Vous, sourire, vous prenez la tondeuse | « Comme d'habitude, donc. » | « Comme d'habitude, donc. » |
| 15–18 s | Écran final | **Démo gratuite · appdusalon.com** | « La démo est gratuite. » |

Légende : `« Comme d'habitude » — oui mais c'était quoi ? La fiche client qui se souvient pour toi. Démo gratuite : appdusalon.com #coiffeur #barbier #salondecoiffure #coiffure #gestionsalon`
Appel à l'action : En savoir plus.

---

## Ordre de publication proposé (gratuit)

| Jour | Vidéo | Pourquoi |
|---|---|---|
| J1 | Script 3 (fondateur) si vous l'acceptez, sinon script 1 | Présente qui parle |
| J3 | Script 1 (cahier) | Le souci le plus répandu |
| J6 | Script 2 (caisse du soir) | |
| J8 | Script 5 (fiche client) | Le plus léger, le plus partageable |
| J10 | Script 4 (tour de l'app) | Récapitulatif |

Mettre le lien `https://appdusalon.com/?utm_source=tiktok&utm_medium=organic&utm_campaign=profil` dans la
bio du compte. Après 10 jours, donnez-moi pour chaque vidéo : vues, durée moyenne de visionnage, clics
vers le profil. On choisit alors lesquelles sponsoriser, et je vous redemande votre accord avec le
montant exact.
