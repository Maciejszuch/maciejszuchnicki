# AGENTS.md — maciejszuchnicki.com

Guidance for humans and coding agents working on this static portfolio / CV site.

## Anti-AI Design Master Rule

Design every change for **Maciej Szuchnicki** — a UK mechanical design engineer and software developer — not for a generic AI SaaS landing page.

1. **Intent over templates.** Justify major visual choices with brand (dark + amber), content (factual CV + products), and visitor task (understand who he is, explore products, contact). If a pattern would still look “correct” after swapping the name for any startup, rewrite it.
2. **Hierarchy over decoration.** Brand-first hero (name as the dominant signal). One job per section. Amber reserved for emphasis, links, and the few primary CTAs (BuildFlo waitlist, contact email). No glow blobs, purple gradients, pill farms, emoji rows, fake stats, or cards wrapping everything.
3. **Vary composition.** Do not repeat the same text/image sandwich for every product. Prefer editorial bands, rails, and copy-led strips over identical feature grids.
4. **Authenticity.** Reuse real copy and product imagery from this repo. Never invent employers, dates, qualifications, testimonials, or metrics.
5. **Usability over spectacle.** Site must read clearly with motion off. Respect `prefers-reduced-motion`. Keep sharp architectural geometry (no pill CTAs). Visible `:focus-visible`, contrast, semantic HTML, working links.
6. **Coherence.** One type system: Helvetica Neue (weight/size hierarchy — see `AGENTS-NOTES.md`). One warm-neutral + amber token set. Sentence case for nav, buttons, and labels; Title Case only for the wordmark / proper names. Sterile craft: hairline borders, quiet surfaces, high contrast, minimal decoration.
7. **Completeness.** Stay static (HTML/CSS/JS). Keep SEO/OG, responsive layout, and README accurate when changing run/deploy.

Skip SaaS chrome (accounts, dashboards, forms-heavy flows, tables, chat UIs) unless the site explicitly adds them later.
