# Next.js Unity Hub

This project provides a simple Next.js site that hosts multiple Unity WebGL builds and lets users navigate between them.

## How to run

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Open `http://localhost:3000`

## Where to place Unity builds

Put each Unity WebGL export inside `public/games/<slug>/`.
Unity outputs an `index.html` and several asset folders; you should keep the folder as-is and ensure the `index.html` will render when opened by the UnityEmbed (we load it in an iframe).

## Add game metadata

Edit `src/data/games.js` to change titles, slugs, descriptions and preview images.
