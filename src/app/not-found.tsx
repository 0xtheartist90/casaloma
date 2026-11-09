// Any other path answers 404, with the pages' own ruled words. Same noindex as every page.

import type { Metadata } from "next";
import { venue } from "@/content/venue";

export const metadata: Metadata = {
  title: venue.name,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="cl-wrap cl-doc">
      {/* eslint-disable-next-line @next/next/no-img-element -- a small prepared wordmark */}
      <img className="cl-logo" src={venue.brand.logoBlack} alt={venue.name} width={venue.brand.logoWidth} height={venue.brand.logoHeight} />
      <p>
        <a className="cl-link cl-tap" href="/visit">
          {venue.notFound.visit}
        </a>
      </p>
      <p>
        <a className="cl-link cl-tap" href="/events">
          {venue.notFound.events}
        </a>
      </p>
    </main>
  );
}
