import nodemailer from "nodemailer";
import {
  LEAD_TO,
  MAX_BODY_BYTES,
  RateLimiter,
  buildEmail,
  clientIp,
  parseLead,
  sameOrigin,
} from "@/lib/lead";

/**
 * POST /api/lead
 *
 * Receives every form on the site and emails it to info@oneshotmarketing.ca
 * through the agency's own Google Workspace account (smtp.gmail.com).
 * Nothing goes to Eazotel, FormSubmit or any other service.
 *
 * Needs two environment variables on Vercel (Project, Settings, Environment Variables):
 *   SMTP_USER  info@oneshotmarketing.ca
 *   SMTP_PASS  a Google app password for that account (not the normal password)
 * Optional, for testing only: SMTP_HOST, SMTP_PORT, SMTP_SECURE.
 *
 * JavaScript forms get JSON back: { ok: true } or { ok: false, error }.
 * Forms posted without JavaScript are redirected to /thank-you or /send-error.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const limiter = new RateLimiter(8, 10 * 60 * 1000);

type Transport = ReturnType<typeof nodemailer.createTransport>;
let cached: { key: string; transport: Transport } | null = null;

function getTransport() {
  const user = process.env.SMTP_USER || LEAD_TO;
  const pass = process.env.SMTP_PASS;
  if (!pass) return null;
  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
  const key = [user, host, port, secure].join("|");
  if (!cached || cached.key !== key) {
    cached = {
      key,
      transport: nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
      }),
    };
  }
  return { user, transport: cached.transport };
}

function respond(req: Request, status: number, body: { ok: boolean; error?: string }) {
  const type = req.headers.get("content-type") || "";
  const fromPlainForm = type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data");
  if (fromPlainForm) {
    const target = new URL(body.ok ? "/thank-you" : "/send-error", req.url);
    return Response.redirect(target, 303);
  }
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

async function readBody(req: Request): Promise<unknown> {
  const type = req.headers.get("content-type") || "";
  const text = await req.text();
  if (Buffer.byteLength(text) > MAX_BODY_BYTES) throw new RangeError("too large");
  if (type.includes("application/json")) return JSON.parse(text);
  if (type.includes("application/x-www-form-urlencoded")) {
    const out: Record<string, string | string[]> = {};
    for (const [k, v] of new URLSearchParams(text)) {
      const prev = out[k];
      out[k] = prev === undefined ? v : Array.isArray(prev) ? [...prev, v] : [prev, v];
    }
    return out;
  }
  throw new TypeError("unsupported type");
}

export async function POST(req: Request) {
  const declared = Number(req.headers.get("content-length") || 0);
  if (declared > MAX_BODY_BYTES) return respond(req, 413, { ok: false, error: "Request too large." });

  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (!sameOrigin(req.headers.get("origin"), host)) return respond(req, 403, { ok: false, error: "Not allowed." });

  if (!limiter.allow(clientIp(req.headers))) {
    return respond(req, 429, { ok: false, error: "Too many requests. Please call us at (438) 855-4446." });
  }

  let input: unknown;
  try {
    input = await readBody(req);
  } catch (err) {
    const status = err instanceof RangeError ? 413 : err instanceof TypeError ? 415 : 400;
    return respond(req, status, { ok: false, error: "Invalid request." });
  }

  const parsed = parseLead(input);
  if (!parsed.ok) {
    if (parsed.silent) return respond(req, 200, { ok: true });
    return respond(req, parsed.status, { ok: false, error: parsed.error });
  }

  const mail = getTransport();
  if (!mail) {
    console.error("[lead] SMTP_PASS is not set. Lead not sent:", parsed.lead.form);
    return respond(req, 503, { ok: false, error: "Email is not set up yet." });
  }

  const email = buildEmail(parsed.lead, { at: new Date() });
  try {
    await mail.transport.sendMail({
      from: { name: "One Shot Marketing Website", address: mail.user },
      to: LEAD_TO,
      replyTo: email.replyTo,
      subject: email.subject,
      text: email.text,
      html: email.html,
    });
  } catch (err) {
    console.error("[lead] Send failed:", err instanceof Error ? err.message : err);
    return respond(req, 502, { ok: false, error: "We could not send your request." });
  }

  return respond(req, 200, { ok: true });
}

export function GET() {
  return Response.json({ ok: false, error: "Use POST." }, { status: 405, headers: { Allow: "POST" } });
}
