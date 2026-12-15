# One Shot Marketing website

The live site for oneshotmarketing.ca, hosted on Vercel.

## How it is built

- Every page is static HTML in `public/`: the home page is `public/index.html`, every other page is
  `public/p/<slug>.html` and is served at `/<slug>` (for example `/seo`, `/about`). Styles and scripts are shared in
  `public/assets/site.css` and `public/assets/site.js`. These files are generated from the design source and copied
  in as a finished build, so edit the source, not these files.
- Old `/#/seo` style links still work: a small script in each page sends them to `/seo`.
- `/get-started` is the landing page for ads. It is kept out of search (noindex, not in the sitemap) and has no main menu.
  `?service=website`, `automation`, `performance` or `social` switch its headline and preselect the service.
  `?preview=1` shows the dashed placeholders that still need real details (results, quotes, prices, booking link, FAQ answers).
- `src/app/api/lead/route.ts` is the only server code. It is the backup path for forms sent without JavaScript.
- `src/lib/lead.ts` checks those submissions and turns them into the Eazotel request.
- `src/app/not-found.tsx` is the 404 page.
- `next.config.ts` serves the page files at their clean addresses, redirects the old site's URLs to the new pages,
  marks the `/p/` copies noindex and sets security and cache headers.

## Where form leads go

Every form (the quote bar in each page hero, the one above the footer, the homepage quote form and the
Free Growth Audit form) sends its lead to Eazotel's contact system, the same way the previous site did:

- Endpoint: `https://nexon.eazotel.com/eazotel/addcontacts`
- Body: `{ Domain: "oneshotmarketing", Name, email, Contact: "+1 4165551234", Description }`
- Quote bars send `Description: "Industry Name: <industry>, Message: <message>"`, as before.
  The homepage quote and Free Growth Audit forms send their extra answers in Description, starting with the form's name.
- Success means Eazotel answers with `Status` true. Anything else shows the visitor an error with the phone
  number, never a false thank-you.

With JavaScript (almost every visitor) the browser posts straight to Eazotel. Without JavaScript the form posts to
`/api/lead`, which checks it and sends the same request to Eazotel, then redirects to `/thank-you`.
No setup or environment variables are needed.

Landing page leads start their Description with "Landing page: Free Growth Audit request" and add the service,
business, website and the ad source (utm values and the page version), so you can see which ad brought each lead.

## Email alert for each lead

Eazotel stores leads but does not email them. `docs/lead-alert.gs` is a Google Apps Script that emails
info@oneshotmarketing.ca for every lead, with Reply-To set to the lead. Setup steps are at the top of that file.
Once it is deployed, put its Web app URL in `LEAD_ALERT_URL` in the browser code (design source `site.js`) and in
`src/lib/lead.ts`, then rebuild. Empty means off. A failed alert never affects the lead or the visitor.

## Protections on /api/lead

- Same-site check: posts from other websites are refused.
- Hidden honeypot field: bots that fill it get a normal reply and nothing is sent.
- Field checks match the browser's: name, email, phone format, known form names only.
- Size limits: 20 KB per request, 2000 characters per field, 25 fields.
- Rate limit: 8 leads per 10 minutes per visitor address, per server instance.

## Commands

```bash
npm install
npm test          # unit tests for the lead checks (Node 22.18 or newer)
npm run build
npm start         # http://localhost:3000
```

Local testing without sending real leads: set `LEAD_ENDPOINT` to a local test server
(for example `LEAD_ENDPOINT=http://127.0.0.1:9000/eazotel/addcontacts npm start`). The browser forms always post to
the real Eazotel endpoint, so block it in your test browser.
