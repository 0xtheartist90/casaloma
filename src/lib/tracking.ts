/**
 * Tracking for these pages: only the container named in the venue file, no gtag.js in code, no second container, no call
 * tracking number swap. Phone taps are not pushed from code: a phone number is a plain tel: link with a data-cta attribute,
 * and the container reads the click.
 *
 * The Buy Tickets click is a step, not a sale. Each one has its own id, the class js-buy-tickets and `cta_click`; no tag
 * here. Tess adds the click trigger once Roy has decided on tickets.
 *
 * The Tripleseat enquiry: three events, each once per page load, with exactly these keys and nothing else.
 * `page_version` is the row the server rendered, passed down as a prop, never read from the address bar. Never a name, an
 * email, a phone number, an event date, a guest count, a company, notes, a tick or Tripleseat's success message.
 */
import { venue } from "@/content/venue";

export const GTM_ID = venue.gtmId;

type DataLayerEvent = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

/** `cta_click` on every action and email link. Never a name, email, phone number or message. */
export function pushCta(ctaId: string, ctaLocation: string) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "cta_click", cta_id: ctaId, cta_location: ctaLocation, venue: venue.id });
}

const sentOnce = new Set<string>();

function pushOnce(name: string, keys: Record<string, string>) {
  if (typeof window === "undefined" || sentOnce.has(name)) return;
  sentOnce.add(name);
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...keys });
}

function enquiryKeys(pageVersion: string) {
  return { ts_form_id: venue.tripleseat.formId, venue: venue.id, page_version: pageVersion };
}

/** GA4 only (the container routes it): the drawn form first came half into view. */
export const pushEnquiryReady = (pageVersion: string) => pushOnce("enquiry_form_ready", enquiryKeys(pageVersion));
/** GA4 only: the first focus in any field of the drawn form. */
export const pushEnquiryStart = (pageVersion: string) => pushOnce("enquiry_form_start", enquiryKeys(pageVersion));

/**
 * When Tripleseat's success message appears. Form 546's script, read 7 Nov 2026, never calls custom_success_callback and
 * puts no lead id on the page, so today this event carries none. The id rides only if one arrives and matches this
 * pattern; otherwise the key is left out (never an empty string or a placeholder, which would merge later enquiries into
 * one transaction).
 */
export function pushEnquirySent(leadId: unknown, pageVersion: string) {
  const id = String(leadId ?? "");
  pushOnce("tripleseat_enquiry", { ...(/^[A-Za-z0-9_-]{1,40}$/.test(id) ? { ts_lead_id: id } : {}), ...enquiryKeys(pageVersion) });
}
