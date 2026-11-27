# Muse requests: Norva (Space name: `Norva`)

Written after DESIGN.md (direction A) was approved, right before the batch. Files land in `/Users/muhammadreja/Local Sites/norva/muse-images/` (outside the theme) and are imported into the theme only when their section is built (`next section`).

## Style bible (first message in the Space)
Norva: B2B finance brand, calm and premium, nature-led. Palette: ink black #0A0A02, deep olive #62570D, lime #BEB13A, cream #EAE8D9, sand #D9CDA1, brown #52401E, ochre #907129. Soft natural light from the upper left, shallow depth of field, muted olive-leaning grade, matte materials. Subjects: moss, forest floor, still water, mist, stone, branching streams. No people, no faces, no text, no letters, no numbers, no logos, no purple or blue gradients, no emoji, no stock-photo clichés (no handshakes, no laptops, no coins). Every later prompt starts "Same style as the bible".

## Batch 1: photographs (WebP, 1600px long edge)
| File | Ratio | Subject |
|---|---|---|
| `who-vendors.webp` | 4:5 | Pre-dawn light breaking over a forested ridge, mist between tree lines, deep olive shadows, one warm lime highlight on the ridge. Metaphor: a seller paid at the start of the day. |
| `who-resellers.webp` | 4:5 | A stream splitting into several branches over mossy stones, seen from above at a low angle, calm water. Metaphor: a network of partners. |
| `who-buyers.webp` | 4:5 | Still forest pond reflecting the canopy, a single leaf on the surface, cream mist. Metaphor: calm, flexible terms. |
| `cta-mist.webp` | 16:9 | Wide misty forest, soft cream light through the trees, dark olive foreground left side kept empty for text. Also used as the Open Graph image (crop 1200x630). |

## Batch 2: icon set (SVG, one set)
One consistent set, 24 grid, 1.5 stroke, round caps and joins, outline only, `viewBox="0 0 24 24"`, `currentColor`, no fills outside currentColor, no `<style>`, no hex. Clean SVG code, single path set per icon.
| File | Meaning |
|---|---|
| `icon-paid-upfront.svg` | a bolt inside a circle (paid now) |
| `icon-flexible-terms.svg` | a calendar split into segments (instalments) |
| `icon-ai-decision.svg` | a four-point spark with a check (fast AI decision) |
| `icon-worldwide.svg` | a globe with meridians |
| `icon-software-hardware.svg` | a chip with a code bracket |
| `icon-clear-reporting.svg` | a rising line over three bars |

## Batch 3: brand mark
| File | Ratio | Subject |
|---|---|---|
| `favicon.svg` | 1:1 | A simple rounded square, lime #BEB13A, with an ink #0A0A02 geometric letter N made of two leaf-like strokes. SVG only. Flag to the owner: client logo files win once supplied. |

## Checks before use
One palette, one light direction, no text or faces in any photo; regenerate the whole set if one drifts. Alt text written at import; WebP; `width`/`height`; lazy-load below the fold.
