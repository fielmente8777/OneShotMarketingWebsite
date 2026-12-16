/**
 * Lead handling for website forms sent without JavaScript.
 *
 * With JavaScript, each form posts straight to Eazotel from the browser (public/index.html, sendLead),
 * exactly as the previous site did. Without JavaScript, the browser posts to /api/lead. This module checks
 * that submission and turns it into the same Eazotel request, which src/app/api/lead/route.ts sends.
 *
 * Kept free of Next.js imports so it can be unit tested with plain Node.
 */

/** Eazotel contact endpoint and site key, the same ones the previous site used. */
export const EAZOTEL_ENDPOINT = "https://gn.eazotel.com/api/v1/public/leads";
/**
 * Email alert: the Google Apps Script web app that emails info@ for each lead (lead-alert.gs in the design source).
 * Empty means off. Keep it the same as LEAD_ALERT_URL in the browser code. LEAD_ALERT_URL in the environment overrides it.
 */
export const LEAD_ALERT_URL = "";
export const EAZOTEL_DOMAIN = "oneshotmarketing";

export const MAX_BODY_BYTES = 20_000;
const MAX_FIELDS = 25;
const MAX_VALUE = 2000;

const FORM_RE = /^(home-quote|contact-audit|landing-page|quote-bar-[a-z][a-z-]{1,39})$/;
const KEY_RE = /^[A-Za-z][A-Za-z0-9_-]{0,39}$/;
// Same rule the browser uses, so a lead that passes there passes here.
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i;
const PHONE_CHARS_RE = /^[0-9+().\-\s]+$/;

/** Fields the site sends that never belong in the email. */
const SKIP = new Set([
  "website",
  "idempotencyKey",
  "countryCode",
  "cc",
  "consent",
]);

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
  service: "Service",
  siteUrl: "Website",
  utm: "Source",
  place: "Page",
};

const FORM_TITLES: Record<string, string> = {
  "home-quote": "Homepage quote request",
  "contact-audit": "Free Growth Audit request",
  "landing-page": "Landing page: Free Growth Audit request",
};

/** The landing page form sends a service key. The browser sends the label, so both read the same in Eazotel. */
const SERVICE_LABELS: Record<string, string> = {
  website: "Website",
  automation: "AI Automation",
  performance: "Performance Marketing",
  social: "Social Media Marketing",
  "not-sure": "Not sure yet",
};

export type Lead = {
  form: string;
  name: string;
  email: string;
  page: string;
  fields: [string, string][];
  values: Record<string, string>;
};

export type ParseResult =
  | { ok: true; lead: Lead }
  | { ok: false; status: number; error: string; silent?: boolean };

/** Plain text, no control characters except newlines and tabs, trimmed and capped. */
export function cleanText(value: unknown, max = MAX_VALUE): string {
  if (value === null || value === undefined) return "";
  const s = Array.isArray(value)
    ? value.map((v) => String(v)).join(", ")
    : String(value);
  return s
    .normalize("NFC")
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u2028\u2029]/g, "")
    .trim()
    .slice(0, max);
}

function label(key: string): string {
  if (LABELS[key]) return LABELS[key];
  const spaced = key
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .toLowerCase();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function bad(error: string, status = 400): ParseResult {
  return { ok: false, status, error };
}

/** Check a submission. Never throws. */
export function parseLead(input: unknown): ParseResult {
  if (!input || typeof input !== "object" || Array.isArray(input))
    return bad("Invalid request.");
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
    if (!PHONE_CHARS_RE.test(phone) || digits < 7 || digits > 15)
      return bad("Please enter a valid phone number.");
  }

  let page = cleanText(raw.page, 500);
  if (!/^https?:\/\//i.test(page)) page = "";

  const fields: [string, string][] = [];
  const values: Record<string, string> = {};
  const seen = new Set<string>();
  for (const [key, value] of Object.entries(raw)) {
    if (
      key.startsWith("_") ||
      SKIP.has(key) ||
      key === "form" ||
      key === "page"
    )
      continue;
    if (!KEY_RE.test(key) || seen.has(key)) continue;
    const text =
      key === "name"
        ? name
        : key === "email"
          ? email
          : key === "phone"
            ? phone
            : cleanText(value);
    if (!text) continue;
    seen.add(key);
    values[key] = text;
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

  return { ok: true, lead: { form, name, email, page, fields, values } };
}

export type EazotelPayload = {
  domain: string;
  name: string;
  email: string;
  phone: string;
  message: string;
};

/** Phone in the format the previous site sent: "+1 4165551234". */
export function leadPhone(p: string): string {
  const s = (p || "").trim();
  if (!s) return "";
  const m = s.match(/^\+(\d{1,4})[\s-]*(.*)$/);
  if (m) return "+" + m[1] + " " + m[2].replace(/\D/g, "");
  const d = s.replace(/\D/g, "");
  return d.length === 11 && d[0] === "1" ? "+1 " + d.slice(1) : "+1 " + d;
}

const DESC_LABELS: [string, string][] = [
  ["business", "Business"],
  ["goal", "Needs"],
  ["teamSize", "Team size"],
  ["areas", "Time lost on"],
  ["industry", "Industry Name"],
  ["message", "Message"],
  ["service", "Service"],
  ["siteUrl", "Website"],
  ["utm", "Source"],
  ["place", "Page"],
];

/** Same Description text the browser sends. Quote bars keep the previous site's exact wording. */
export function leadDescription(form: string, v: Record<string, string>): string {
  if (form.startsWith("quote-bar-"))
    return `Industry Name: ${v.industry || ""}, Message: ${v.message || ""}${v.place ? `, Page: ${v.place}` : ""}`;
  const parts = [FORM_TITLES[form] || "Website enquiry"];
  for (const [k, l] of DESC_LABELS) {
    if (!v[k]) continue;
    parts.push(`${l}: ${k === "service" ? SERVICE_LABELS[v[k]] || v[k] : v[k]}`);
  }
  return parts.join(", ");
}

export function toEazotel(lead: Lead): EazotelPayload {
  return {
    domain: EAZOTEL_DOMAIN,
    name: lead.name,
    email: lead.email,
    phone: leadPhone(lead.values.phone || ""),
    message: leadDescription(lead.form, lead.values),
  };
}

/** Same-site check. A browser always sends Origin on a cross-site POST. */
export function sameOrigin(
  origin: string | null,
  host: string | null
): boolean {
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
      for (const [k, v] of this.hits)
        if (!v.some((t) => t > from)) this.hits.delete(k);
    }
    return true;
  }
}

export function clientIp(headers: {
  get(name: string): string | null;
}): string {
  return (
    headers.get("x-real-ip") ||
    (headers.get("x-forwarded-for") || "").split(",")[0] ||
    "unknown"
  ).trim();
}
