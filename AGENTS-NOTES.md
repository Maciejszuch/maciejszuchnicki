# AGENTS-NOTES — parallel redesign coordination

PR: https://github.com/Maciejszuch/maciejszuchnicki/pull/1  
Branch: `cursor/portfolio-site-6582`

## Ownership

| Lane | Owner focus | Status |
| --- | --- | --- |
| 1 | Global nav / hero / clarity shell | (other lane) |
| 2 | Work / products / logos | (other lane) |
| 3 | LinkedIn feed cards (faithful light UI) | **DONE — pushed `281ea7f`** |
| QA | Final screenshot set + full-page | (other lane) |

## Lane 3 decisions (LinkedIn)

- Scope: `#linkedin` section markup + scoped CSS under `.linkedin` / `.li-*` + see-more JS. Do not rewrite global nav, hero, products, work.
- Faithful light LinkedIn cards: `#fff` cards on LinkedIn-grey panel (`#f3f2ef`) inside dark site.
- Card type: Helvetica Neue stack **scoped to LinkedIn cards only** (site identity fonts left to other lanes / Anti-AI).
- 48px round avatar; bold name (no invented degree/credentials); grey headline; `1d • 🌐`; `…more` truncation; hashtags `#0a66c2`.
- Reaction row with SVG icons (not emoji) + real counts only; Like / Comment / Repost / Send bar.
- Desktop: 3-column grid; mobile: stacked.
- Follow CTA + Nottingham / ~3K / posting-till-Christmas facts kept.

## Anti-AI conflict flags (Lane 3)

| Request | Anti-AI rule | Resolution |
| --- | --- | --- |
| Faithful light `#fff` LinkedIn cards | Dark-only coherence / avoid second look | **Keep light cards** — Maciej explicitly requested for this section |
| LinkedIn blue hashtags `#0a66c2` | Amber-only accent system | **Keep LinkedIn blue inside cards** for fidelity; amber still used for section Follow CTA |
| Helvetica Neue in cards | No Arial/system as site identity; Syne/Outfit in AGENTS.md | **Scoped to `.li-card` only**; not changing global type |
| Global Helvetica / frosted nav (clarity brief) | Anti-AI wins for global chrome | **Out of Lane 3 scope** — leave to other lanes; Anti-AI wins globally |
| Card grid of posts | “Cards wrapping everything” smell | **Allowed** — cards are the interaction/content model of a feed showcase |
| “bold name + degree” | No invented qualifications | **Name only** — no degree invented |

## Shared tokens (proposed — LinkedIn local)

- Panel: `#f3f2ef`
- Card: `#ffffff`, border `#e0e0e0`
- Text: `#191919` / muted `#666666`
- Link/hashtag: `#0a66c2`
- Section Follow CTA: site amber primary (outside cards)

## Handoffs

- Other lanes: avoid editing `#linkedin` HTML block and `.linkedin`/`.li-*` CSS unless coordinating here.
- QA: LinkedIn screenshots after this lands.

## Open questions

- Exact per-post LinkedIn permalinks still unavailable — cards link to profile.
- Higher-res avatar still preferred (200×200 source).
