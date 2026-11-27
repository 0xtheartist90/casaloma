"use client";

// 28 Nov 2026: casaloma.ca's aerial film behind the first screen. The photo stays the first paint (and the page's largest
// image); the film is asked for only once the page has loaded, only on desktop, never under reduced motion or Save-Data,
// and fades in over the photo once it actually plays. It is 13 MB, so phones keep the photo for now. No pause button
// (the user's call): it rests by itself while the first screen is out of view, and reduced motion never gets it.

import { useEffect, useRef, useState } from "react";

export function HeroVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(min-width: 1024px)").matches) return;

    let started = false;
    let inView = true;
    const onPlaying = () => setOn(true);
    v.addEventListener("playing", onPlaying);
    const start = () => {
      started = true;
      v.muted = true;
      v.src = src;
      if (inView) v.play().catch(() => {});
    };
    // Rest while the first screen is scrolled away; carry on when it comes back.
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (!started) return;
      if (inView) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      io.disconnect();
      window.removeEventListener("load", start);
      v.removeEventListener("playing", onPlaying);
    };
  }, [src]);

  return <video ref={ref} className="cl-vhero-video" data-on={on || undefined} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}
