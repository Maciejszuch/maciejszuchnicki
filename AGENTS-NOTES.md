# AGENTS-NOTES — Apple-style redesign on `cursor/portfolio-site-6582`

PR: https://github.com/Maciejszuch/maciejszuchnicki/pull/1  
Brief: `/cursor/stores/self/internal/apple-style-redesign.md`  
Last updated: 2026-12-01 · **Lane 4 QA + Pages**

## Craft bar (all lanes)

Apple.com product-page + HIG craft on a **sterile dark** surface. Calm precision, generous whitespace, one idea per full-width tile. **No Apple logo / trademarks / proprietary assets.**

- Helvetica Neue only (hierarchy via weight / size / tracking)
- Very large tight-tracked headlines; short punchy copy
- Thin frosted sticky nav; sparse amber; high contrast; no muddy overlays
- Consistent spacing scale + radii; subtle scroll reveals; `prefers-reduced-motion`
- Anti-AI sterile craft where it does not block this Apple brief — conflicts flagged below

## Ownership

| Lane | Owns | Status |
| --- | --- | --- |
| **1** | Global tokens, thin frosted sticky nav, hero (Maciej photo + Apple-scale type), shared **tile** foundation, this file’s craft bar | **DONE** |
| **2** | Work + Products tiles + logos (SelectMEP, BuildFlo, Amber, MEP Bank, stealth) | **DONE** — Apple full-width one-idea tiles |
| **3** | LinkedIn light cards + Contact tiles | **DONE** (sibling Apple pass) |
| **4 / QA** | Screenshots + `full-page-desktop.png` @ 1440 (reveals forced) + Pages redeploy verify | **DONE** on tip `ef84111` |

**Do not rewrite** another lane’s regions without updating this file. Lane 1 owns `:root`, `.site-header` / `.mobile-nav`, `.hero*`, shared `.tile*` / `.btn` / type utilities.

## Shared tokens (Lane 1 source of truth)

```css
--font / --font-display / --font-body: "Helvetica Neue", Helvetica, Arial, sans-serif;
--text-display: clamp(3.5rem, 10vw, 7rem);   /* Apple-scale hero */
--text-section: clamp(2.25rem, 5.2vw, 4rem);
--tracking-display: -0.045em; --leading-display: 0.94;
--bg: #0b0b0c; --bg-deep: #080809; --bg-raised: #121214; --bg-media: #161618;
--text: #f3f3f2; --text-strong: #fafafa; --muted: rgba(243,243,242,0.64);
--line: rgba(255,255,255,0.10); --amber: #ffb400; /* sparse */
--space-1…9; --gutter: clamp(1.25rem, 4vw, 3rem); --max: 1120px;
--header-h: 2.875rem; /* thin nav */
--radius-control: 980px; /* pill CTAs */
--radius-tile: 1.75rem;  /* media / tile wells — Lane 2 may use */
--radius: 0;             /* default chrome stays sharp */
```

**Nav frost (thin, nav-only):** `rgba(11,11,12,0.62)` + `blur(18px)` + hairline bottom.

**Tile foundation:** `.tile` / `.tile-inner` / `.tile-eyebrow` / `.tile-title` / `.tile-lede` / `.tile--deep`. One idea per full-width band.

**Links:** `.text-link` / `.text-link-more` → “Learn more ›” pattern.

LinkedIn-local (Lane 3): panel `#f3f2ef`, card `#fff`, hashtag `#0a66c2` — do not bleed white chrome elsewhere.

## Conflicts (Apple brief vs Anti-AI)

| Request | Anti-AI / prior | Resolution |
| --- | --- | --- |
| Simple **pill** CTAs | Sharp geometry / no pills | **Apple brief wins** for shared `.btn` (`--radius-control`). Surfaces stay sharp (`--radius: 0`). |
| Tile radii on media | Cards-smell | **`--radius-tile` allowed** for media wells only — Lane 2; not decorative card chrome. |
| Helvetica Neue + Arial fallback | No Arial as identity | **Keep Helvetica Neue**; Arial is fallback only. |
| Frosted glass | Glassmorphism smell | **Thin frost on sticky nav only** — not on Work/Products/Contact panels. |
| LinkedIn white cards | Dark coherence | **Lane 3** — Maciej-explicit for that section only. |
| Full-bleed hero image | Brand-first | **Keep full-bleed**; quieter veil; name + portrait dominate first viewport. |

## Lane 1 decisions (this pass)

1. Rebased craft bar to Apple product-page whitespace + type scale.
2. Thinner frosted sticky nav; pill Contact CTA; active spy unchanged.
3. Hero recentred: portrait + Apple-scale name, short tagline, pill primary + Learn more ›.
4. Shared `.tile*` foundation; manifesto + about remapped onto tiles (copy unchanged).
5. Did **not** rewrite Work / Products / LinkedIn / Contact section markup (Lanes 2–3).

## Lane 2 decisions

1. Work + Products consume Lane 1 `.tile` / `.tile-title` / `.tile-eyebrow` / `.tile-lede` / `.text-link-more` / pill `.btn`.
2. Full-width one-idea bands: centred copy → full-bleed `.product-media` (uses `--radius-tile` on top only).
3. Badges: BuildFlo In testing + Join waitlist; Amber Testing/Beta; MEP Bank Building; stealth Building in stealth (locked).
4. Real logos in-repo; logo strip under Products head; SelectMEP employer mark + Learn more ›.
5. No Apple trademarks. Did not touch header/hero/` :root` / LinkedIn / Contact.

## Lane 3 notes (sibling)

LinkedIn head + Contact retiled — large tight headlines, centred sparse chrome, `maciej@coppernova.co.uk` hero mailto, › text-links. Light LinkedIn cards/posts/counts unchanged.

## Handoffs

- Lane 4 complete: screenshots under `/cursor/stores/self/media/`; live preview https://maciejszuch.github.io/maciejszuchnicki/ (no CNAME). Report: `/cursor/stores/self/internal/lane4-apple-qa-pages.md`

## Changelog

- Prior: sterile Lane 1 tokens, LinkedIn feed, logos, hero portrait, Pages probe CI.
- **2026-12-01 — BuildFlo logo:** BF monogram lockup (no wrong circular mark / light well).
- **2026-12-01 — Lane 3 Apple:** LinkedIn + Contact tiles (sibling).
- **2026-12-01 — Lane 1 Apple:** tokens + thin frost nav + Apple-scale hero + tile foundation; Lane 1 **DONE**.
- **2026-12-01 — Lane 2 Apple:** Work + Products full-width one-idea tiles on Lane 1 foundation; badges + waitlist + logos; Lane 2 **DONE**.
- **2026-12-01 — Lane 4 QA:** a11y/responsive/reduced-motion OK; 12 section shots + `full-page-desktop.png` @1440; Pages deploy green on `ef84111`; Lane 4 **DONE**.
