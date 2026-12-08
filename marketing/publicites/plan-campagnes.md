# Plan de publicité — première vague (Meta + TikTok)

Préparé le 8 décembre 2026. **Rien n'est lancé, rien n'est dépensé.** Ce document sert à décider.
Objectif : amener des gérants de salon sur **https://appdusalon.com** (version web) et les faire
essayer la démo ou créer un compte.

Deux sortes d'informations dans ce document :
- **Lu dans le code** : vérifié dans les fichiers du projet (fichier et ligne indiqués).
- **Estimation** : repère trouvé sur le web ou hypothèse prudente, à confirmer avec les vrais chiffres.

---

## 1. Diagnostic avant de dépenser

### 1.1 La page d'arrivée : le point faible n°1

Ce que voit aujourd'hui quelqu'un qui clique sur une pub (lu dans le code) :

1. Il arrive sur `https://appdusalon.com/`. Cette adresse est réservée aux personnes connectées
   (`src/App.tsx`, ligne 65) : il est donc renvoyé aussitôt vers l'écran de connexion (`src/App.tsx`, ligne 41).
2. L'écran de connexion (`src/pages/Auth.tsx`) affiche le logo, le slogan « Votre salon, à portée de
   main », une seule phrase d'explication (« Rendez-vous, encaissements et statistiques, réunis au même
   endroit », ligne 311), puis un formulaire intitulé **« Bon retour — Connectez-vous à votre compte »**
   (lignes 325 à 331).
3. Le bouton **« Essayer la démo gratuite »** est en dessous du bouton « Se connecter » (lignes 476 à 487).
4. Pour créer un compte, il faut trouver le petit lien tout en bas : « Pas de compte ? Créez-en un »
   (lignes 572 à 576).

Il n'existe **aucune page de présentation** : pas de captures de l'app, pas de liste de ce qu'elle fait,
pas de prix, pas de « pour qui ». (`src/pages/Index.tsx` n'est pas une page de présentation : c'est un
ancien écran de l'app, qui n'est même plus branché dans `src/App.tsx`.)

Conséquence : un gérant qui ne connaît pas l'app tombe sur un écran qui lui dit « Bon retour » et lui
demande un mot de passe. Beaucoup repartiront. **Tant que c'est ainsi, on ne peut faire qu'un tout petit
test.**

Autres points lus dans le code ou vérifiés en ligne :

| Constat | Où | Conséquence |
|---|---|---|
| L'adresse `https://appdusalon.com/auth` répond « page introuvable » (code 404) aux robots, même si la page s'affiche pour un humain. Seules `/`, `/aide` et `/confidentialite` répondent normalement. | Vérifié en ligne le 08/12/2026 ; cause dans `.github/workflows/deploy-pages.yml`, lignes 28 à 33 | Dans les pubs, **toujours mettre l'adresse racine** `https://appdusalon.com/` et jamais `/auth`, sinon Meta ou TikTok peuvent refuser l'annonce. |
| Après inscription, il faut confirmer son e-mail avant d'entrer (« Vérifiez votre email pour confirmer votre compte »). | `src/pages/Auth.tsx`, lignes 189 à 192 | Une étape de plus où l'on perd du monde. À tester vous-même avec une adresse neuve : l'e-mail arrive-t-il vite, pas dans les indésirables ? |
| La démo est **un seul compte partagé** par tous les visiteurs. | `src/pages/Auth.tsx`, lignes 29 à 35 | Deux visiteurs en même temps voient et modifient les mêmes données. Acceptable pour un petit test, gênant si le trafic monte. |
| Le compte démo voit la page **Abonnement** avec les boutons « Choisir Solo / Équipe ». | `src/hooks/useSubscriptionRights.ts`, ligne 41 ; `src/components/SubscriptionManagement.tsx`, lignes 235 à 241 | Un visiteur venu d'une pub peut cliquer et arriver sur un paiement qui n'est pas encore en mode réel. À vérifier avant de lancer (voir 1.4). |
| Pas d'image ni de description pour l'aperçu du lien (quand on partage l'adresse). | `index.html` | Sans effet sur les pubs (elles ont leur propre visuel). Peut attendre. |

**Ce que je propose (à faire faire, je ne touche pas au code) :**

- *Minimum, avant tout test* : quand le visiteur n'est pas connecté, afficher l'écran en mode
  « découverte » : titre « Essayez L'app du salon », bouton **« Essayer la démo gratuite » en premier**,
  bouton « Créer mon compte » en second, « J'ai déjà un compte » en petit lien. C'est une petite
  modification de `src/pages/Auth.tsx`.
- *Mieux, avant de dépasser 100 €* : une vraie page de présentation sur `/` pour les visiteurs non
  connectés : une phrase (quoi, pour qui), les 5 captures de `marketing/app-store/captures/`, la vidéo de
  16 s, ce qui est gratuit, deux boutons (démo / créer mon compte). Les textes existent déjà dans
  `marketing/app-store/fiche.md`.

### 1.2 Le suivi : il n'y en a aucun

Recherche faite dans `index.html`, `src/` et `public/` : **aucun pixel Meta, aucun pixel TikTok, aucun
outil de mesure, aucun bandeau cookies, aucun événement « inscription »**. (Le pixel est un petit code
posé sur le site qui dit à Facebook ou TikTok « cette personne venue de la pub s'est inscrite ».)

De plus, la page Confidentialité affirme que l'app « n'utilise ni publicité, ni outil de suivi
publicitaire, ni mesure d'audience » (`src/pages/PrivacyPage.tsx`, lignes 41 et 42).

Conséquences :
- On peut mesurer les **clics** (les plateformes les comptent elles-mêmes), mais pas les inscriptions.
- Les plateformes ne peuvent pas « apprendre » à trouver les gens qui s'inscrivent : on ne peut choisir
  que l'objectif « Trafic » (clics), pas « Inscriptions ».
- Poser un pixel oblige, en Belgique et en France, à ajouter **avant** un bandeau de consentement
  (accepter / refuser, le pixel ne se charge que si la personne accepte) et à **corriger la page
  Confidentialité**. C'est la loi (RGPD et règles sur les cookies).

**Pour le premier petit test, on peut s'en passer** et compter à la main :
- les nouveaux comptes : dans Supabase, menu *Authentication > Users*, triés par date de création ;
- les clics sur la démo : dans Supabase, menu *Edge Functions > seed-demo-data > Logs* (un passage par
  clic sur le bouton démo) ;
- à comparer avec une semaine normale sans pub.

Les liens des annonces contiennent déjà des étiquettes `utm` (des mots ajoutés à la fin de l'adresse
pour savoir de quelle annonce vient le visiteur). Aujourd'hui rien ne les lit sur le site ; elles
serviront dès qu'un outil de mesure sera installé. À noter pour le développeur : la redirection de `/`
vers `/auth` efface ces étiquettes de l'adresse (`src/App.tsx`, ligne 41), il faudra les lire avant.

**Avant le scénario « confortable »**, il faudra : bandeau de consentement + pixel Meta + pixel TikTok +
événement « inscription terminée » (au moment du message « Inscription réussie », `src/pages/Auth.tsx`,
ligne 189) + événement « démo lancée » (ligne 52) + mise à jour de la page Confidentialité.

### 1.3 L'offre : ce qu'on a le droit d'annoncer

Lu dans le code :
- Formules affichées dans `src/components/SubscriptionManagement.tsx` (lignes 27 à 81) : **Gratuit 0 €**
  (agenda et rendez-vous illimités, caisse, fichier clients, tableau de bord, 1 personne), **Solo
  19 €/mois**, **Équipe 59 €/mois**.
- Mais la page Abonnement est **cachée au public** (`SUBSCRIPTIONS_PUBLIC = false`,
  `src/hooks/useSubscriptionRights.ts`, ligne 40) et **aucune fonction n'est bloquée**
  (`SUBSCRIPTION_GATING_ENABLED = false`, ligne 37) : aujourd'hui, tout nouveau compte a accès à tout,
  sans payer.
- Il n'existe **pas d'essai gratuit limité dans le temps** dans le code.

Ce que les annonces disent donc :
- **Oui** : « Essayez la démo gratuite », « sans créer de compte » (vrai : le bouton démo ouvre un salon
  d'exemple déjà rempli), « agenda, caisse, fichier clients, chiffres ».
- **Oui, si vous le confirmez** : « Création de compte gratuite ». C'est vrai aujourd'hui ; à vous de
  dire si la formule Gratuit restera gratuite.
- **Non** : pas de prix (19 € / 59 €) tant que les formules ne sont pas publiques ; pas de « 14 jours
  d'essai » (n'existe pas) ; pas de « gratuit à vie » ; pas de nombre de salons ni d'avis (aucun chiffre
  disponible : [À COMPLÉTER]).
- **Prudence** : je ne mets pas en avant la réservation en ligne ni les rappels SMS. La fiche App Store
  les marque encore « à confirmer » (`marketing/app-store/fiche.md`). Dès que vous confirmez qu'ils
  marchent chez un vrai salon, ils feront d'excellents angles.

### 1.4 Le paiement

D'après `CLAUDE.md`, Stripe (le service de paiement) n'est pas encore en mode réel. Je n'ai pas pu le
vérifier moi-même (la clé est côté serveur, pas dans le code). Conséquences :
- La publicité ne rapportera **pas d'argent tout de suite**. Elle sert à obtenir des inscrits et des
  retours, pas des abonnements. À garder en tête pour le montant engagé.
- À vérifier avant de lancer : connectez-vous en démo, ouvrez la page Abonnement, cliquez « Choisir
  Solo ». Si une page de paiement « test » apparaît, il vaut mieux cacher la page Abonnement au compte
  démo pendant la campagne.

### 1.5 Résumé : à régler avant / peut attendre

| | Point | Qui |
|---|---|---|
| **Avant tout lancement** | Écran d'arrivée : démo et « Créer mon compte » en premier (1.1) | Développement (petit) |
| **Avant tout lancement** | Tester vous-même : pub → démo, puis pub → inscription → e-mail de confirmation → premier écran, sur téléphone | Dylan, 15 min |
| **Avant tout lancement** | Vérifier le bouton « Choisir Solo » en démo (1.4) | Dylan, 5 min |
| **Avant tout lancement** | Confirmer qu'on peut dire « compte gratuit » | Dylan |
| Avant de dépasser 100 € | Vraie page de présentation | Développement (moyen) |
| Avant le scénario confortable | Bandeau cookies + pixels + événements + page Confidentialité | Développement (moyen) |
| Peut attendre | Démo individuelle par visiteur, aperçu de lien, Stripe en réel | — |

---

## 2. Cible, pays, angles

**Pays (hypothèse par défaut, à confirmer)** : **Belgique francophone d'abord** — Wallonie et Bruxelles,
langue française. Marché plus petit, donc moins cher pour apprendre, et c'est le vôtre. La France vient
ensuite avec les annonces qui auront fait leurs preuves.

**Cible** : gérants et gérantes de salons de coiffure et de barbershops, indépendants, seuls ou en petite
équipe, qui gèrent encore l'agenda au cahier ou au téléphone. 23 à 60 ans. C'est une cible
professionnelle étroite : les plateformes ne savent pas la désigner parfaitement, il y aura du déchet
(passionnés de coiffure, clients). C'est normal et c'est pour cela qu'on teste petit.

**Angles** (chacun part d'un souci réel et montre un écran qui existe) :

| # | Angle | Souci du gérant | Ce qu'on montre | Capture |
|---|---|---|---|---|
| 1 | Tout au même endroit | Cahier + calculette + carnet de clients | Vidéo de 16 s existante | `pub-remotion/out/app-du-salon-pub.mp4` |
| 2 | Le cahier de rendez-vous | Ratures, double réservation, cahier oublié au salon | Agenda heure par heure | `marketing/app-store/captures/2-agenda.png` |
| 3 | La caisse du soir | Refaire les comptes à la fermeture | Caisse + chiffre du jour | `3-caisse.png`, `1-accueil.png` |
| 4 | Fait par un coiffeur | « Encore un logiciel fait par des gens qui n'ont jamais tenu un salon » | Vous, dans votre salon, téléphone en main | À filmer (voir TikTok, script 3) |

L'angle 4 est sans doute le plus fort, mais il vous met en scène : il ne part qu'avec votre accord et
vos mots.

---

## 3. Trois scénarios de budget de test

### Repères utilisés (tous à confirmer dans les gestionnaires au moment de la saisie)

| Repère | Valeur | Source | Fiabilité |
|---|---|---|---|
| TikTok, budget minimum par jour | Plus de 20 $ par groupe d'annonces ; plus de 50 $ si le budget est fixé au niveau de la campagne | [Aide officielle TikTok, mise à jour juillet 2026](https://ads.tiktok.com/help/article/budget?lang=fr) | Bonne. Montant donné en dollars : l'équivalent exact en euros s'affiche dans TikTok Ads Manager. Je compte **20 € par jour**. |
| Meta, budget minimum par jour | Environ 1 à 5 par jour selon l'objectif ; les sources ne sont pas d'accord entre elles | [Vizup](https://www.tryvizup.com/blog/meta-ads-minimum-budget-requirements-2026), [Cropink](https://cropink.com/minimum-budget-for-facebook-ads) | Moyenne (blogs, pas Meta). Le vrai minimum s'affiche dans le Gestionnaire quand on saisit le budget. 5 € par jour passe dans tous les cas cités. |
| Meta, prix d'un clic en Belgique | 0,20 à 1,00 € (Facebook) | [Blog Beezy](https://blog.iambeezy.app/fr/cout-publicite-digitale-belgique-2026/) | Faible (blog, méthode non précisée, tous secteurs confondus). |
| Instagram, prix d'un clic en France | 0,60 à 2,50 € | [La Fabrique du Net](https://www.lafabriquedunet.fr/creation-site-ecommerce/articles/publicite-instagram-cout/) | Faible à moyenne. |
| TikTok, prix d'un clic en France | 1,10 à 1,80 $ | [Mega Digital](https://megadigital.ai/en/blog/how-much-do-tiktok-ads-cost/) | Faible (pas de source première). Aucun chiffre trouvé pour la Belgique. |

Je n'ai trouvé **aucun repère fiable** pour « coût d'une inscription à un logiciel de salon en Belgique ».
Mes fourchettes ci-dessous prennent donc : un clic entre **0,50 € et 2,00 €** (cible professionnelle,
plus chère que la moyenne), et entre **1 et 5 clics sur 100** qui lancent la démo ou créent un compte
(hypothèse basse, parce que la page d'arrivée est faible). **Ce sont des estimations, pas des promesses.**

### Les scénarios

| | **Petit** | **Moyen** | **Confortable** |
|---|---|---|---|
| Plafond total | **50 €** | **200 €** | **410 €** |
| Meta | 5 €/jour × 10 jours = 50 € | 10 €/jour × 10 jours = 100 € | 15 €/jour × 14 jours = 210 € |
| TikTok | 0 € en pub (vidéos publiées gratuitement sur votre compte) | 20 €/jour × 5 jours = 100 € | 20 €/jour × 10 jours = 200 € |
| Répartition | 100 % Meta | 50 % / 50 % | 51 % / 49 % |
| Objectif | Trafic (clics) | Trafic (clics) | Inscriptions (pixel obligatoire) |
| Conditions préalables | Les 4 points « avant tout lancement » | + page de présentation | + bandeau cookies, pixels, événements |
| Clics attendus (estimation) | 25 à 100 | 100 à 400 | 200 à 800 |
| Démos lancées ou comptes créés (estimation) | 0 à 5 | 2 à 20 | 5 à 40 |
| Ce qu'on apprend | Quel angle fait cliquer | Meta ou TikTok : lequel amène le clic le moins cher ; la page convertit-elle | Combien coûte un inscrit ; est-ce tenable |
| Votre temps | 2 h de mise en place + 5 min par jour | 4 h (dont tournage) + 5 min par jour | 5 h + 10 min par jour |

**Critères d'arrêt (décidés à l'avance, valables pour les trois)** :
- Une annonce qui a été vue 1 000 fois avec moins de 5 clics (taux de clic sous 0,5 %) : on la coupe.
- Une annonce dont le clic coûte plus de 2,50 € après 10 € dépensés : on la coupe.
- À la moitié du plafond, si aucune démo lancée et aucun compte créé de plus qu'une semaine normale :
  on arrête tout et on corrige la page d'arrivée avant de remettre un euro.
- Dans tous les cas, la campagne a une **date de fin saisie dans la plateforme** : elle s'arrête seule.
- Commentaires insultants ou annonce refusée : on met en pause et on regarde.

**Critères pour passer au scénario suivant** :
- Au moins une annonce avec un clic à moins de 1,00 € **et** au moins 3 comptes créés (ou 10 démos
  lancées) pendant le test.
- Les conditions préalables du scénario suivant sont réglées.
- On augmente alors seulement le budget de l'annonce gagnante, et on demande un nouvel accord pour le
  nouveau montant.

### Ma recommandation : le scénario **Petit** (50 €, Meta seul, 10 jours)

Pourquoi :
1. La page d'arrivée et l'absence de suivi font que tout euro au-delà achète surtout des clics vers un
   écran de connexion. 50 € suffisent pour savoir quel message fait cliquer.
2. TikTok impose environ 20 € par jour : ce n'est pas « quelques euros par jour ». Mieux vaut d'abord
   publier les 4 vidéos **gratuitement** sur votre compte TikTok, puis sponsoriser plus tard celle qui
   marche le mieux toute seule (c'est ce qu'on appelle une Spark Ad).
3. Stripe n'étant pas en réel, la pub ne rapporte rien pour l'instant : on paie pour apprendre, donc on
   paie peu.

**Quand lancer** : je déconseille les trois dernières semaines de décembre : c'est la période la plus
chargée des salons (peu de temps pour essayer un logiciel) et la publicité y est en général plus chère.
Je propose un démarrage **entre le lundi 4 et le lundi 11 janvier 2027**, début un lundi. C'est un avis,
la date est à vous.

**Autre piste sans toucher au site** : Meta propose des « formulaires instantanés » (la personne laisse
son nom et son numéro directement dans Facebook, sans passer par le site). Vous rappelez ensuite chaque
gérant vous-même. Pas besoin de page d'arrivée ni de pixel, mais cela vous demande du temps de
téléphone et vous fait détenir des coordonnées (à traiter proprement). Je peux préparer cette variante
si elle vous tente.

---

## 4. Ce que vous devez faire vous-même, pas à pas

Je ne peux ni créer les comptes, ni saisir une carte bancaire, ni un mot de passe : c'est vous.

| # | Étape | Temps | Remarques |
|---|---|---|---|
| 1 | Créer une **Page Facebook** « L'app du salon » (ou utiliser celle qui existe : [À COMPLÉTER]) : logo `src/assets/logo.png`, description courte, lien appdusalon.com | 15 min | Une pub Meta part toujours d'une Page. |
| 2 | Créer ou passer en **compte professionnel** le compte Instagram de l'app et le relier à la Page | 10 min | Facultatif mais conseillé : les annonces Instagram porteront le bon nom. |
| 3 | Sur business.facebook.com : créer le **portefeuille d'entreprise**, puis un **compte publicitaire** (devise euro, pays Belgique, fuseau Bruxelles) | 20 min | La devise et le fuseau ne se changent plus ensuite. |
| 4 | Ajouter le **moyen de paiement** dans le compte publicitaire | 5 min | Vous seul. Meta prélève après coup, par paliers. |
| 5 | Renseigner le **bénéficiaire et le payeur** des annonces (obligatoire en Europe) : votre nom ou celui de votre entreprise | 5 min | Demandé à la création de l'ensemble de publicités. Numéro d'entreprise : [À COMPLÉTER] (vide dans `src/lib/legal.ts`). |
| 6 | Saisir la campagne en suivant `meta/campagne-1.md`, la laisser **en brouillon** | 45 min | Je peux relire avant publication. |
| 7 | **TikTok** : créer un compte TikTok pour l'app, le passer en « compte Entreprise » (gratuit, dans Réglages) | 10 min | Permet le lien vers le site et les musiques autorisées pour un usage commercial. |
| 8 | Filmer et publier les vidéos de `tiktok/campagne-1.md` | 1 h 30 à 2 h | Gratuit. Une vidéo tous les 2 à 3 jours. |
| 9 | *Seulement pour les scénarios Moyen et Confortable* : créer le compte **TikTok Ads Manager** (ads.tiktok.com), pays Belgique, devise euro, moyen de paiement | 20 min + délai de validation du compte par TikTok (durée non vérifiée) | Vérifier à ce moment-là le minimum en euros et si TikTok demande de payer d'avance. |
| 10 | Pendant la campagne : relever chaque jour dépense, clics, nouveaux comptes, démos, et me les donner | 5 min par jour | Je les note dans `marketing/journal.md` et je dis quoi couper. |

Total avant le premier jour de pub (scénario Petit) : **environ 2 heures**, hors tournage.

---

## 5. Décisions qui vous attendent

1. **Pays** : Belgique francophone d'abord — d'accord ?
2. **Scénario** : Petit (50 €), Moyen (200 €) ou Confortable (410 €) ? Aucun montant n'est engagé tant
   que vous n'avez pas dit « oui » à un montant précis.
3. **Date de démarrage** (proposition : entre le 4 et le 11 janvier 2027).
4. **Écran d'arrivée** : fait-on la petite modification avant de lancer ? (Je recommande oui.)
5. **« Compte gratuit »** : peut-on l'écrire dans les annonces ?
6. **Angle « fait par un coiffeur »** : acceptez-vous d'apparaître, et de citer votre salon ?
7. **Vidéo existante** : elle annonce « Version web + application mobile ». L'app iPhone est-elle sortie
   sur l'App Store ? Sinon, soit on garde (le site s'installe sur le téléphone comme une app, bouton
   « Installer l'app »), soit on refait un export sans cette mention.
