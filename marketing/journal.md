# Journal marketing — L'app du salon

Ce qui a été décidé, préparé, publié, dépensé, et ce que ça a donné. L'entrée la plus récente en haut.

---

## 2026-12-08 — Publicité Meta + TikTok : première vague préparée

**Dépensé : 0 €. Publié : rien. Aucun compte créé ni connecté.**

### Préparé

- `marketing/publicites/plan-campagnes.md` : diagnostic du site avant de dépenser, cible, angles,
  trois scénarios de budget (50 € / 200 € / 410 €), marche à suivre pour ouvrir les comptes.
- `marketing/publicites/meta/campagne-1.md` : campagne Meta champ par champ, 5 annonces + 1 en réserve,
  à partir de la vidéo `pub-remotion/out/app-du-salon-pub.mp4` et des captures de
  `marketing/app-store/captures/`.
- `marketing/publicites/tiktok/campagne-1.md` : campagne TikTok champ par champ et 5 scripts vidéo de
  15 à 25 secondes.

### Constats

- Pas de page de présentation : un visiteur venu d'une pub tombe sur l'écran de connexion
  (« Bon retour »). La démo et la création de compte passent au second plan.
- Aucun suivi sur le site (ni pixel Meta, ni pixel TikTok, ni bandeau cookies, ni mesure d'audience).
  La page Confidentialité dit d'ailleurs qu'il n'y en a pas : à corriger le jour où on en pose un.
- L'adresse `/auth` répond « introuvable » (404) aux robots : les annonces pointent sur l'adresse racine.
- Abonnements non ouverts au public, Stripe pas en mode réel : les annonces ne parlent pas de prix et
  la publicité ne rapportera pas d'argent tout de suite.
- TikTok impose plus de 20 $ par jour par groupe d'annonces (aide officielle, juillet 2026).

### Recommandation

Scénario **Petit** : Meta seul, 5 € par jour pendant 10 jours, plafond 50 €, après la petite correction
de l'écran d'arrivée. TikTok d'abord en publication gratuite. Démarrage proposé début janvier 2027.

### Décisions en attente (Dylan)

1. Pays : Belgique francophone d'abord ?
2. Scénario et montant exact (aucun accord donné à ce jour).
3. Date de démarrage.
4. Correction de l'écran d'arrivée avant de lancer ?
5. Peut-on écrire « compte gratuit » dans les annonces ?
6. Angle « fait par un coiffeur » : accord pour apparaître en vidéo ?
7. Vidéo existante : garder la mention « application mobile » ?

### Non vérifié

- Stripe en mode test ou réel ; ce que voit un visiteur démo qui clique « Choisir Solo ».
- Rapidité d'arrivée de l'e-mail de confirmation d'inscription.
- Tailles d'audience et budgets minimums exacts en euros (visibles seulement dans les comptes publicitaires).
- Existence d'une Page Facebook, d'un compte Instagram et d'un compte TikTok pour l'app.
- Aucun rapport dans `marketing/tests/` à cette date : les fonctions n'ont pas été testées par mes soins.
