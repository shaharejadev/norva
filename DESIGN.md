# DESIGN.md: Norva (direction A, Moss Night)

Chosen 2026-11-27. Only design source. LOOK owner: taste-skill (advises, never overrides this file). Lookups: ui-ux-pro-max (read-only).

## Hero / Header / Footer picks (first)
| Part | Pick | Motion |
|---|---|---|
| Hero H1 | dark olive field `#62570D` to `#0A0A02`, lime radial glow `#BEB13A`, nature photo in rounded frame, headline with italic serif accent, lime pill CTA + text link | headline words rise from blur once; glow breathes slowly; CTA leans to cursor (pointer devices) |
| Header N1 | floating dark glass pill: NORVA®, 4 anchor links, lime "Book a demo" pill; mobile: popover drawer | hides on scroll down, returns on scroll up; link underline draws |
| Footer F1 | black `#0A0A02`, link columns, giant-free calm layout, soft lime light rays above | rays fade in on view |
Motion budget: one entrance + one special moment per page area; everything else quiet hover. `prefers-reduced-motion`: still, complete layout.

## Typography
- Two families + system fallback: **Hanken Grotesk** (text + headings, 400/500/600) and **Instrument Serif** italic (accent phrase only, one per heading max). Self-hosted, `font-display: swap`, preload first body weight. Figures use `font-variant-numeric: tabular-nums`, no mono family.
- `--heading-font-family` / `--text-font-family`: Hanken Grotesk. Accent family lives in project.css as one token.
- Scale: `--h1: var(--scale-96)`, `--h2: var(--scale-64)`, `--h3: var(--scale-48)`, `--h4: var(--scale-40)`, `--h5: var(--scale-32)`, `--h6: var(--scale-24)`; `--body-font-size: var(--text-16)`; small 14, labels 12 (never below 14 for readable copy). Tight leading on headlines, tracking slightly negative.

## Palette (framework tokens, section 01; ramps derive)
| Token | Value | Use |
|---|---|---|
| `--primary` | `#BEB13A` | lime: pill buttons, glow, key accent. Text on it: `#0A0A02` |
| `--secondary` | `#907129` | ochre: large accents, icons, borders only (below 4.5:1 for body on cream) |
| `--base` | `#62570D` family | olive ramp: hero ground, tinted surfaces |
| `--neutral` | `#0A0A02` | ink, black Features and Footer |
| paper | `#EAE8D9` cream | middle sections; delivered through the base ramp or a tinted paper endpoint, verified for contrast at adaptation |
| sand / brown | `#D9CDA1` / `#52401E` | card fills, hairlines / text on sand |
Status colours (`--info --success --warning --danger`) harmonised later, meaning kept, 4.5:1. Section order: hero dark olive, Trusted-by and middle cream, Features black, CTA cream or olive, Footer black.

## Shape, spacing, surfaces
- `--radius: var(--scale-16)`; cards `rad-28`; buttons and chips `rad-full` (`--btn-radius` full). Floating header pill full.
- Hero spacing on the 128 step, sections 96 to 128 vertical, container-first (`.cq`, `@container`). One idea per screen, equal left/right edges.
- Cards flat with a hairline (no heavy shadow); glass only on the header pill.

## Voice and copy
Plain, short. A few words per line, one sentence per card. Headline-led, sparse small captions. Concept figures shown exactly as given and labelled "Example". No guarantees or approval claims.

## Imagery
Nature photography: moss, forest floor, dark water, mist, soft green light; muted, olive-leaning grade, no people as customers/team. Source order: client files, Muse, free stock (Unsplash/Pexels/Pixabay, URL + licence logged in `.agent/state.md`). Icons and SVG from Muse, one set, `currentColor`. Rounded frames match card radius; WebP, `width`/`height`, lazy-load below the fold.

## Motion rules
Via `animate`: CSS first, inside `prefers-reduced-motion: no-preference`; hover = 2px lift or 1.02 photo zoom (tilt dropped, per LOOK skill); durations 150 to 300 ms UI, ease-out; animate transform and opacity only; no layout shift.

## Section order
Header, Hero, Trusted-by, Payment flexibility, Get paid upfront, Who it's for (carousel, kept by user request), Features (+ FAQ), CTA, Footer. Batch 1 = Header, Footer, Hero only; later sections on `next section`.

## Open before build
Pencilino live instructions not yet read (blocked: 401); owner-rules marker unchecked. Fonts and colour ramps contrast-checked after framework.css adaptation.
