# 3beans.co.uk website

Static site deployed on Vercel from the `main` branch. No build step: Vercel serves the files as they are.

- `index.html` – the whole homepage (HTML + CSS in one file)
- `favicon.svg` – logo mark, also used in the header
- `vercel.json` – clean URLs

## Editing
- Edit the HTML directly, commit, push to `main`. Vercel deploys in about a minute.
- Use a branch for bigger changes: Vercel gives each branch a preview URL.

## Content rules
- Business: fixed-fee bookkeeping, payroll and VAT for UK cafés, coffee shops and restaurants (POS → Xero/QuickBooks).
- Prices must match the business plan (Single £129, Double £219, Triple £349, setup £149).
- Never say where leads come from. Listing POS systems we support is fine.
- No made-up testimonials, client logos, certifications or partner badges. Add them only when real.
- Plain, simple English; UK spelling.

## Hexclave (sign-in, emails, analytics)
- `hexclave.config.ts` – Hexclave settings (apps, sign-in methods). Synced to the local dev project by `npm run dev`.
- `hexclave/client.js` – loaded by every page except `bornomala.html` (kids game, deliberately not tracked); starts analytics (page views, clicks, session replays) and exposes `globalThis.hexclaveClientApp`. Add `<script type="module" src="/hexclave/client.js"></script>` to any new page.
- `hexclave/env.js` – public project ID for the live site (cloud project "3Beans", 43f34f62-…). Empty = Hexclave off.
- Trusted sign-in domains (3beans.co.uk, www, branch previews) are set per environment on the cloud project, not in `hexclave.config.ts`.
- **The cloud project's settings are owned by the client app repo (`3beans-app/hexclave.config.ts`: roles, teams, sign-in).** Don't push this site's `hexclave.config.ts` to the cloud project: it would wipe them. It is only for local dev of this site.
- Local: `npm install`, then `npm run dev` (http://localhost:3000). It fills `env.js` from the dev project automatically.
- `.vercelignore` keeps `package.json` and tooling out of the deploy, so Vercel still serves plain files with no build.
