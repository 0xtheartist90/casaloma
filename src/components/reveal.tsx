"use client";

// 28 Nov 2026 redesign: sections ease in as they reach the window. Only what starts below the first screen is touched, so
// nothing already on screen blinks; without JavaScript, or under reduced motion, everything simply shows. Siblings in one
// grid follow each other by 80 ms.

import { useEffect } from "react";

const SEL = [
  ".cl-section .cl-h2",
  ".cl-marquee",
  ".cl-card",
  ".cl-expect-photo",
  ".cl-expect-words",
  ".cl-here-words",
  ".cl-here-photo",
  ".cl-access",
  ".cl-band",
  ".cl-vclose-card",
].join(",");

export function Reveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const fold = window.innerHeight;
    document.querySelectorAll<HTMLElement>(SEL).forEach((el) => {
      if (el.getBoundingClientRect().top < fold) return;
      const i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty("--reveal-delay", `${(i % 3) * 80}ms`);
      el.setAttribute("data-reveal", "");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
