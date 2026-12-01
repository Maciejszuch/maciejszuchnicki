# AGENTS-NOTES — parallel redesign on `cursor/portfolio-site-6582`

PR: https://github.com/Maciejszuch/maciejszuchnicki/pull/1  
**Anti-AI rules win** over clarity-brief conflicts for global chrome. Flag conflicts here.

## Ownership

| Lane | Owns | Status |
| --- | --- | --- |
| 1 | Global type/colour/spacing, sticky nav, hero, About, Contact | (other lane) |
| **2** | Logos in-repo, Work (SelectMEP), Products (logos, badges, waitlist, imagery), “Products I've built” strip, Stealth mark | **DONE — this push** |
| 3 | LinkedIn feed cards (faithful light UI) | **DONE — `281ea7f` / notes below** |
| QA | Final screenshot set + full-page | (other lane) |

## Shared tokens (current)

- `--font-display: "Syne"` / `--font-body: "Outfit"` (Lane 2 **does not** globally switch to Helvetica/Arial)
- Warm dark neutrals + `--amber: #ffb400`
- `--gutter`, `--max: 1120px`, `--header-h: 4rem`
- LinkedIn-local (Lane 3): panel `#f3f2ef`, card `#fff`, hashtag `#0a66c2`

## Lane 2 decisions

- Logos in `assets/images/logos/` (no hotlinks): `selectmep.png`, `buildflo.png`, `amber-favicon.svg`, `mepbank-mark.svg`
- CIBSE / CIBSE YEN East Midlands: **omitted** — no clean public logo (404s / favicon-only)
- Work shows SelectMEP logo; Products head = “Products I’ve built” + jump links + logo strip
- Varied product compositions kept (editorial / rail / led) — not a repeated 3-card grid
- Status badges remain sentence-case text labels; Stealth = lock + redacted mark only
- Light `.logo-well` plates only where dark logos need contrast (functional, not card farm)

## Lane 3 decisions (LinkedIn) — preserved

- Scope: `#linkedin` + `.linkedin` / `.li-*` + see-more JS
- Faithful light LinkedIn cards on grey panel; Helvetica **scoped to cards only**
- Real reaction counts only; cards link to profile (no invented per-post URLs)

## Anti-AI conflict flags

| Request | Anti-AI rule | Resolution |
| --- | --- | --- |
| Helvetica Neue / Arial **everywhere** | No Arial/Inter/Geist as site identity | **Anti-AI wins globally** — Lane 2 keeps Syne/Outfit; Lane 3 scopes Helvetica to LinkedIn cards only |
| Frosted glass sticky nav | Glassmorphism smell | Lane 1; Lane 2 did not add glass to Work/Products |
| LinkedIn light `#fff` cards | Dark coherence / avoid second look | **Lane 3 kept** — Maciej explicitly requested for that section |
| LinkedIn blue hashtags | Amber-only accent | **Scoped inside cards**; amber CTA outside |
| Product logo wells on light plates | Cards wrapping everything | **Allowed narrowly** for logo legibility on dark BG |

## Handoffs

- QA: capture Work (SelectMEP logo) + Products (logos/strip) after this lands
- Other lanes: avoid rewriting `#work` / `#products`…`#stealth` unless coordinating
- Open: higher-res avatar; per-post LinkedIn permalinks

## Changelog

- Lane 3: LinkedIn light feed + conflict notes
- Lane 2: logos + Work/Products clarity redesign; merged notes with Lane 3
- Lane 2 follow-up: sterile Work/Products pass — removed jump-nav clutter, quieter logo strip/hairlines, restrained uppercase micro-badges, softer stealth, crisper quieter imagery filters
