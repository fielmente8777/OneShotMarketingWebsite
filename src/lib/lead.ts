/**
 * Lead handling for the website forms.
 *
 * Every form on oneshotmarketing.ca posts to /api/lead. This module checks the
 * submission and builds the email. The route in src/app/api/lead/route.ts sends
 * it through the agency's own Google Workspace mailbox. No other company sees it.
 *
 * Kept free of Next.js imports so it can be unit tested with plain Node.
 */

/** The only inbox leads are ever sent to. Not configurable on purpose. */
export const LEAD_TO = "info@oneshotmarketing.ca";

export const MAX_BODY_BYTES = 20_000;
const MAX_FIELDS = 25;
const MAX_VALUE = 2000;

const FORM_RE = /^(home-quote|contact-audit|quote-bar-[a-z][a-z-]{1,39})$/;
const KEY_RE = /^[A-Za-z][A-Za-z0-9_-]{0,39}$/;
// Same rule the browser uses, so a lead that passes there passes here.
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i;
const PHONE_CHARS_RE = /^[0-9+().\-\s]+$/;

/** Fields the site sends that never belong in the email. */
const SKIP = new Set(["website", "idempotencyKey", "countryCode", "cc", "consent"]);

const LABELS: Record<string, string> = {
  name: "Name",
  business: "Business",
  email: "Email",
  phone: "Phone",
  industry: "Industry",
  goal: "Needs",
  teamSize: "Team size",
  areas: "Time lost on",
  message: "Message",
};

const FORM_TITLES: Record<string, string> = {
  "home-quote": "Homepage quote request",
  "contact-audit": "Free Growth Audit request",
};

export type Lead = {
  form: string;
  name: string;
  email: string;
  page: string;
  fields: [string, string][];
};

export type ParseResult =
  | { ok: true; lead: Lead }
  | { ok: false; status: number; error: string; silent?: boolean };

/** Plain text, no control characters except newlines and tabs, trimmed and capped. */
export function cleanText(value: unknown, max = MAX_VALUE): string {
  if (value === null || value === undefined) return "";
  const s = Array.isArray(value) ? value.map((v) => String(v)).join(", ") : String(value);
  return s
    .normalize("NFC")
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u2028\u2029]/g, "")
    .trim()
    .slice(0, max);
}

/** One line, safe for an email subject or a display name. */
export function oneLine(value: string, max = 150): string {
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, max);
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function label(key: string): string {
  if (LABELS[key]) return LABELS[key];
  const spaced = key.replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

export function formTitle(form: string): string {
  if (FORM_TITLES[form]) return FORM_TITLES[form];
  const page = form.replace(/^quote-bar-/, "").replace(/-/g, " ");
  return `Quote request (${page} page)`;
}

function bad(error: string, status = 400): ParseResult {
  return { ok: false, status, error };
}

/** Check a submission. Never throws. */
export function parseLead(input: unknown): ParseResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) return bad("Invalid request.");
  const raw = input as Record<string, unknown>;

  // Bots fill hidden fields. Answer as if it worked, send nothing.
  if (cleanText(raw._honey) || cleanText(raw.website)) {
    return { ok: false, status: 200, error: "spam", silent: true };
  }

  const form = cleanText(raw.form, 60);
  if (!FORM_RE.test(form)) return bad("Unknown form.");

  const name = cleanText(raw.name, 100);
  if (name.length < 2) return bad("Please enter your name.");
  if (!/\p{L}/u.test(name)) return bad("Please enter a valid name.");

  const email = cleanText(raw.email, 254);
  if (!EMAIL_RE.test(email)) return bad("Please enter a valid email address.");

  const phone = cleanText(raw.phone, 30);
  if (phone) {
    const digits = phone.replace(/\D/g, "").length;
    if (!PHONE_CHARS_RE.test(phone) || digits < 7 || digits > 15) return bad("Please enter a valid phone number.");
  }

  let page = cleanText(raw.page, 500);
  if (!/^https?:\/\//i.test(page)) page = "";

  const fields: [string, string][] = [];
  const seen = new Set<string>();
  for (const [key, value] of Object.entries(raw)) {
    if (key.startsWith("_") || SKIP.has(key) || key === "form" || key === "page") continue;
    if (!KEY_RE.test(key) || seen.has(key)) continue;
    const text = key === "name" ? name : key === "email" ? email : key === "phone" ? phone : cleanText(value);
    if (!text) continue;
    seen.add(key);
    fields.push([label(key), text]);
    if (fields.length > MAX_FIELDS) return bad("Too many fields.");
  }

  // Name, business, email and phone first, then the rest as sent.
  const order = ["Name", "Business", "Email", "Phone"];
  fields.sort((a, b) => {
    const ia = order.indexOf(a[0]);
    const ib = order.indexOf(b[0]);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });

  return { ok: true, lead: { form, name, email, page, fields } };
}

export type LeadEmail = {
  subject: string;
  text: string;
  html: string;
  replyTo: { name: string; address: string };
};

export function buildEmail(lead: Lead, meta: { at: Date }): LeadEmail {
  const subject = oneLine(`${formTitle(lead.form)}: ${lead.name}`);
  const when = meta.at.toLocaleString("en-CA", { timeZone: "America/Toronto", dateStyle: "medium", timeStyle: "short" });
  const rows: [string, string][] = [...lead.fields, ["Form", lead.form], ["Page", lead.page || "not given"], ["Received", `${when} (Toronto)`]];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + "\n\nReply to this email to answer the lead directly.\n";

  const tr = rows
    .map(
      ([k, v]) =>
        `<tr><th align="left" valign="top" style="padding:8px 12px;border-bottom:1px solid #e5e9ef;color:#183F62;white-space:nowrap">${escapeHtml(k)}</th>` +
        `<td style="padding:8px 12px;border-bottom:1px solid #e5e9ef;color:#1f2937;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
    )
    .join("");
  const html =
    `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px">` +
    `<p style="margin:0 0 12px;color:#183F62;font-size:16px"><strong>${escapeHtml(subject)}</strong></p>` +
    `<table cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #e5e9ef;max-width:640px">${tr}</table>` +
    `<p style="margin:12px 0 0;color:#6b7280">Reply to this email to answer the lead directly.</p></div>`;

  return { subject, text, html, replyTo: { name: oneLine(lead.name, 100), address: lead.email } };
}

/** Same-site check. A browser always sends Origin on a cross-site POST. */
export function sameOrigin(origin: string | null, host: string | null): boolean {
  if (!origin) return true;
  if (!host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

/** Sliding-window counter per key. Per server instance, so it slows abuse but is not a hard cap. */
export class RateLimiter {
  private hits = new Map<string, number[]>();
  private limit: number;
  private windowMs: number;
  constructor(limit: number, windowMs: number) {
    this.limit = limit;
    this.windowMs = windowMs;
  }
  allow(key: string, now = Date.now()): boolean {
    const from = now - this.windowMs;
    const list = (this.hits.get(key) || []).filter((t) => t > from);
    if (list.length >= this.limit) {
      this.hits.set(key, list);
      return false;
    }
    list.push(now);
    this.hits.set(key, list);
    if (this.hits.size > 5000) {
      for (const [k, v] of this.hits) if (!v.some((t) => t > from)) this.hits.delete(k);
    }
    return true;
  }
}

export function clientIp(headers: { get(name: string): string | null }): string {
  return (headers.get("x-real-ip") || (headers.get("x-forwarded-for") || "").split(",")[0] || "unknown").trim();
}
