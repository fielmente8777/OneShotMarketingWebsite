import type { ReactNode } from "react";

// Only the 404 page is rendered by Next.js. Every real page is static HTML in public/.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-CA">
      <body>{children}</body>
    </html>
  );
}
