"use client";

// 28 Nov 2026: What to see's marquee. The pause button (moving content must be stoppable), and the copy set's taps: a tile
// in the aria-hidden copy only names its photo (data-lb-proxy), so a tap on it clicks the real tile, and the lightbox opens
// on the real group, with its words and Buy Tickets, never counting a photo twice.

import { useEffect, useState } from "react";
import { Icon } from "./icons";

export function MarqueeControl({ target }: { target: string }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    if (paused) el.setAttribute("data-paused", "");
    else el.removeAttribute("data-paused");
  }, [paused, target]);

  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    const onClick = (e: MouseEvent) => {
      const proxy = (e.target as Element | null)?.closest<HTMLElement>("[data-lb-proxy]");
      const src = proxy?.dataset.lbProxy;
      if (!src) return;
      e.preventDefault();
      el.querySelector<HTMLElement>(`.cl-marquee-set:not(.cl-marquee-copy) button[data-lb="${CSS.escape(src)}"]`)?.click();
    };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  }, [target]);

  return (
    <button type="button" className="cl-marquee-toggle" aria-controls={target} aria-pressed={paused} aria-label={paused ? "Play" : "Pause"} onClick={() => setPaused((p) => !p)}>
      <Icon name={paused ? "play" : "pause"} />
    </button>
  );
}
