# Site Bridge

Site statique construit avec Eleventy (`site/` → `_site/`), publié par Vercel. Les fonctions `api/` (contact, Milo) restent à la racine.

## Modifier le contenu
- **Prix** : `site/_data/prix.json` (repris par toutes les pages et les données structurées). Penser aussi à `api/chat.js`.
- **Métiers, démos et questions par métier** : `site/_data/metiers.json`.
- **Prestataires listés en confidentialité** : `site/_data/prestataires.json` (`"actif": false` pour un prestataire désactivé dans Vercel).
- **Coordonnées, lien de réservation, version du cache** : `site/_data/site.json`. Augmenter `v` à chaque modification de CSS ou de JS (cache d’un an sur `/assets`).
- **Styles** : `assets/css/bridge.css` (jetons en tête de fichier). Guide de style : `/guide-style`.

## Commandes
- `npm run dev` : aperçu local sur le port 3000.
- `npm test` : construit le site et lance les tests Playwright (`tests/`). Si la version de Playwright ne trouve pas son navigateur : `CHROMIUM_PATH=/chemin/vers/chrome npm test`.
- `node scripts/og.mjs` : régénère les images de partage (`assets/img/og/`).

`tests/`, `scripts/` et ce fichier sont exclus du déploiement (`.vercelignore`).
