# Norva: PLAN.md (draft for yes 1, then yes 2)

Final location after approval: `/Users/muhammadreja/Local Sites/norva/app/public/wp-content/themes/norva/PLAN.md` (the only file written before yes 2).

## Context
Norva is a concept B2B finance site ("AI B2B financing for software & hardware"): vendors get paid upfront, buyers get flexible terms. Goal: **Book a demo**. Source of look: Dribbble shot by Arafat Mahfuz. Fresh LocalWP site found at `.../norva/app/public`: only Twenty Twenty-Three/Four/Five, **no plugins** (Pencilino missing), WP-CLI not on PATH, Node v26, Python 3.9.6.

Confirmed by you: **WordPress + Pencilino | sandbox (local only) | project folder = `.../wp-content/themes/norva` | form email = TO CONFIRM (not wired in batch 1)**. Language English (US), no RTL.

## Flags (please check)
1. **Trusted-by logos:** none supplied. I will not invent client logos. Strip = figures only (2,000+ vendors and buyers, 30+ countries). Logos are TO CONFIRM.
2. **Quarterly price:** only "$2,000/month Growth plan" is given. A quarterly amount ($6,000?) would be derived, so it stays TO CONFIRM; the toggle UI is built, quarterly value shows only once you confirm it.
3. **Figure relations:** $48,000 plan, $24,000.00 paid upfront, $186,400 invoice, $120,000 approved credit line are separate concept figures. I show them as one labelled example card each, with no claimed maths between them. Written exactly as given (incl. `$24,000.00`).
4. **Concept label:** all figures are concept figures from the Dribbble shot. On a real launch they need real data; I mark them "Example" in the UI.
5. Your template line mentions "our clinic": ignored (leftover), rule kept: no stock/generated faces as team, customer or testimonial author.
6. Finance visuals: no implied guarantees or approvals in copy or images.

## 6-line statement
- **Outcome:** a premium one-page Norva site that gets B2B visitors to book a demo.
- **User:** vendors/manufacturers, resellers/partners, B2B buyers, worldwide.
- **Why now:** stalled deals (73% blocked by budget timing, concept figure) need upfront cash and flexible terms.
- **Success:** hero to "Book a demo" in one scroll; 360/768/1280/1920 clean, contrast 4.5:1, no console errors, reduced-motion still complete.
- **Constraint:** framework.css only (no prefix, tokens only), WordPress via Pencilino, sandbox, no invented facts.
- **Out of scope:** blog, payment, WhatsApp, map, multi-language, real form delivery (email TO CONFIRM), live publish.

## NEVER one pass
The site is **never designed or built in one pass**. Build only **Header, Footer, Hero** first, then stop for preview and feedback. Every later section is built alone, only when you type `next section`, then stop again.

## Setup (what happens on approval)
**Yes 1 (core skills, latest versions, all UI projects):**
```
npx skills add addyosmani/agent-skills --skill interview-me -g -y
npx skills add vercel-labs/skills --skill find-skills -g -y
npx skills add GoogleChrome/modern-web-guidance --skill modern-web-guidance -g -y
npx skills add emilkowalski/skills --skill animate -g -y
```
(Local copies already exist; the rule is to install the latest anyway.) Motion Brew MCP is already connected in this session, so no install needed. After yes 1 I create the theme folder with `PLAN.md` only, then ask **yes 2**.

**Yes 2 (extras, installed only after you approve PLAN.md):**
```
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend" -g -y
npm install -g ui-ux-pro-max-cli && uipro init --ai claude --global
npx skills add vercel-labs/agent-skills        # audit only, step 7
```
Then: clone Pencilino into `wp-content/plugins/pencilino` (no WP-CLI), activate in wp-admin, call `pencilino/get-instructions`, check the owner-rules marker, ask you to paste it if missing. Copy `framework.css` into the theme and adapt section 01 tokens to DESIGN.md.

## Content brief per page (one page, 9 sections)
| Section | Audience | One action | Message order |
|---|---|---|---|
| Header | all | Book a demo | NORVA®, 4 anchor links, lime pill CTA |
| Hero | all | Book a demo | headline with italic serif accent, one line of proof, CTA + secondary link, nature photo + lime glow |
| Trusted-by | all | scroll | 2,000+ vendors and buyers, 30+ countries (figures only) |
| Payment flexibility | buyers | Book a demo | monthly/quarterly toggle, $2,000/month Growth plan, up to 24 mo |
| Get paid upfront | vendors | Book a demo | $186,400 invoice, $24,000.00 paid upfront, $120,000 approved credit line (example card) |
| Who it's for | 3 groups | pick own group | carousel: Vendors & manufacturers, Resellers & partners, B2B buyers |
| Features | all | Book a demo | black section, 4 to 6 feature cards, FAQ accordion (73% stat as lead-in) |
| CTA | all | Book a demo | one sentence + button (form email TO CONFIRM) |
| Footer | all | Book a demo | nav, legal, contact slots TO CONFIRM |

Copy: I write all headlines, microcopy, titles and meta descriptions; client facts only as given; everything verifiable stays TO CONFIRM.

## Component + Motion table
WordPress rule: Motion Brew / Aceternity / Magic UI are **pattern references only**; I port layout and motion to framework.css classes + tokens-only `project.css` (CSS first, `animate` skill, inside `prefers-reduced-motion: no-preference`), never React/Tailwind/GSAP. Motion Brew slugs confirmed via MCP search today.

| Section | Component / card | Source | Why | Animation | Style |
|---|---|---|---|---|---|
| Header | pill navbar + mobile drawer | Aceternity Floating Navbar (pattern); drawer per modern-web-guidance `navigation-drawer` | floating pill matches rounded/lime language | hides on scroll down, returns on scroll up | dark premium |
| Hero | headline | Motion Brew `blur-text` | calm entrance, reduced-motion safe | words rise from blur once | dark premium |
| Hero | primary CTA | Motion Brew `magnetic-button` | lime pill, one special moment | leans toward cursor (pointer devices only) | dark premium |
| Hero | glow + nature photo | CSS radial gradient (project.css) + Unsplash/Pexels photo | the Dribbble look | glow breathes slowly | dark premium |
| Trusted-by | figure row | Motion Brew `rolling-stepper` (odometer digits, pattern) | numbers are the proof | digits roll in on view | light clean |
| Payment flexibility | monthly/quarterly toggle | Motion Brew `bell-toggle` pill pattern, built as radio group | accessible pill switch | thumb slides, value cross-fades | light clean |
| Payment flexibility | plan card | Motion Brew `pricing-card` | one plan in a mount, rounded | subtle lift on hover | light clean |
| Get paid upfront | example breakdown | Motion Brew `metric-split` / `recap-card` | shows invoice vs upfront visually | bar segments grow, digits roll on view | light clean |
| Who it's for | carousel | Motion Brew `depth-carousel` (pattern) over CSS scroll-snap | 3 audiences, drag + scroll | cards recede in depth; follows `carousel-accessibility` | light clean |
| Features | feature cards | Motion Brew `tilt-card` / `contour-feature-card` | black section needs depth | tilt toward cursor, glare | dark (black) |
| Features | FAQ accordion | Motion Brew `blur-accordion` pattern on native `<details name>` | no-JS, accessible | spring open; `interpolate-size` as enhancement | dark (black) |
| CTA | demo card | Motion Brew `booking-card` (pattern) | "book a demo" is the goal | slot hover/press | light clean |
| Footer | see options | see options | | | |

## Design-skill pick table
| Area | Picked | Why | Dropped | Why dropped | Idea source |
|---|---|---|---|---|---|
| LOOK (final say) | taste-skill `design-taste-frontend` | anti-template rules, hero variety | Frontend Design (Anthropic), imagegen-frontend-web | same job; imagegen conflicts with the Muse/stock images policy | taste-skill |
| Lookups | ui-ux-pro-max (read-only) | font pairing (grotesque + italic serif), landing pattern | its generator, `--persist` | second design source | ui-ux-pro-max |
| Motion | `animate` (core) | all motion decisions | Emil Design Engineering | overlaps `animate` | Emil Kowalski |
| Components | Motion Brew MCP (read-only on WP) | checked first per rule | other libs only for Header/Footer blocks | | motion-brew.com |
| Platform | modern-web-guidance (core) | nav drawer, dialog/popover, details, scroll-driven CSS, CWV | none | | GoogleChrome |
| Carousel a11y | `carousel-accessibility` (already installed) | audits the Who-it's-for carousel | none | different job than LOOK | local skill |
| Audit | Web Design Guidelines (Vercel) | step 7 audit only | none | | vercel-labs |

## 3 options each (you pick before any build)
**Hero**
| # | Component | Library | Animation | Style |
|---|---|---|---|---|
| H1 (recommended, matches Dribbble) | dark olive field, lime radial glow, nature photo right, `blur-text` headline with italic serif accent, `magnetic-button` | Motion Brew + CSS | words rise from blur; glow breathes; button leans | dark premium |
| H2 | `prism-flow` ribbon of lime light + `gradient-text` accent phrase | Motion Brew | light band drifts, gradient flows in letters | dark premium |
| H3 | cream `#EAE8D9` hero, `highlight-text` marker behind accent phrase, floating rounded example card ($48,000 plan / $24,000.00 paid upfront) | Motion Brew + Shadcnblocks hero pattern | marker sweeps in on load; card floats in | light clean |

**Header**
| # | Component | Library | Animation | Style |
|---|---|---|---|---|
| N1 (recommended) | floating dark glass pill, lime "Book a demo" pill | Aceternity Floating Navbar (pattern) | hides on scroll down, returns on scroll up | dark premium |
| N2 | resizable navbar, full width at top, shrinks to pill | Aceternity Resizable Navbar (pattern) | width/padding ease on scroll | dark premium |
| N3 | cream bar with hover menu panels | Aceternity Navbar Menu / Shadcnblocks `navbar` (pattern) | children animate on hover | light clean |

**Footer**
| # | Component | Library | Animation | Style |
|---|---|---|---|---|
| F1 (recommended) | black footer, link columns, lime light rays above | Shadcnblocks `footer` + Magic UI Light Rays (patterns) | rays fade in on view | dark premium |
| F2 | cream footer with closing sentence "Ready to book a demo?" and arrow link | Shadcnblocks + Motion Brew `contact-card` (pattern) | arrow nudges on hover | light clean |
| F3 | giant NORVA® wordmark over link grid | Motion Brew `gradient-text` / `wave-text` | gradient flows through wordmark | dark or light |

## Image slot inventory (slots only; prompts written after DESIGN.md is approved)
| Slot | Planned source | Notes |
|---|---|---|
| hero-nature | Unsplash/Pexels/Pixabay (moss, forest, dark green), URL + licence logged | no people |
| who-vendors, who-resellers, who-buyers | free stock nature or Muse illustration | no faces as customers/team |
| features cards (4 to 6) | Muse icons/SVG, one consistent set | currentColor SVG |
| logo, favicon, OG image | Muse (NORVA® wordmark) unless you send files | logo files from you win |
| grain/glow textures | CSS | no image |

## Build order
1. Header, Footer, Hero (batch 1), preview, feedback, **stop**.
2. Then one per `next section`: Trusted-by, Payment flexibility, Get paid upfront, Who it's for, Features, CTA.
3. Step 7 tests after each batch where applicable; full check before "done".

## TO CONFIRM (not invented)
Phone, address, contact email, form email destination, real prices/terms, quarterly amount, client logos, reviews, awards, real statistics, team, social links, legal entity name, domain/go-live.

## Verification plan
`php -l` on theme PHP; `scripts/check-tokens.sh framework.css project.css`; `node scripts/check-classes.js ...`; headless browser at 360/768/1280/1920 (no horizontal scroll, no console errors, contrast 4.5:1, focus, reduced motion); Pencilino required checks; `wp-content/debug.log` review; a11y/CWV/SEO per `references/quality.md`; `/code-review` on the diff.
