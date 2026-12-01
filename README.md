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

- **GitHub Pages (live PR preview)** — Actions workflow `.github/workflows/pages.yml` deploys branch `cursor/portfolio-site-6582` to [https://maciejszuch.github.io/maciejszuchnicki/](https://maciejszuch.github.io/maciejszuchnicki/). **One-time (repo admin only):** Settings → Pages → Build and deployment → Source: **GitHub Actions**. `GITHUB_TOKEN` cannot create the Pages site; until that click, the workflow skips deploy and stays green. Do not add a custom domain / CNAME for this preview. The site uses `<base href="/maciejszuchnicki/">` so CSS/JS/images resolve under the project subpath.
- **Netlify / Cloudflare Pages / Vercel** — connect the repo; build command blank, publish directory `.`
- **Any CDN / S3 / nginx** — sync the static files as-is

Production canonical remains `maciejszuchnicki.com` (OG image at `assets/images/og.jpg`). Preview deploys intentionally skip CNAME.

## Content notes

- Product photography / live UI shots live under `assets/images/` (WebP). Source photos remain in `images/`.
- Prefer `prefers-reduced-motion`: cinematic Ken Burns, reveal animations, and parallax are disabled when requested.
- Design craft for agents: see `AGENTS.md` (Anti-AI Design Master Rule).

## Image credits (Pexels)

All Pexels photos are free under the [Pexels Licence](https://www.pexels.com/license/). Downloaded as optimised WebP into `assets/images/` (not hotlinked).

| File | Photo | Photographer |
| --- | --- | --- |
| `pexels-hvac-hall.webp` | [Industrial interior with exposed HVAC ductwork](https://www.pexels.com/photo/industrial-interior-with-exposed-hvac-ductwork-30749458/) | Jakub Zerdzicki |
| `pexels-plant.webp` | [Industrial air compressor system in plant](https://www.pexels.com/photo/industrial-air-compressor-system-in-plant-31257317/) | Mazhar Ulazhar |
| `pexels-pipes.webp` | [Industrial pipes and ducts](https://www.pexels.com/photo/industrial-pipes-and-ducts-in-sepia-tone-28806925/) | Declan Wright |
| `pexels-duct-ceiling.webp` | [Alloy tube under ceiling](https://www.pexels.com/photo/17469815/) | Arti Kh |
| `pexels-blueprint.webp` | [Architectural floor plan](https://www.pexels.com/photo/a-photo-of-a-floor-plan-4458205/) | Ivan S |
| `pexels-london-aerial.webp` | [Aerial view of city buildings (Canary Wharf)](https://www.pexels.com/photo/aerial-view-of-city-buildings-11491154/) | Ollie Craig |
| `pexels-city-night.webp` | [Illuminated cityscape at night](https://www.pexels.com/photo/illuminated-cityscape-against-blue-sky-at-night-316093/) | Pixabay |
| `pexels-site-review.webp` | [Engineers reviewing plans on site](https://www.pexels.com/photo/two-man-holding-white-paper-1216589/) | Anamul Rezwan |

Also in-repo: live screenshots `shot-buildflo.webp`, `shot-amber.webp`, `shot-mepbank.webp` captured from the product sites; LinkedIn profile photo as `maciej-avatar.webp` (200×200 source — a higher-res headshot would help).
Hero background remains the project’s own `hero-bg` derived from `/images/buildflo-facade.jpg`.

### Product / employer logos (`assets/images/logos/`)

Downloaded from live sites (not hotlinked):

- `selectmep.png` — SelectMEP colour wordmark (`selectmep.co.uk`)
- `buildflo-mark.svg` / `buildflo-mark.png` — BuildFlo BF monogram (`buildflo.co.uk/icon.png`; old circular multicolour `buildflo-logo.png` removed)
- `amber-favicon.svg` — Amber mark (`amber-cad.com/assets/img/favicon.svg`)
- `mepbank-mark.svg` — MEP Bank mark (`mepbank.com/images/mep-bank-mark.svg`)

CIBSE / CIBSE YEN East Midlands: no clean public logo asset found (favicon-only / 404s) — omitted.
