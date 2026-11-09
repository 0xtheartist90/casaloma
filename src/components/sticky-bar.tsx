"use client";

// The sticky action on phones and tablets: one full width button, 56 px. It appears once the first screen's action has
// scrolled away and hides while the form's panel is on screen, so it never covers it. It slides in over 220 ms; under
// reduced motion it simply appears.

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

export function StickyBar({ label, children }: { label: string; children: ReactNode }) {
  const [show, setShow] = useState(false);
  const seen = useRef({ hero: true, form: false });

  useEffect(() => {
    const hero = document.querySelector("[data-hero-copy]");
    const form = document.getElementById("enquire");
    if (!hero || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) seen.current.hero = e.isIntersecting;
        if (e.target === form) seen.current.form = e.isIntersecting;
      }
      setShow(!seen.current.hero && !seen.current.form);
    });
    io.observe(hero);
    if (form) io.observe(form);
    return () => io.disconnect();
  }, []);

  return (
    <nav className="cl-bar" aria-label={label} data-show={show || undefined} aria-hidden={!show} inert={!show}>
      {children}
    </nav>
  );
}
