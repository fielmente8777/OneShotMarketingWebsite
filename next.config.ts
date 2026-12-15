import type { NextConfig } from "next";

/**
 * The website is static HTML in public/: the home page is public/index.html and every other page is
 * public/p/<slug>.html, served at /<slug> by the fallback rewrite below. Next.js adds the /api/lead route,
 * the redirects from the previous site's URLs and the headers.
 */

// Old URLs from the previous site, sent to the matching new page.
// Temporary (307) for now. Switch to permanent once the new site has been live for a few weeks.
const OLD_PAGES: [string, string][] = [
  ["/about-us", "/about"],
  ["/contact-us", "/contact"],
  ["/our-work", "/work"],
  ["/privacy-policy", "/privacy"],
  ["/terms-and-conditions", "/privacy"],
  ["/services", "/marketing"],
  ["/services/:industry/performance-marketing", "/performance-marketing"],
  ["/services/:industry/social-media-marketing", "/social-media-marketing"],
  ["/services/:industry/search-engine-optimization", "/seo"],
  ["/services/:industry/website-design-and-development", "/software"],
  ["/services/:industry/crm", "/automation"],
  ["/services/:path*", "/marketing"],
  ["/industries-we-serve", "/"],
  ["/industries-we-serve/:path*", "/"],
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/index.html" },
        { source: "/thank-you", destination: "/thank-you.html" },
        { source: "/send-error", destination: "/send-error.html" },
      ],
      afterFiles: [],
      // Any other one-part address (/seo, /about) is the page file of that name, if there is one.
      // Addresses with no page file fall through to the 404 page.
      fallback: [{ source: "/:slug([a-z0-9-]+)", destination: "/p/:slug.html" }],
    };
  },
  async redirects() {
    return OLD_PAGES.map(([source, destination]) => ({
      source,
      destination,
      permanent: false,
    }));
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
      {
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains",
      },
    ];
    const fresh = [
      { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
    ];
    return [
      { source: "/:path*", headers: security },
      // Page files are only reached through their clean address. The copies under /p/ stay out of search.
      {
        source: "/p/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }, ...fresh],
      },
      // Pages change with each release, so browsers always check for a new copy.
      { source: "/:slug([a-z0-9-]+)", headers: fresh },
      { source: "/", headers: fresh },
      { source: "/index.html", headers: fresh },
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
