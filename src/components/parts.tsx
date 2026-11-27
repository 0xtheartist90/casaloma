// Small shared parts of the two pages: a ruled line with its links, the Buy Tickets link, the footer.

import type { Line } from "@/content/venue";
import { venue } from "@/content/venue";

export function RuledLine({ line }: { line: Line }) {
  if (typeof line === "string") return <>{line}</>;
  return (
    <>
      {line.map((part, i) =>
        typeof part === "string" ? (
          <span key={i}>{part}</span>
        ) : (
          <a key={i} className="cl-link cl-nowrap" href={part.href} data-cta={part.cta} data-cta-id={part.ctaId} data-cta-location={part.ctaId ? "page" : undefined}>
            {part.text}
          </a>
        ),
      )}
    </>
  );
}

export type TicketsWhere = "hero" | "closing" | "sticky" | "top" | "holiday" | "lights" | "expect" | "ga-card";

/** 9 Nov (Roy): each ticket button goes to its own TicketWeb page. The two holiday cards take the December calendar. */
export const ticketHref = (where: TicketsWhere) => (where === "holiday" ? venue.christmasUrl : where === "lights" ? venue.lightsUrl : venue.ticketUrl);

/**
 * The ticket click: a step, not a sale. For Tess's click trigger: the class js-buy-tickets on every one, and its own id
 * (buy-tickets-hero, -closing, -sticky, -top, -holiday, -lights, -expect, and since 9 Nov -ga-card and, inside the enlarged
 * photo, -lightbox; -mosaic is gone with the mosaic). `cta_click` carries the same id. No tag in the page.
 */
export function BuyTickets({ where, className }: { where: TicketsWhere; className: string }) {
  return (
    <a id={`buy-tickets-${where}`} className={`${className} js-buy-tickets`} href={ticketHref(where)} rel="noopener" data-cta-id={`buy-tickets-${where}`} data-cta-location={where}>
      {venue.visit.buy}
    </a>
  );
}

/** 8 Nov (Roy): Call in the phone sticky bar. A plain tel: link with data-cta; the container reads the tap (tracking.ts). */
export function CallLink({ tel, cta }: { tel: string; cta: string }) {
  return (
    <a className="cl-bar-call" href={tel} data-cta={cta}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1z" />
      </svg>
      {venue.stickyCall.label}
    </a>
  );
}

// 28 Nov 2026: the wordmark and the address beside Privacy, on the night green (the address is the ruled line CV-61).
export function SiteFooter() {
  const address = venue.visit.here.lines[0];
  return (
    <footer className="cl-footer">
      <div className="cl-wrap cl-footer-in">
        {/* eslint-disable-next-line @next/next/no-img-element -- a small prepared wordmark */}
        <img className="cl-logo cl-footer-logo" src={venue.brand.logoWhite} alt={venue.name} width={venue.brand.logoWidth} height={venue.brand.logoHeight} />
        {typeof address === "string" && <p className="cl-footer-address">{address}</p>}
        <a className="cl-link cl-footer-privacy" href="/privacy">
          {venue.privacyLabel}
        </a>
      </div>
    </footer>
  );
}
