# One Shot Marketing website

The live site for oneshotmarketing.ca, hosted on Vercel.

## How it is built

- `public/index.html` is the whole website, one page. Pages switch with `#/` links (for example `/#/about`).
  It is generated from the design source and copied in as a finished build, so edit the source, not this file.
- `src/app/api/lead/route.ts` is the only server code. It is the backup path for forms sent without JavaScript.
- `src/lib/lead.ts` checks those submissions and turns them into the Eazotel request.
- `next.config.ts` serves `public/index.html` at `/`, redirects the old site's URLs to the new pages,
  and sets security headers.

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
