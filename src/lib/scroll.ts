// One way to move the page to a target, used by every in-page jump (the form's jumps, the skip link).
// With Lenis running (smooth-scroll.tsx): lenis.scrollTo(el), no offset, since Lenis subtracts the page's
// scroll-padding-top and the target's scroll-margin-top itself. Without it (reduced motion, phones, before Lenis
// loads): the browser's scrollIntoView, which reads the same two values.
// Never writes the address bar or history.

import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function scrollToTarget(el: HTMLElement) {
  if (lenis) {
    lenis.scrollTo(el);
    return;
  }
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
}

/** Holds the page still while a dialog is open (the lightbox), and lets it go after. */
export function pauseScroll() {
  lenis?.stop();
}
export function resumeScroll() {
  lenis?.start();
}
