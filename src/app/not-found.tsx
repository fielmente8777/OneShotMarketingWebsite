import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found, One Shot Marketing",
  robots: { index: false },
};

const wrap = {
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
  maxWidth: 560,
  margin: "18vh auto",
  padding: "0 24px",
  color: "#10233a",
  lineHeight: 1.6,
} as const;

const btn = {
  display: "inline-block",
  marginRight: 12,
  marginTop: 8,
  padding: "12px 20px",
  borderRadius: 8,
  background: "#183F62",
  color: "#fff",
  textDecoration: "none",
  fontWeight: 600,
} as const;

export default function NotFound() {
  return (
    <main style={wrap}>
      <p style={{ color: "#F5A500", fontWeight: 700, margin: 0 }}>404</p>
      <h1 style={{ fontSize: 34, margin: "6px 0 12px" }}>This page does not exist</h1>
      <p>The address may be mistyped, or the page has moved.</p>
      <a href="/" style={btn}>Go to the home page</a>
      <a href="/contact" style={{ ...btn, background: "#fff", color: "#183F62", border: "1px solid #183F62" }}>
        Contact us
      </a>
    </main>
  );
}
