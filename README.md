# Portfolio BTS SIO option SISR

Portfolio de **Mohamed Messaoudi**, étudiant en 2e année de BTS SIO option SISR (Solutions d'infrastructure, systèmes et réseaux) au Lycée de la CCI de Nîmes, session 2027.

**Voir le site : https://escolait.github.io**

## Ce qu'on y trouve

| Page | Contenu |
| --- | --- |
| [Accueil](https://escolait.github.io/) | Présentation, projet après le BTS, avancement du portfolio, CV |
| [Compétences](https://escolait.github.io/competences.html) | Les 6 compétences du bloc 1, expliquées avec mes mots, et le tableau de synthèse des preuves |
| [Réalisations](https://escolait.github.io/realisations.html) | Mes 3 projets AP : site vitrine, infrastructure virtuelle (OPNsense, GLPI, WordPress), infrastructure physique redondante (ESXi, AD, Kea, Bind9) |
| [Stages](https://escolait.github.io/stages.html) | Stage Erasmus de 2 mois en Norvège (Alta videregående skole) et rapport de stage |
| [Tutos](https://escolait.github.io/tutos.html) | 11 tutos que j'ai écrits : GLPI, Kea DHCP et sa redondance, VLAN et Wi-Fi Cisco, OPNsense, Debian dans un AD… |
| [Veille](https://escolait.github.io/veille.html) | Veille technologique sur IPv6, avec une frise chronologique des sources et une [fiche de révision](https://escolait.github.io/fiches-revision/fiche-ipv6.html) |

## Comment c'est construit

Un site statique en HTML, CSS et JavaScript, sans framework ni outil de build.

- `data.js` contient **tout le contenu** (compétences, réalisations, stages, tutos, veille).
- `app.js` construit chaque page à partir de `data.js`, selon l'attribut `data-page` de la balise `<body>`.
- Les fichiers `.html` ne sont que des coquilles.
- `styles.css` gère la mise en page, inspirée de Basecamp (voir `DESIGN.md`), avec une police très lisible : Atkinson Hyperlegible Next.

Chaque preuve (projet, mission de stage, tuto, veille) est reliée aux compétences qu'elle démontre. Le tableau de synthèse est calculé à partir de ces liens.

## Ouvrir le site sur son ordinateur

Pas besoin de serveur : il suffit d'ouvrir `index.html` dans un navigateur.

## Modifier le contenu

Tout se fait dans `data.js` :

- `==texte==` surligne une phrase en jaune ;
- `` `code` `` affiche du code ;
- un champ vide s'affiche « À rédiger ».

## Arborescence

```
index.html, competences.html, realisations.html, stages.html, tutos.html, tuto.html, veille.html
data.js           contenu du portfolio
app.js            rendu des pages
styles.css        mise en page
assets/           CV, rapport de stage, captures d'écran des tutos et des projets
projets/ap1-mdc/  site réalisé pendant l'AP 1
fiches-revision/  fiche de révision IPv6
TUTOS/            tutos d'origine (Markdown)
```
