import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { preconnect } from "react-dom";

import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/google-tag-manager";
import { venue } from "@/content/venue";
import { fontVariables } from "@venue/fonts";

import "lenis/dist/lenis.css";
import "./globals.css";
// The venue's look: src/content/venues/<slug>.css.
import "@venue/theme.css";

// The GTM noscript right after <body>, the loader after hydration, metadataBase from the custom domain (else the Vercel
// production URL). Lenis runs in components/smooth-scroll.tsx (fine pointer, no reduced motion).
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : venue.siteUrl);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: venue.name,
  // Temporary ad landing pages: noindex on every route (plus the X-Robots-Tag header in next.config.ts).
  robots: { index: false, follow: true },
  icons: { icon: venue.brand.favicon, apple: venue.brand.appleIcon },
  openGraph: { type: "website", siteName: venue.name, locale: "en_CA" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Pinch zoom stays allowed (no maximumScale, no userScalable=false).
  themeColor: venue.brand.themeColor,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  // Google's tag manager loads on every route, so its connection opens early here.
  preconnect("https://www.googletagmanager.com");
  // suppressHydrationWarning: browser extensions (Tag Assistant) add attributes to <html> before React loads.
  return (
    <html lang="en-CA" suppressHydrationWarning>
      <body data-venue={venue.id} className={fontVariables}>
        <GoogleTagManagerNoScript />
        {children}
        <GoogleTagManager />
      </body>
    </html>
  );
}
