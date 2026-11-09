"use client";

// The top bar on desktop (Sally's plan V0, 8 Nov): logo, the page's sections, hours and Buy Tickets, through the whole page
// once the first screen's own button has scrolled away. Phones keep the bottom sticky bar (sticky-bar.tsx). It slides in
// over 220 ms; under reduced motion it simply appears.

import type { ReactNode } from "react";
import { useEffect, useState } from "react";

export function TopBar({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector("[data-hero-copy]");
    if (!hero || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    <header className="cl-top" data-show={show || undefined} aria-hidden={!show} inert={!show}>
      {children}
    </header>
  );
}
