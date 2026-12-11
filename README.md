# One Shot Marketing website

The live site for oneshotmarketing.ca, hosted on Vercel.

## How it is built

- `public/index.html` is the whole website, one page. Pages switch with `#/` links (for example `/#/about`).
  It is generated from the design source and copied in as a finished build, so edit the source, not this file.
- `src/app/api/lead/route.ts` is the only server code. Every form on the site posts to `/api/lead`.
- `src/lib/lead.ts` checks each submission and builds the email.
- `next.config.ts` serves `public/index.html` at `/`, redirects the old site's URLs to the new pages,
  and sets security headers.

## Where form leads go

Every form (the quote bar in each page hero, the one above the footer, the homepage quote form and the
Free Growth Audit form) emails **info@oneshotmarketing.ca** directly:

visitor's browser → oneshotmarketing.ca/api/lead (Vercel, this repo) → Google Workspace (smtp.gmail.com, signed in as info@) → info@ inbox

No outside form service is involved. The recipient is fixed in `src/lib/lead.ts` (`LEAD_TO`) and cannot be
changed by a visitor. Reply to a lead email and it goes to the visitor (Reply-To is set to their address).

## One-time setup (required, or every form shows an error)

1. Sign in to Google as **info@oneshotmarketing.ca**.
2. Turn on 2-Step Verification for that account if it is not on already.
3. Go to https://myaccount.google.com/apppasswords, create an app password named "Website", copy the 16 letters.
   If the page says app passwords are not available, a Google Workspace admin must allow them:
   Admin console, Security, Authentication, 2-Step Verification, and the account must have it turned on.
4. In Vercel: Project, Settings, Environment Variables. Add, for Production and Preview:
   - `SMTP_USER` = `info@oneshotmarketing.ca`
   - `SMTP_PASS` = the 16-letter app password (no spaces)
5. Redeploy. Send one test from the site and check the info@ inbox.

Until `SMTP_PASS` is set, `/api/lead` answers 503 and the visitor sees "We could not send your request"
with the phone number. It never shows a false thank-you.

## Protections on /api/lead

- Same-site check: posts from other websites are refused.
- Hidden honeypot field: bots that fill it get a normal reply and nothing is sent.
- Field checks match the browser's: name, email, phone format, known form names only.
- Size limits: 20 KB per request, 2000 characters per field, 25 fields.
- Line breaks are stripped from the subject and sender name, so no extra recipients can be added.
- All values are escaped in the HTML email.
- Rate limit: 8 leads per 10 minutes per visitor address, per server instance.

## Commands

```bash
npm install
npm test          # unit tests for the lead checks (Node 22.18 or newer)
npm run build
npm start         # http://localhost:3000
```

Local testing without sending real mail: copy `.env.example` to `.env.local` and point
`SMTP_HOST`/`SMTP_PORT` at a local test mail server.
