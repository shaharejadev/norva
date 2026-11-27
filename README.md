# Norva

One-page site for Norva: AI financing for software and hardware sales. Astro 7, static output, one on-demand route for the demo form. Design and copy are ported unchanged from the approved WordPress build (direction A, Moss Night); see `DESIGN.md`.

## Run

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # prerendered HTML in .vercel/output/static
```

Node 24 is what Vercel runs the function on; newer local versions only print a warning.

## Deploy

Vercel project `norva`, repo `shaharejadev/norva`.

```bash
npx vercel --prod
```

Set these in Vercel → Project → Settings → Environment Variables (Production and Preview), then redeploy:

| Variable | Meaning |
|---|---|
| `RESEND_API_KEY` | Resend API key |
| `RESEND_FROM` | Verified sender, e.g. `Norva <demo@your-domain.com>` |
| `DEMO_TO_EMAIL` | Where demo requests are delivered (client address still to confirm) |

Until they exist, the endpoint logs the problem and returns the form's existing error state (`/?demo=error#book-a-demo`); nothing is lost silently.

## Structure

- `public/assets/` — CSS, JS, fonts, photos, favicon, copied verbatim. `project.css` expects fonts at `../fonts` and the mist photo at `../img`, so keep this layout.
- `src/components/` — one component per section; `Odometer.astro` and `Icon.astro` port the two WordPress helpers.
- `src/data/site.ts` — nav links, stats, audiences, figures, features, FAQ. All copy lives here or in the components, unchanged.
- `src/pages/api/demo.ts` — form endpoint: honeypot, name/email validation, Resend, redirect to `#book-a-demo` with `?demo=thanks` or `?demo=error`.
- `src/pages/404.astro` — the "Nothing here" fallback.

The only CSS added during the port is `.demo-panel [hidden] { display: none; }`, because framework utilities such as `.flex` would otherwise beat the UA `[hidden]` rule used for the two form status states.

## Notes

- Figures on the page are concept examples, labelled as such. The quarterly amount, client contact details and real logos are still to confirm.
- `PLAN.md`, `DESIGN.md` and `.agent/state.md` carry the design record and the open questions.