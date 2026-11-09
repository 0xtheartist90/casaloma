"use client";

// Tap to enlarge (Sally's plan V2, 8 Nov). One native <dialog> for the whole page. Every tile is a button[data-lb] inside a
// [data-lb-group]; it carries the photo's file, its own pixel size and its room name. The photo is shown whole and never
// drawn larger than its own pixels. Arrows and swipes move through the group; Escape, the close button or a tap on the dark
// ground closes it. The page holds still while it is open. Reduced motion: no fade. Nothing is pushed, nothing written to
// the address bar.
// 9 Nov (Roy): the caption also shows what there is to see (data-lb-desc), and a group may carry one action under it
// (data-lb-action-href, -label, -id): Buy Tickets on /visit, Check Your Date and Room on /events. An in-page action closes
// the dialog first, so the page can move to the form.

import { useCallback, useEffect, useRef, useState } from "react";
import { pauseScroll, resumeScroll } from "@/lib/scroll";

type Shot = { src: string; w: number; h: number; alt: string; name: string; desc: string };
type Action = { href: string; label: string; id: string } | null;

export function Lightbox() {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const skipRefocus = useRef(false);
  const [shots, setShots] = useState<Shot[]>([]);
  const [action, setAction] = useState<Action>(null);
  const [i, setI] = useState(0);
  const touch = useRef<number | null>(null);

  const close = useCallback(() => ref.current?.close(), []);
  const move = useCallback((d: number) => setI((n) => (shots.length ? (n + d + shots.length) % shots.length : 0)), [shots.length]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const tile = (e.target as Element | null)?.closest<HTMLElement>("button[data-lb]");
      if (!tile) return;
      const group = tile.closest<HTMLElement>("[data-lb-group]");
      const tiles = Array.from((group ?? document).querySelectorAll<HTMLElement>("button[data-lb]"));
      setShots(
        tiles.map((t) => ({
          src: t.dataset.lb ?? "",
          w: Number(t.dataset.lbW),
          h: Number(t.dataset.lbH),
          alt: t.dataset.lbAlt || t.querySelector("img")?.alt || "",
          name: t.dataset.lbName ?? "",
          desc: t.dataset.lbDesc ?? "",
        })),
      );
      const a = group?.dataset;
      setAction(a?.lbActionHref ? { href: a.lbActionHref, label: a.lbActionLabel ?? "", id: a.lbActionId ?? "" } : null);
      setI(Math.max(0, tiles.indexOf(tile)));
      opener.current = tile;
      skipRefocus.current = false;
      const d = ref.current;
      if (d && !d.open) {
        d.showModal();
        pauseScroll();
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => {
      resumeScroll();
      if (!skipRefocus.current) opener.current?.focus({ preventScroll: true });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    d.addEventListener("close", onClose);
    d.addEventListener("keydown", onKey);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("keydown", onKey);
    };
  }, [move]);

  const s = shots[i];
  const inPage = !!action?.href.startsWith("#");
  return (
    <dialog
      ref={ref}
      className="cl-lb"
      aria-label={s?.name || s?.alt || "Photo"}
      data-lenis-prevent=""
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onTouchStart={(e) => (touch.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        const x0 = touch.current;
        const x1 = e.changedTouches[0]?.clientX;
        touch.current = null;
        if (x0 == null || x1 == null || Math.abs(x1 - x0) < 40) return;
        move(x1 < x0 ? 1 : -1);
      }}
    >
      {s && (
        <figure className={`cl-lb-fig${s.desc || action ? " cl-lb-fig-words" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- the prepared file itself, shown no larger than its pixels */}
          <img key={s.src} src={s.src} alt={s.alt} width={s.w} height={s.h} style={{ maxWidth: `min(100%, ${s.w}px)` }} />
          <figcaption className="cl-lb-cap">
            <span className="cl-lb-head">
              {s.name && <span className="cl-lb-name">{s.name}</span>}
              {shots.length > 1 && (
                <span className="cl-lb-count">
                  {i + 1} / {shots.length}
                </span>
              )}
            </span>
            {s.desc && <span className="cl-lb-desc">{s.desc}</span>}
            {action && (
              <a
                id={action.id}
                className={`cl-btn cl-lb-action${inPage ? "" : " js-buy-tickets"}`}
                href={action.href}
                rel={inPage ? undefined : "noopener"}
                data-cta-id={action.id}
                data-cta-location="lightbox"
                onClick={() => {
                  if (!inPage) return;
                  // Close before the page's own jump runs (page-behaviour.tsx), so the page is free to move.
                  skipRefocus.current = true;
                  resumeScroll();
                  ref.current?.close();
                }}
              >
                {action.label}
              </a>
            )}
          </figcaption>
        </figure>
      )}
      <button type="button" className="cl-lb-btn cl-lb-close" aria-label="Close" onClick={close}>
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      </button>
      {shots.length > 1 && (
        <>
          <button type="button" className="cl-lb-btn cl-lb-prev" aria-label="Previous photo" onClick={() => move(-1)}>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M12.25 4.5L6.75 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
          <button type="button" className="cl-lb-btn cl-lb-next" aria-label="Next photo" onClick={() => move(1)}>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M7.75 4.5l5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
        </>
      )}
    </dialog>
  );
}
