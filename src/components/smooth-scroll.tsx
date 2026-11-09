"use client";

// Lenis smooth scrolling (Roy, 15 Oct 2026), to Quinn's setup (BLUEBOVINE-LP-LENIS-QA-2026-10-15.md, s1):
// - lenis pinned at 1.3.26, the lab's version.
// - One window instance, created only while "(prefers-reduced-motion: no-preference) and (pointer: fine)"
//   matches, destroyed live when it stops matching: no Lenis under reduced motion, none on phones, touch is
//   never smoothed.
// - Options: autoRaf true, anchors false, syncTouch false, allowNestedScroll true; everything else Lenis's
//   default.
// - The shake fix (21 Oct 2026): no data-lenis-prevent on a box that does not scroll by itself (the enquiry form).
//   Over such a box the browser scrolled the page while Lenis was still gliding, and Lenis set the page back on the
//   next frame, so the page shook. Lenis now glides the page over it like everywhere else, and allowNestedScroll gives
//   the wheel to any box inside that really scrolls (a list in Tripleseat's controls) until that box reaches its end.
// - Jumps go through src/lib/scroll.ts: lenis.scrollTo(el) with no offset (Lenis subtracts the page's
//   scroll-padding-top and the target's scroll-margin-top itself).
// Loaded after hydration as its own small file, so it never delays the first paint.

import { useEffect } from "react";
import type Lenis from "lenis";
import { setLenis } from "@/lib/scroll";

const WANTED = "(prefers-reduced-motion: no-preference) and (pointer: fine)";

export function SmoothScroll() {
  useEffect(() => {
    const mq = window.matchMedia(WANTED);
    let lenis: Lenis | null = null;
    let alive = true;

    const start = async () => {
      if (!mq.matches || lenis) return;
      const { default: LenisClass } = await import("lenis");
      if (!alive || !mq.matches || lenis) return;
      // Tripleseat's time list hangs from the page's body: `prevent` names it, so it scrolls natively.
      lenis = new LenisClass({ autoRaf: true, anchors: false, syncTouch: false, allowNestedScroll: true, prevent: (node) => !!node.closest?.("div.timeselect") });
      setLenis(lenis);
    };
    const stop = () => {
      lenis?.destroy();
      lenis = null;
      setLenis(null);
    };
    const onChange = () => (mq.matches ? void start() : stop());

    void start();
    mq.addEventListener("change", onChange);
    return () => {
      alive = false;
      mq.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  return null;
}
