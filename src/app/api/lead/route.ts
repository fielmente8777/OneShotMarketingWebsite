import {
  EAZOTEL_ENDPOINT,
  LEAD_ALERT_URL,
  MAX_BODY_BYTES,
  RateLimiter,
  clientIp,
  parseLead,
  sameOrigin,
  toEazotel,
} from "@/lib/lead";

/**
 * POST /api/lead
 *
 * Backup path for forms sent without JavaScript. (With JavaScript, the page posts each lead
 * straight to Eazotel from the browser, as the previous site did.)
 *
 * Checks the submission, sends it to Eazotel's contact endpoint in the same format the browser
 * uses, then redirects the visitor to /thank-you, or /send-error if Eazotel did not accept it.
 * JSON requests get { ok: true } or { ok: false, error } instead of a redirect.
 *
 * EAZOTEL_ENDPOINT can be overridden with the LEAD_ENDPOINT environment variable for testing only.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const limiter = new RateLimiter(8, 10 * 60 * 1000);

function respond(
  req: Request,
  status: number,
  body: { ok: boolean; error?: string }
) {
  const type = req.headers.get("content-type") || "";
  const fromPlainForm =
    type.includes("application/x-www-form-urlencoded") ||
    type.includes("multipart/form-data");
  if (fromPlainForm) {
    const target = new URL(body.ok ? "/thank-you" : "/send-error", req.url);
    return Response.redirect(target, 303);
  }
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

async function readBody(req: Request): Promise<unknown> {
  const type = req.headers.get("content-type") || "";
  const text = await req.text();
  if (Buffer.byteLength(text) > MAX_BODY_BYTES)
    throw new RangeError("too large");
  if (type.includes("application/json")) return JSON.parse(text);
  if (type.includes("application/x-www-form-urlencoded")) {
    const out: Record<string, string | string[]> = {};
    for (const [k, v] of new URLSearchParams(text)) {
      const prev = out[k];
      out[k] =
        prev === undefined ? v : Array.isArray(prev) ? [...prev, v] : [prev, v];
    }
    return out;
  }
  throw new TypeError("unsupported type");
}

export async function POST(req: Request) {
  const declared = Number(req.headers.get("content-length") || 0);
  if (declared > MAX_BODY_BYTES)
    return respond(req, 413, { ok: false, error: "Request too large." });

  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (!sameOrigin(req.headers.get("origin"), host))
    return respond(req, 403, { ok: false, error: "Not allowed." });

  if (!limiter.allow(clientIp(req.headers))) {
    return respond(req, 429, {
      ok: false,
      error: "Too many requests. Please call us at (438) 855-4446.",
    });
  }

  let input: unknown;
  try {
    input = await readBody(req);
  } catch (err) {
    const status =
      err instanceof RangeError ? 413 : err instanceof TypeError ? 415 : 400;
    return respond(req, status, { ok: false, error: "Invalid request." });
  }

  const parsed = parseLead(input);
  if (!parsed.ok) {
    if (parsed.silent) return respond(req, 200, { ok: true });
    return respond(req, parsed.status, { ok: false, error: parsed.error });
  }

  const site = `https://${host || "oneshotmarketing.ca"}`;
  try {
    const res = await fetch(process.env.LEAD_ENDPOINT || EAZOTEL_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: site,
        Referer: `${site}/`,
      },
      body: JSON.stringify(toEazotel(parsed.lead)),
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    });
    const out = (await res.json().catch(() => ({}))) as { success?: unknown };
    if (!res.ok || !out.success) {
      console.error("[lead] Eazotel did not accept the lead:", res.status);
      return respond(req, 502, {
        ok: false,
        error: "We could not send your request.",
      });
    }
  } catch (err) {
    console.error(
      "[lead] Eazotel request failed:",
      err instanceof Error ? err.message : err
    );
    return respond(req, 502, {
      ok: false,
      error: "We could not send your request.",
    });
  }

  // Email alert to info@. Never blocks or fails the lead: Eazotel already has it.
  const alertUrl = process.env.LEAD_ALERT_URL || LEAD_ALERT_URL;
  if (alertUrl) {
    try {
      await fetch(alertUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          t: "osm-lead-v1",
          form: parsed.lead.form,
          page: parsed.lead.page,
          // The alert script reads these names, whatever Eazotel's field names are.
          ...(({ name, email, phone, message }) => ({ Name: name, email, Contact: phone, Description: message }))(toEazotel(parsed.lead)),
        }),
        signal: AbortSignal.timeout(5_000),
        cache: "no-store",
      });
    } catch (err) {
      console.error(
        "[lead] alert email request failed:",
        err instanceof Error ? err.message : err
      );
    }
  }

  return respond(req, 200, { ok: true });
}

export function GET() {
  return Response.json(
    { ok: false, error: "Use POST." },
    { status: 405, headers: { Allow: "POST" } }
  );
}
