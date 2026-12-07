<!-- clean-readme: type=realisation; langue=fr; v=2 -->
# Site personnel

Site personnel construit avec Hugo et hébergé sur GitHub Pages. Il présente mon parcours, mes projets et mes actualités, et donne accès à mon CV. Le contenu est écrit en Markdown, et le site est reconstruit et publié à chaque push sur `main`.

> **État** : En cours.

## Sommaire

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Points techniques](#points-techniques)
- [Structure du dépôt](#structure-du-dépôt)
- [Compilation et lancement](#compilation-et-lancement)
- [Utilisation](#utilisation)
- [Déploiement](#déploiement)
- [Limites](#limites)
- [Crédits](#crédits)

## Aperçu

Le site est en ligne à l'adresse <https://antonin-biernacki.github.io>.

Il contient trois sections, plus la page du CV :

- **Accueil** : présentation (`content/_index.md`) ;
- **Projets** : tous les projets au même endroit (`content/projets/`), chacun avec sa page dédiée ;
- **Actualités** : `content/actualites/` ;
- **CV** : page dédiée qui affiche le PDF (`content/cv.md`).

## Fonctionnalités

- Bloc "À la une" sur la page d'accueil : 3 projets ou actualités, sous la carte de présentation (après le texte sur mobile).
- Liste des projets classés par date, avec photo, résumé, mois et année, statut (en cours ou terminé) et lien vers le dépôt GitHub.
- Liste des actualités classées par date, avec photo, date affichée et résumé.
- Lien de retour vers la liste ("Tous les projets" ou "Toutes les actualités") en haut et en bas de chaque page de projet et d'actualité.
- Page CV qui affiche le PDF avec PDF.js, hébergé dans le dépôt sans service externe.
- Liens externes et PDF ouverts dans un nouvel onglet.
- Image liée dans un texte Markdown ouverte en grand sur la page, avec le texte du lien en légende. Fermeture par le bouton, Échap ou un clic à côté.
- Adresse e-mail absente du HTML en clair.
- Thème clair ou sombre : par défaut, le site suit le réglage du navigateur ou du système. Un bouton de la barre de navigation passe en automatique, clair ou sombre, et le choix est gardé pour les visites suivantes.
- Accessibilité : contraste du texte d'au moins 4,5:1 (WCAG AA) dans les deux thèmes, navigation au clavier avec contour de focus visible et lien "Aller au contenu", menu mobile fermé par Échap, textes pour les lecteurs d'écran, animations coupées quand le système demande de les réduire.
- Flux RSS sur la page d'accueil.
- Page 404 avec des liens vers l'accueil et les projets.
- Aperçu soigné quand un lien du site est partagé (LinkedIn, messageries) : titre, résumé et photo de la page, ou photo de profil par défaut.

## Points techniques

- Gabarits Hugo : `baseof`, partials (barre de navigation, pied de page, cartes) et shortcode `email`.
- Rendu personnalisé des liens Markdown (`layouts/_default/_markup/render-link.html`). Un lien vers une image du site reçoit l'attribut `data-lightbox`, et `static/assets/js/lightbox.js` l'ouvre dans un élément `<dialog>`. Ce script n'est chargé que sur les pages qui ont un tel lien.
- Adresse e-mail fournie au build par une variable d'environnement, encodée en base64 dans le HTML, puis reconstruite en JavaScript (`static/assets/js/email.js`).
- Archétypes pour créer un projet ou une actualité avec les bons champs.
- Balises Open Graph dans `baseof.html`. Les images SVG, refusées par les réseaux sociaux, sont remplacées par la photo de profil.
- PDF.js 3.11.174 copié depuis le paquet npm `pdfjs-dist` dans `static/assets/js/vendor/pdfjs/`, avec sa licence Apache 2.0.
- Référencement : `robots.txt` généré par Hugo avec l'adresse du sitemap, et données structurées schema.org (`Person`) sur l'accueil, sans l'adresse e-mail.
- CSS sans framework, avec les couleurs, les ombres et la police dans un fichier de variables. Chaque couleur y est écrite `light-dark(clair, sombre)`, et le navigateur choisit selon `color-scheme`. Le bouton de thème (`static/assets/js/theme.js`) force ce choix par l'attribut `data-theme` de `<html>`, gardé dans `localStorage`. Un court script dans `<head>` l'applique avant l'affichage pour éviter un clignotement. Une nouvelle couleur de texte doit garder un contraste d'au moins 4,5:1 avec le fond.
- Classe `visually-hidden` (`base.css`) pour les textes lus par les lecteurs d'écran mais invisibles à l'écran.
- Déploiement par GitHub Actions : le build échoue si un lien interne ou une ancre est cassé. Dependabot propose les mises à jour des actions.

## Structure du dépôt

```text
.github/workflows/hugo.yml   # build et déploiement sur GitHub Pages
archetypes/                  # modèles de projet et d'actualité
content/                     # pages en Markdown
    projets/                 # un fichier par projet
    actualites/              # un fichier par actualité
layouts/                     # gabarits Hugo, partials et shortcodes
static/                      # fichiers servis tels quels
    assets/                  # CSS, JavaScript, images, CV en PDF
    fonts/                   # police Space Grotesk
    icones/                  # favicons
hugo.toml                    # configuration du site
```

## Compilation et lancement

### Prérequis

- Hugo, version extended. Le déploiement utilise la version 0.170.0.

Aperçu en local :

```bash
HUGO_PARAMS_EMAIL="ton.adresse@exemple.com" hugo server -D
```

Le site est disponible sur <http://localhost:1313>.

## Utilisation

| Page ou élément | Fichier |
|---|---|
| Accueil | `content/_index.md` |
| Pied de page | `layouts/partials/footer.html` |
| Nom dans la barre | `hugo.toml` |
| Couleurs (thèmes clair et sombre) et police | `static/assets/css/variables.css` |

Pour ajouter un projet ou une actualité à partir de l'archétype :

```bash
hugo new content projets/AAAA-MM-JJ-titre.md
hugo new content actualites/AAAA-MM-JJ-titre.md
```

Le champ `pin` place un projet ou une actualité dans le bloc "À la une" :

- `pin: 0` : l'élément n'est pas épinglé ;
- `pin: 1`, `2`, `3`... : l'élément est épinglé, et 1 passe en premier ;
- à numéro égal, le plus récent passe devant.

S'il y a moins de 3 éléments épinglés, le bloc est complété par les plus récents.

## Déploiement

Le workflow `.github/workflows/hugo.yml` construit le site avec `hugo --minify` et le publie sur GitHub Pages à chaque push sur `main`. Il peut aussi être lancé à la main.

Pour déployer le site dans un autre compte :

1. Crée un dépôt public nommé `ton-compte-github.github.io`.
2. Ajoute-y tous les fichiers de ce dossier.
3. Dans `hugo.toml`, modifie `baseURL`, `title` et `description`.
4. Dans les paramètres du dépôt, section **Secrets and variables -> Actions -> Secrets**, crée le secret `SITE_EMAIL` avec ton adresse e-mail. Elle n'est ainsi jamais écrite dans le code ni dans les logs de la CI, et le site ne l'affiche pas en clair dans le HTML.
5. Dans les paramètres du dépôt, section **Pages**, choisis la source **GitHub Actions**.

## Limites

- Sans JavaScript, le lien e-mail mène à la page du CV au lieu d'ouvrir la messagerie.
- Sans JavaScript, un lien vers une image ouvre l'image seule, hors du site.
- Sans la variable `HUGO_PARAMS_EMAIL`, aucun lien e-mail n'est affiché.

## Crédits

Ce site a été créé par Antonin Biernacki. Si vous souhaitez le réutiliser, aucun problème : vous pouvez télécharger le code et le déployer dans votre dépôt personnel sans me mentionner. La seule condition est que vous retiriez tout élément personnel me concernant (mon nom, mon CV, ma photo, etc.), afin que je ne sois pas associé à un contenu dont je n'aurais pas connaissance.
