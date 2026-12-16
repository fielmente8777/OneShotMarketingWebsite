// Unit tests for src/lib/lead.ts. Run with: npm test (Node 22.18 or newer strips the types).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  EAZOTEL_DOMAIN,
  EAZOTEL_ENDPOINT,
  RateLimiter,
  cleanText,
  clientIp,
  leadDescription,
  leadPhone,
  parseLead,
  sameOrigin,
  toEazotel,
} from "../src/lib/lead.ts";

const good = {
  form: "quote-bar-home",
  page: "https://oneshotmarketing.ca/#/home",
  name: "Jane Doe",
  email: "jane@example.com",
  phone: "+1 4165550123",
  industry: "Insurance",
  message: "Need SEO help",
};

test("same Eazotel endpoint and site key as the previous site", () => {
  assert.equal(EAZOTEL_ENDPOINT, "https://gn.eazotel.com/api/v1/public/leads");
  assert.equal(EAZOTEL_DOMAIN, "oneshotmarketing");
});

test("a valid quote bar lead passes with fields in a fixed order", () => {
  const r = parseLead(good);
  assert.equal(r.ok, true);
  assert.deepEqual(
    r.lead.fields.map((f) => f[0]),
    ["Name", "Email", "Phone", "Industry", "Message"]
  );
  assert.equal(r.lead.page, good.page);
});

test("home quote and growth audit forms pass, arrays are joined", () => {
  const audit = parseLead({
    ...good,
    form: "contact-audit",
    business: "Acme",
    teamSize: "2-10",
    areas: ["lead-follow-up", "reporting"],
  });
  assert.equal(audit.ok, true);
  assert.deepEqual(
    audit.lead.fields.slice(0, 4).map((f) => f[0]),
    ["Name", "Business", "Email", "Phone"]
  );
  assert.ok(
    audit.lead.fields.some(
      ([k, v]) => k === "Time lost on" && v === "lead-follow-up, reporting"
    )
  );
  assert.equal(
    parseLead({ ...good, form: "home-quote", goal: "Website" }).ok,
    true
  );
});

test("bad inputs are refused with a clear message", () => {
  const cases = [
    [null, "Invalid request."],
    [[good], "Invalid request."],
    ["text", "Invalid request."],
    [{ ...good, form: "" }, "Unknown form."],
    [{ ...good, form: "evil-form" }, "Unknown form."],
    [{ ...good, form: "quote-bar-<script>" }, "Unknown form."],
    [{ ...good, name: "" }, "Please enter your name."],
    [{ ...good, name: "J" }, "Please enter your name."],
    [{ ...good, name: "12345" }, "Please enter a valid name."],
    [{ ...good, email: "" }, "Please enter a valid email address."],
    [{ ...good, email: "jane@example" }, "Please enter a valid email address."],
    [
      { ...good, email: "jane@ex ample.com" },
      "Please enter a valid email address.",
    ],
    [
      { ...good, email: "a@b.com\r\nBcc: victim@x.com" },
      "Please enter a valid email address.",
    ],
    [{ ...good, phone: "416-CALL-NOW" }, "Please enter a valid phone number."],
    [{ ...good, phone: "12345" }, "Please enter a valid phone number."],
    [
      { ...good, phone: "1234567890123456" },
      "Please enter a valid phone number.",
    ],
  ];
  for (const [input, msg] of cases) {
    const r = parseLead(input);
    assert.equal(r.ok, false, JSON.stringify(input));
    assert.equal(r.error, msg, JSON.stringify(input));
    assert.equal(r.status, 400);
  }
});

test("phone is optional, international numbers pass", () => {
  assert.equal(parseLead({ ...good, phone: "" }).ok, true);
  assert.equal(parseLead({ ...good, phone: "+91 98765 43210" }).ok, true);
});

test("honeypot filled: reported as silent so nothing is sent", () => {
  for (const trap of [{ _honey: "x" }, { website: "http://spam.example" }]) {
    const r = parseLead({ ...good, ...trap });
    assert.equal(r.ok, false);
    assert.equal(r.silent, true);
  }
});

test("internal and odd keys never reach the email", () => {
  const r = parseLead({
    ...good,
    _subject: "x",
    _template: "table",
    idempotencyKey: "k",
    countryCode: "CA",
    "bad key": "x",
    "<img>": "x",
  });
  assert.equal(r.ok, true);
  const keys = r.lead.fields.map((f) => f[0]);
  for (const k of [
    "Subject",
    "Template",
    "Idempotency key",
    "Country code",
    "Bad key",
    "<img>",
  ])
    assert.ok(!keys.includes(k), k);
});

test("too many fields refused, long values capped", () => {
  const many = { ...good };
  for (let i = 0; i < 40; i++) many["f" + i] = "x";
  assert.equal(parseLead(many).error, "Too many fields.");
  const r = parseLead({ ...good, message: "a".repeat(10_000) });
  assert.equal(r.lead.fields.find((f) => f[0] === "Message")[1].length, 2000);
});

test("control characters removed, newlines kept", () => {
  assert.equal(cleanText("a\u0000b\u0007c\r\nd\u2028e"), "abc\nde");
  assert.equal(cleanText(undefined), "");
  assert.equal(cleanText(["a", "b"]), "a, b");
});

test("page must be an http(s) URL", () => {
  assert.equal(
    parseLead({ ...good, page: "javascript:alert(1)" }).lead.page,
    ""
  );
});

test("quote bar lead becomes the previous site's exact Eazotel request", () => {
  const r = parseLead(good);
  assert.deepEqual(toEazotel(r.lead), {
    domain: "oneshotmarketing",
    name: "Jane Doe",
    email: "jane@example.com",
    phone: "+1 4165550123",
    message: "Industry Name: Insurance, Message: Need SEO help",
  });
});

test("audit and homepage forms carry their extra answers in Description", () => {
  const audit = parseLead({ ...good, form: "contact-audit", industry: "", message: "", business: "Acme", teamSize: "2-10", areas: ["lead-follow-up", "reporting"] });
  assert.equal(toEazotel(audit.lead).message, "Free Growth Audit request, Business: Acme, Team size: 2-10, Time lost on: lead-follow-up, reporting");
  const home = parseLead({ ...good, form: "home-quote", industry: "", business: "Acme", goal: "Website", message: "Soon" });
  assert.equal(toEazotel(home.lead).message, "Homepage quote request, Business: Acme, Needs: Website, Message: Soon");
  assert.equal(leadDescription("quote-bar-seo", {}), "Industry Name: , Message: ");
});

test("phone formatted like the previous site", () => {
  assert.equal(leadPhone("+1 4165550123"), "+1 4165550123");
  assert.equal(leadPhone("+91 98765 43210"), "+91 9876543210");
  assert.equal(leadPhone("416-555-0123"), "+1 4165550123");
  assert.equal(leadPhone("1 (416) 555-0123"), "+1 4165550123");
  assert.equal(leadPhone(""), "");
});

test("names and messages pass through untouched apart from control characters", () => {
  const r = parseLead({ ...good, name: "Zoë O'Brien <b>", message: "Line 1\r\nLine 2\u0000" });
  const e = toEazotel(r.lead);
  assert.equal(e.name, "Zoë O'Brien <b>");
  assert.equal(e.message, "Industry Name: Insurance, Message: Line 1\nLine 2");
});

test("same-origin check", () => {
  assert.equal(sameOrigin(null, "oneshotmarketing.ca"), true);
  assert.equal(
    sameOrigin("https://oneshotmarketing.ca", "oneshotmarketing.ca"),
    true
  );
  assert.equal(
    sameOrigin("https://ONESHOTMARKETING.ca", "oneshotmarketing.ca"),
    true
  );
  assert.equal(
    sameOrigin("https://evil.example", "oneshotmarketing.ca"),
    false
  );
  assert.equal(
    sameOrigin(
      "https://oneshotmarketing.ca.evil.example",
      "oneshotmarketing.ca"
    ),
    false
  );
  assert.equal(sameOrigin("null", "oneshotmarketing.ca"), false);
  assert.equal(sameOrigin("https://oneshotmarketing.ca", null), false);
});

test("rate limiter: 8 per window per address, then resets", () => {
  const rl = new RateLimiter(8, 1000);
  for (let i = 0; i < 8; i++) assert.equal(rl.allow("a", 0), true);
  assert.equal(rl.allow("a", 10), false);
  assert.equal(rl.allow("b", 10), true);
  assert.equal(rl.allow("a", 1001), true);
});

test("client IP from Vercel headers", () => {
  const h = (o) => ({ get: (k) => o[k] ?? null });
  assert.equal(clientIp(h({ "x-real-ip": "1.2.3.4" })), "1.2.3.4");
  assert.equal(
    clientIp(h({ "x-forwarded-for": "5.6.7.8, 10.0.0.1" })),
    "5.6.7.8"
  );
  assert.equal(clientIp(h({})), "unknown");
});

test("landing page form is accepted and its Description names the service and source", () => {
  const r = parseLead({ form: "landing-page", name: "Asha Patel", email: "asha@example.ca", phone: "416 555 1234",
    service: "automation", business: "Patel Dental", siteUrl: "pateldental.ca", utm: "source=facebook; version=automation" });
  assert.equal(r.ok, true);
  const p = toEazotel(r.lead);
  assert.equal(p.message, "Landing page: Free Growth Audit request, Business: Patel Dental, Service: AI Automation, Website: pateldental.ca, Source: source=facebook; version=automation");
  assert.equal(p.phone, "+1 4165551234");
});

test("landing page lead with an unknown service keeps the raw value, a bad form name is refused", () => {
  const r = parseLead({ form: "landing-page", name: "Asha Patel", email: "asha@example.ca", service: "seo" });
  assert.equal(r.ok, true);
  assert.match(toEazotel(r.lead).message, /Service: seo/);
  assert.equal(parseLead({ form: "landing-pages", name: "Asha Patel", email: "asha@example.ca" }).ok, false);
});

test("city page quote bar: the city travels with the lead", () => {
  const r = parseLead({ form: "quote-bar-marketing-agency-toronto", name: "Asha Patel", email: "asha@example.ca", phone: "416 555 1234",
    industry: "Immigration", message: "Hi", place: "Toronto city page" });
  assert.equal(r.ok, true);
  assert.equal(toEazotel(r.lead).message, "Industry Name: Immigration, Message: Hi, Page: Toronto city page");
});
