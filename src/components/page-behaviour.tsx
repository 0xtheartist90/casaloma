"use client";

// One delegated click listener for the whole page (no per-button client components):
// - every `cta_click` from an element with data-cta-id,
// - in-page anchors move the page through src/lib/scroll.ts (Lenis scrollTo, or the browser's own scroll) and never write
//   the address bar or history, so Back always returns to Google; instant under reduced motion,
// - a jump lands a section's heading, or the element itself when it has none.
// tel: links are left alone: the container reads the click and its data-cta attribute. Buy Tickets is a plain link to
// TicketWeb: `cta_click` fires and the browser goes.

import { useEffect } from "react";
import { scrollToTarget } from "@/lib/scroll";
import { pushCta } from "@/lib/tracking";

export function PageBehaviour() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const el = (e.target as Element | null)?.closest<HTMLElement>("a, button");
      if (!el) return;

      const ctaId = el.dataset.ctaId;
      if (ctaId) pushCta(ctaId, el.dataset.ctaLocation ?? "page");

      const href = el.getAttribute("href");
      if (!href || !href.startsWith("#") || href.length < 2) return;
      const id = href.slice(1);
      const target = document.getElementById(id);
      // An in-page link with no target does nothing rather than writing a fragment into the address bar and history.
      e.preventDefault();
      if (!target) return;

      // A target marked data-land="section" (the form's panel) lands whole; a section lands its own heading.
      const heading = document.getElementById(target.getAttribute("aria-labelledby") ?? "");
      const dest = target.dataset.land === "section" ? target : (heading ?? target);
      target.focus({ preventScroll: true });
      scrollToTarget(dest);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
