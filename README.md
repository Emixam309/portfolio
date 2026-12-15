# Portfolio de Maxime Croisier

Site statique d'une page, construit avec [Astro](https://astro.build).

## Installation

Il faut Node.js 22.12 ou plus récent.

```sh
npm ci
npm run dev       # http://localhost:4321, avec un sélecteur de style en bas de page
npm run build     # vérifie les types et construit dist/
npm run preview   # sert dist/
```

| Commande | Rôle |
|---|---|
| `npm run todo` | liste les textes à compléter |
| `npm run fuites` | cherche téléphones, clés et termes privés dans les fichiers, `dist/` et l'historique Git |
| `npm run verif` | teste `dist/` dans Chrome : accessibilité, mobile, clavier, animations |
| `npm run og` | recrée les images de partage (après un `build`), puis relancer `build` |

Pour `npm run fuites`, créer un fichier `.fuites-locales` avec un terme interdit par ligne. Git l'ignore.

## Modifier le site

- **Textes :** `src/contenu/fr.ts` et `src/contenu/en.ts`, à modifier ensemble. Un passage `[[...]]` s'affiche comme un TODO.
- **Liens, CV et style :** `src/config.ts`. Pour le CV, déposer un PDF **sans téléphone ni adresse** dans `public/` et renseigner `cv`.

## Docker

```sh
docker compose up -d --build      # http://localhost:8088, ou PORT=9000 docker compose up -d --build
```
