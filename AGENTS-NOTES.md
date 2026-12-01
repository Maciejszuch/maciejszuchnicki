# AGENTS-NOTES — parallel redesign on `cursor/portfolio-site-6582`

PR: https://github.com/Maciejszuch/maciejszuchnicki/pull/1  
Last updated: 2026-12-01 · **Lane 3 Apple LinkedIn + Contact**

## Craft bar (Maciej — all lanes)

**Sterile, clean, dark-theme, obsessive attention to detail.** Calm precision — not busy spectacle. Anti-AI Design Rulebook wins on conflicts.

- Tight spacing rhythm (`--space-*` scale)
- Hairline borders (`1px` / `var(--line)`), quiet surfaces, no glow blobs
- Crisp type, high contrast, no muddy overlays
- Minimal decoration; sharp geometry (no pill CTAs); amber sparingly
- Motion: short opacity/transform; respect `prefers-reduced-motion`
- Dark + amber Apple / Terafab whitespace — no purple, no cream, no broadsheet clutter

## Ownership

| Lane | Owns | Status |
| --- | --- | --- |
| **1** | Global tokens, **Helvetica Neue everywhere**, frosted sticky nav, hero clarity, About chrome, craft bar in this file | **DONE** |
| **2** | Logos in-repo, Work (SelectMEP), Products (logos, badges, waitlist, imagery), strip, Stealth mark | DONE (sibling) — BuildFlo mark corrected |
| **3** | LinkedIn + Contact tiles (Apple-sparse dark chrome; faithful LIGHT LinkedIn cards) | **DONE** (Apple pass) |
| **4 / QA** | Screenshots + `full-page-desktop.png` @ 1440 with reveals forced visible | Refresh after hero photo + logo |
| **Hero photo** | LinkedIn headshot (`maciej-avatar.webp`, 200×200) circular beside name in hero, first viewport desktop+mobile | **DONE** |

## Shared tokens (Lane 1 source of truth)

```css
--font: "Helvetica Neue", Helvetica, Arial, sans-serif;
--font-display: var(--font);
--font-body: var(--font);
--text-display: clamp(3rem, 8.5vw, 5.75rem);
--text-section: clamp(2rem, 4.5vw, 3.25rem);
--bg: #0b0b0c; --bg-deep: #080809; --bg-raised: #121214;
--text: #f3f3f2; --muted: rgba(243,243,242,0.64);
--line: rgba(255,255,255,0.10); --amber: #ffb400;
--space-1…9; --gutter; --max: 1120px; --header-h: 3.5rem; --radius: 0;
```

Nav frost (restrained, nav-only): `rgba(11,11,12,0.78)` + `blur(14px)` + hairline bottom.

LinkedIn-local (Lane 3): panel `#f3f2ef`, card `#fff`, hashtag `#0a66c2`, `--li-font` may mirror Helvetica inside cards.

## Conflicts (Anti-AI wins where they clash)

| Request | Anti-AI rule | Resolution |
| --- | --- | --- |
| Helvetica Neue (+ Arial fallback) site-wide | No Inter/Roboto/**Arial**/Geist as *identity* | **Lane 1 keeps Helvetica Neue** as intentional single family (Maciej clarity + sterile Apple craft; hierarchy via weight/size). Arial is fallback only. Syne/Outfit removed. |
| Heavy frosted-glass nav | Glassmorphism everywhere smell | **Restrained frost on sticky nav only** — high-opacity fill + light blur. No frosted Work/Products/Contact panels. |
| Bright product-page hero vs ZHA cinematic | Brand-first cinematic full-bleed | **Keep full-bleed**; lifted veil brightness; cut muddy multi-radial glows; name stays dominant. |
| LinkedIn white `#fff` cards | Dark coherence | **Lane 3 kept** — Maciej-explicit for that section only; do not bleed white chrome elsewhere. |
| Apple brief “simple pill buttons” | Craft bar: sharp geometry, no pill CTAs | **Sharp `--radius: 0` buttons** on Contact/LinkedIn chrome; Learn more › text-links instead of pills. |
| Product logo wells | Cards wrapping everything | **Lane 2** — allowed narrowly for logo legibility. |

**Note:** An earlier Lane 2 note claimed Syne/Outfit should remain globally — that conflicted with Lane 1 ownership. **Lane 1 tokens win for global type.**

## Lane 1 decisions

1. Removed Google Syne/Outfit; Helvetica Neue stack everywhere.
2. Sticky frosted nav: About · Work · Products · LinkedIn · Contact; **Contact** CTA (mailto); active section spy; mobile menu.
3. Hero: clearer imagery, quieter veil, simpler tagline, restrained motion.
4. Preserved Lane 2/3 regions on merge; LinkedIn CSS conflict resolved toward Lane 3 (`--li-*`).

## Handoffs

- QA complete: media under `/cursor/stores/self/media/` including `full-page-desktop.png`.
- Lanes 2/3: avoid rewriting global `:root`, header, or hero without updating this file.

## Changelog

- Lane 3: LinkedIn light feed
- Lane 2: logos + Work/Products + sterile follow-up
- **Lane 1:** tokens + Helvetica Neue + frosted nav + hero clarity + craft bar; rebased onto sibling work
- **Lane 4:** QA pass + screenshots + Anti-AI conflict report
- **2026-12-01 — BuildFlo logo:** Removed wrong circular multicolour mark + light well (`buildflo.png` / `buildflo.co.uk/buildflo-logo.png`). Replaced with BF monogram from live `buildflo.co.uk/icon.png` as `buildflo-mark.svg` (+ PNG), lockup matching Amber/MEP Bank (no light box).
- **2026-12-01 — Hero portrait:** `maciej-avatar.webp` (200×200 LinkedIn headshot) circular beside the hero name; display size ≤200px so it stays sharp; visible on first load desktop + mobile.
- **2026-12-01 — Pages CI:** `GITHUB_TOKEN` cannot create Pages; `environment: github-pages` fails the job *before steps* when unset. Workflow probes `/pages` first; deploy job runs only when ready. Admin: Settings → Pages → Source: **GitHub Actions**.
- **2026-12-01 — Lane 3 Apple:** LinkedIn head + Contact retiled — large tight headlines, centred sparse chrome, `maciej@coppernova.co.uk` hero mailto, › text-links. Light LinkedIn cards/posts/counts unchanged. No nav/hero/products edits.
