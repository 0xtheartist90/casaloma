import type { MetadataRoute } from "next";

// Allow everything: a blocked page cannot show its noindex, and AdsBot-Google must read every final URL.
// No sitemap (brief s3).
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }] };
}
