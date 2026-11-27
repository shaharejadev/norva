Updated: 2026-11-27 by Claude Code / Haiku 5.5
Project: Norva, AI B2B financing website (software and hardware) | Goal: Book a demo | Live: https://norva-theta.vercel.app (Vercel project `norva`) | Browser floor: Baseline widely available
Stack: Astro 7 (static) + `@astrojs/vercel` (one on-demand route), repo `shaharejadev/norva` (public) | Direction: A Moss Night (DESIGN.md)
Decisions:
- 2026-11-27 origin: built first as a WordPress classic theme at `.../Local Sites/norva/app/public/wp-content/themes/norva`; the design, copy and assets were approved there
- 2026-11-27 port: Astro in `/Users/muhammadreja/code/norva`; WordPress remains as the frozen reference
- 2026-11-27 Pencilino never used and not ported (live instructions were 401 in the WordPress build). Plain Astro components, framework.css, no prefix, tokens only
- 2026-11-27 CSS/JS/fonts/images copied byte-for-byte into `public/assets`; markup is a 1:1 translation; only added rule is `.demo-panel [hidden]` for the post-redirect status states
- 2026-11-27 form: `/api/demo` (Resend) replaces admin-post.php + wp_mail; honeypot kept, WordPress nonce has no equivalent
Done: layout head parity, Header, Hero, Trusted-by, Payment flexibility, Get paid upfront, Who it's for (carousel), Features + FAQ, CTA (demo form), Footer, 404 fallback, docs
Form: POST /api/demo -> validate name + email, honeypot `website` -> 303 `/?demo=thanks#book-a-demo` or `/?demo=error#book-a-demo`; sends through `https://api.resend.com/emails` with `RESEND_API_KEY`, `RESEND_FROM`, `DEMO_TO_EMAIL` (client address still TO CONFIRM)
Images: hero-moss.webp (Pexels, Jonathan Cooper, logged), who-vendors / who-resellers / who-buyers / cta-mist (Muse), 6 Muse icons inlined, favicon.svg. Alt text unchanged
Open questions: TO CONFIRM list in PLAN.md (phone, address, contact email, form email, quarterly amount, logos, reviews, team, socials, legal name)
Verification log (2026-11-27, Astro port):
- `npm run build` clean; `.vercel/output` has prerendered index.html/404.html and one function route for /api/demo
- Copy diff WordPress live HTML vs built index.html: identical text (403 lines), the only extra nodes are the two hidden status blocks
- Computed-style parity vs http://norva.local in headless Brave at 360/768/1280/1920: 0 differences across ~50 selectors x 29 properties, identical page heights, 0 horizontal overflow, 1 h1, no duplicate ids, 0 broken anchors, every image with alt, 0 console errors/warnings
- check-tokens.sh 0 violations; check-classes.js 668 class tokens, 0 unknown
- States: thanks hides the form, error keeps the form and shows the alert, default shows only the form
- Interactions: carousel appears only when the track overflows and steps by one card; mobile popover opens with aria-expanded, Escape closes it, an in-page link closes it; header hides on scroll down and returns on scroll up
- Reduced motion: no word animation, no transform, footer rays opaque, odometers at final digits
UNVERIFIED: Safari/Firefox, Lighthouse/CWV, screen-reader pass, real Resend delivery (needs the three env vars), quarterly price (TO CONFIRM)
Next step: owner sets the three Vercel env vars and submits the live form; then TO CONFIRM answers, a11y/CWV pass