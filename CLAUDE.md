# Portfolio — étudiant BTS SIO option SISR, 2e année

## Structure
- Tout le contenu est dans `data.js` (compétences c1–c6 du bloc 1, réalisations AP, stages, tutos, veille). Champ vide → affiché « À rédiger ».
- `app.js` rend chaque page selon `<body data-page>` ; les pages `.html` ne sont que des coquilles.
- Les preuves (AP, missions de stage, tutos, veille) sont reliées aux compétences par l'objet `competences: { cX: "ce que j'y ai fait" }` ; le tableau de synthèse en est déduit.
- Dans les textes : `code` entre accents graves, ==surligné== entre doubles égals.
- Cache : les pages `.html` chargent `styles.css`, `data.js` et `app.js` avec `?v=AAAAMMJJ` ; changer ce numéro dans toutes les pages à chaque modification de ces fichiers avant de pousser.
- Doit fonctionner en ouvrant les fichiers directement (file://) : pas de modules ES, pas de fetch, pas de preload de police.
- `A-REMPLIR.md` : questionnaire donné à l'étudiant ; ses réponses sont à reporter dans `data.js`.

## Design
- Suivre `DESIGN.md` (analyse Basecamp) et sa section « Project adaptation » : feuilles blanches sur papier teinté (une teinte par page), un seul bleu d'action, surligneur jaune pour les phrases clés de l'étudiant.
- Police unique **Atkinson Hyperlegible Next** 18px (l'utilisateur a besoin d'un texte très lisible) ; **JetBrains Mono** uniquement pour le code et les schémas.
- Pas de style terminal (abandonné à la demande de l'utilisateur) ; anciennes pistes dans `design-alternatives/` (OpenCode, Warp, HashiCorp).
- Couleurs uniquement via les tokens de `:root` ; pas de carte dans une carte ; contraste ≥ 4,5:1.

## Vérifications
Avant de livrer : rendre les pages (contenu injecté en JS), puis `impeccable detect`, `no-slop --scan`, et contrôle Playwright desktop 1440 / mobile 390 (pas de débordement, pas d'erreur console, ancres valides).
