# David's Insurance

Public website for David's Insurance with Home, Contact, SMS Opt-In, Privacy Policy and Terms & Conditions pages, plus 12 insurance guides in English and Spanish (`/es`).

## Deploy to Vercel

Import this GitHub repository into Vercel. Vercel will detect Next.js automatically; no environment variables are required.

## Run on Cloudflare (Akroven)

The site runs as a Cloudflare Worker through [OpenNext](https://opennext.js.org/cloudflare), so it no longer needs Vercel.

- `npm run preview` builds the Worker and serves it locally (Wrangler).
- `npm run deploy` builds and deploys the `davidsinsurance` Worker with `wrangler.jsonc`.
- The quote form reads these Worker secrets (set with `npx wrangler secret put NAME` or in Akroven):
  `RESEND_API_KEY`, `PACIFICA_CRM_LEAD_URL`, `PACIFICA_CRM_WEBHOOK_SECRET`, `QUOTE_TO_EMAIL`, `QUOTE_FROM_EMAIL`.
  For local runs put them in `.dev.vars` (ignored by git).

## Guides and the short call form

- Guide text lives in `lib/guides/` (one entry holds the English and Spanish versions). Add a guide there and the pages,
  language link, sitemap and home page lists follow.
- The name, phone, address and license number live in `lib/business.ts`.
- `/api/call-request` takes a name, phone and ZIP. It saves to Pacifica and emails David, and counts as received when
  either copy is safe. Campaign links use `utm_source`, `utm_medium`, `utm_campaign` and `utm_content` (the asset ID).
- `npm test` checks that both languages match, that no page promises savings, and that requests are delivered or refused
  honestly.
