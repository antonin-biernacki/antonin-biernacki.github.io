# Site personnel

Mon site personnel, construit avec [Hugo](https://gohugo.io) et publié sur GitHub Pages : <https://antonin-biernacki.github.io>.

## Lancer en local

Il faut Hugo en version extended (0.170.0 pour le déploiement).

```bash
HUGO_PARAMS_EMAIL="ton.adresse@exemple.com" hugo server -D
```

Le site est alors sur <http://localhost:1313>.

## Ajouter un projet ou une actualité

```bash
hugo new content projets/AAAA-MM-JJ-titre.md
hugo new content actualites/AAAA-MM-JJ-titre.md
```

Le champ `pin` place l'élément dans le bloc "À la une" de l'accueil : `0` pour ne pas l'épingler, `1`, `2`, `3`... pour l'épingler dans cet ordre. Le bloc est complété par les éléments les plus récents.

Les couleurs des thèmes clair et sombre sont dans `static/assets/css/variables.css`.

## Déploiement

Chaque push sur `main` construit et publie le site (`.github/workflows/hugo.yml`).

Pour le déployer sur un autre compte :

1. Crée un dépôt public nommé `ton-compte.github.io` et copie-y ces fichiers.
2. Dans `hugo.toml`, modifie `baseURL`, `title` et `description`.
3. Dans **Settings -> Secrets and variables -> Actions**, crée le secret `SITE_EMAIL` avec ton adresse e-mail.
4. Dans **Settings -> Pages**, choisis la source **GitHub Actions**.

## Crédits

Ce site a été créé par Antonin Biernacki. Si vous souhaitez le réutiliser, aucun problème : vous pouvez télécharger le code et le déployer dans votre dépôt personnel sans me mentionner. La seule condition est que vous retiriez tout élément personnel me concernant (mon nom, mon CV, ma photo, etc.), afin que je ne sois pas associé à un contenu dont je n'aurais pas connaissance.
