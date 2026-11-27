"use client";

// The top bar on desktop (Sally's plan V0, 8 Nov): logo, the page's sections, hours and Buy Tickets, through the whole page
// once the first screen's own button has scrolled away. Phones keep the bottom sticky bar (sticky-bar.tsx). It slides in
// over 220 ms; under reduced motion it simply appears.
// 28 Nov 2026: the link of the section in view carries aria-current (a fine teal line under it). Two links into one
// section (With your ticket and Christmas at the Castle) light only the first.

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

export function TopBar({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = document.querySelector("[data-hero-copy]");
    if (!hero || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const root = bar.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('a.cl-top-link[href^="#"]'));
    const bySection = new Map<Element, HTMLAnchorElement>();
    for (const a of links) {
      const section = document.getElementById(a.hash.slice(1))?.closest("section");
      if (section && !bySection.has(section)) bySection.set(section, a);
    }
    // A section is current while it crosses a line a third of the way down the window.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const a = bySection.get(e.target);
          if (!a) continue;
          if (e.isIntersecting) {
            links.forEach((l) => l.removeAttribute("aria-current"));
            a.setAttribute("aria-current", "true");
          } else if (a.getAttribute("aria-current")) {
            a.removeAttribute("aria-current");
          }
        }
      },
      { rootMargin: "-33% 0px -66% 0px" },
    );
    bySection.forEach((_, section) => io.observe(section));
    return () => io.disconnect();
  }, []);

  return (
    <header ref={bar} className="cl-top" data-show={show || undefined} aria-hidden={!show} inert={!show}>
      {children}
    </header>
  );
}
