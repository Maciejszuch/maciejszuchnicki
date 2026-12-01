# maciejszuchnicki.com

Personal portfolio and CV site for **Maciej Szuchnicki** — UK mechanical design engineer (building services / MEP) and software developer.

## Stack

Static site: plain HTML, CSS, and JavaScript. No build step required.

```
.
├── index.html          # Site
├── styles.css
├── script.js
├── assets/images/      # Optimised WebP + JPEG (hero, products, OG)
├── images/             # Original source photography
└── original/           # Earlier draft (reference only)
```

## Run locally

From the repo root, serve the files with any static server:

```bash
# Python
python3 -m http.server 8080

# Node
npx --yes serve -l 8080
```

Open [http://localhost:8080](http://localhost:8080).

## Deploy

Upload or publish the repo root (or at least `index.html`, `styles.css`, `script.js`, and `assets/`) to any static host:

- **GitHub Pages** — Settings → Pages → deploy from `main`
- **Netlify / Cloudflare Pages / Vercel** — connect the repo; build command blank, publish directory `.`
- **Any CDN / S3 / nginx** — sync the static files as-is

Set the canonical domain to `maciejszuchnicki.com` and ensure HTTPS. Open Graph image lives at `assets/images/og.jpg`.

## Content notes

- Product photography is compressed under `assets/images/` (JPEG + WebP). Source files remain in `images/`.
- Prefer `prefers-reduced-motion`: cinematic Ken Burns, reveal animations, and parallax are disabled when requested.
- Design craft for agents: see `AGENTS.md` (Anti-AI Design Master Rule).
