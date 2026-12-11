import type { NextConfig } from "next";

/**
 * The website itself is the static page in public/index.html (pages switch with #/ links).
 * Next.js only adds the /api/lead email route and the redirects below.
 */

// Old URLs from the previous site, sent to the matching new page.
// Temporary (307) for now. Switch to permanent once the new site has been live for a few weeks.
const OLD_PAGES: [string, string][] = [
  ["/about-us", "/#/about"],
  ["/contact-us", "/#/contact"],
  ["/our-work", "/#/work"],
  ["/privacy-policy", "/#/privacy"],
  ["/terms-and-conditions", "/#/privacy"],
  ["/services", "/#/marketing"],
  ["/services/:industry/performance-marketing", "/#/performance-marketing"],
  ["/services/:industry/social-media-marketing", "/#/social-media-marketing"],
  ["/services/:industry/search-engine-optimization", "/#/seo"],
  ["/services/:industry/website-design-and-development", "/#/software"],
  ["/services/:industry/crm", "/#/automation"],
  ["/services/:path*", "/#/marketing"],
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
      fallback: [],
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
    return [
      { source: "/:path*", headers: security },
      // The page changes with each release, so browsers always check for a new copy.
      {
        source: "/",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
      {
        source: "/index.html",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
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
