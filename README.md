# GAG Portfolio

A bold, high-impact personal portfolio built with React + Vite + Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Build output goes to `dist/`.

## Deploy on Cloudflare Pages

1. Push this project to a GitHub repo.
2. In Cloudflare Dashboard, go to **Workers & Pages** > **Create** > **Pages** > **Connect to Git**.
3. Select the repo.
4. Use these settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Deploy.

### Manual deploy (optional)

You can also deploy directly with Wrangler:

```bash
npm run build
npx wrangler pages deploy dist --project-name gag-portfolio
```

## Customize your projects

Edit `src/data/projects.js` to add your real projects, links, images, and contact info.
