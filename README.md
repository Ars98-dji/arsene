# Arsène Djivoedo — Portfolio

Portfolio bilingue (français / anglais) de développeur web full-stack, avec trois études de cas
de plateformes en ligne : [L'Excellence](http://excellence.lovestoblog.com),
[Luxe Agency](http://luxe-agency.kesug.com) et [TatLight](https://tatlight.pythonanywhere.com).

En ligne : https://arsene-djivoedo.vercel.app

## Stack

React 19, TypeScript, React Router 7, Vite, Tailwind CSS 4. Polices auto-hébergées
(Schibsted Grotesk, IBM Plex Mono). Aucune dépendance externe au chargement.

## Développement

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build      # dist/
```

## Modifier le contenu

Tous les textes sont dans `src/content/` :

- `site.ts` : accueil, services, méthode, à propos, contact ;
- `projects.ts` : les études de cas.

Chaque texte s'écrit `{ fr: '…', en: '…' }`. Les captures d'écran sont dans `public/projects/`.

## Déploiement

Vercel, à chaque push sur `main`. `vercel.json` renvoie toutes les adresses vers `index.html`
(routes du type `/projets/luxe-agency`).
