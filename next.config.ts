import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

// One codebase, one venue per build, as the source build: NEXT_PUBLIC_VENUE=<slug> (default casaloma here) points the
// aliases at that venue's files in src/content/venues/: its data (<slug>.ts), its faces (<slug>.fonts.ts), its look
// (<slug>.css).
const VENUE = process.env.NEXT_PUBLIC_VENUE || "casaloma";
const venueDir = path.join(process.cwd(), "src", "content", "venues");
const files = { config: `${VENUE}.ts`, fonts: `${VENUE}.fonts.ts`, theme: `${VENUE}.css` };
const missing = Object.values(files).filter((f) => !fs.existsSync(path.join(venueDir, f)));
if (missing.length) {
  throw new Error(`NEXT_PUBLIC_VENUE="${VENUE}": missing ${missing.join(", ")} in src/content/venues.`);
}

// Two pages at one address, /visit and /events. The `?for=` rows: each value is its own prerendered page at
// /visit/for/<value> or /events/for/<value>, served by a rewrite, so the address bar keeps the URL exactly as typed (gclid
// and every other parameter included) and the server HTML already holds that row's heading. Any other value, or none:
// the default row. The /for/ paths answer 404 when requested directly (src/proxy.ts). Keep these lists equal to the
// venue file's row keys: the pages' generateStaticParams read the same keys.
const VISIT_ROWS = ["things-to-do", "attractions", "museums", "family", "worth-it"];
const EVENTS_ROWS = ["private-events", "event-space"];

const alias = {
  "@venue/config": `./src/content/venues/${files.config}`,
  "@venue/fonts": `./src/content/venues/${files.fonts}`,
  "@venue/theme.css": `./src/content/venues/${files.theme}`,
};

const nextConfig: NextConfig = {
  // A second build folder lets a test build sit beside the running one (NEXT_DIST_DIR=.next-verify).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  env: { NEXT_PUBLIC_VENUE: VENUE },
  // "/" has no page of its own: it goes to /visit, with its parameters. Temporary (307), since the pages are provisional
  // until the new casaloma.ca is read. A chooser would need words RULED COPY does not give.
  async redirects() {
    return [{ source: "/", destination: "/visit", permanent: false }];
  },
  async rewrites() {
    const rows = (page: string, values: string[]) =>
      values.map((value) => ({ source: page, has: [{ type: "query" as const, key: "for", value }], destination: `${page}/for/${value}` }));
    return { beforeFiles: [...rows("/visit", VISIT_ROWS), ...rows("/events", EVENTS_ROWS)], afterFiles: [], fallback: [] };
  },
  poweredByHeader: false,
  // `next dev` otherwise appends its own block to CLAUDE.md on every start.
  agentRules: false,
  devIndicators: false,
  // The final URL carries no trailing slash; Next's default keeps it as written (no redirect, gclid survives).
  trailingSlash: false,
  turbopack: { resolveAlias: alias },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      ...Object.fromEntries(Object.entries(alias).map(([k, v]) => [k, path.join(process.cwd(), v)])),
    };
    return config;
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75, 80],
    // Optimized photos stay in the browser's and the edge's cache for 31 days. Their addresses carry the deploy.
    minimumCacheTTL: 2678400,
  },
  // The page's styles ship inside the HTML, so the first paint waits on no stylesheet request.
  experimental: { inlineCss: true },
  // Temporary ad landing pages: never in the index (the metadata says the same on every route).
  // robots.txt still allows everything, so AdsBot-Google and every crawler can read this header.
  async headers() {
    return [
      { source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/venues/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
};

export default nextConfig;
