"use client";

// The rooms and sights in six tabs (Sally's plan V5, 8 Nov). The ARIA tabs pattern: arrow keys, Home and End move between
// tabs; each panel shows its ruled lines and two real photos, which enlarge. Hidden panels load no photos. On a phone the
// tab row scrolls sideways inside itself; the page never does.

import type { KeyboardEvent } from "react";
import { useRef, useState } from "react";
import type { RoomTab } from "@/content/venue";
import { Tile } from "./photos";

export function RoomTabs({ tabs }: { tabs: RoomTab[] }) {
  const [active, setActive] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (n: number) => {
    const k = (n + tabs.length) % tabs.length;
    setActive(k);
    btns.current[k]?.focus();
    btns.current[k]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(active + 1);
    else if (e.key === "ArrowLeft") go(active - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(tabs.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div className="cl-tabs">
      <div className="cl-tablist" role="tablist" aria-label="Rooms and sights" onKeyDown={onKey}>
        {tabs.map((t, k) => (
          <button
            key={t.id}
            ref={(el) => {
              btns.current[k] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={k === active}
            aria-controls={`panel-${t.id}`}
            tabIndex={k === active ? 0 : -1}
            className="cl-tab"
            onClick={() => setActive(k)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, k) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={k !== active} className="cl-tabpanel" data-lb-group="">
          <div className="cl-tabpanel-words">
            <h3 className="cl-h3">{t.label}</h3>
            {t.lines.map((l) => (
              <p key={l} className="cl-p">
                {l}
              </p>
            ))}
          </div>
          <div className="cl-tabpanel-photos">
            {t.photos.map((p, n) => (
              <Tile key={p.src} p={p} className={n === 0 ? "cl-tab-photo cl-tab-photo-a" : "cl-tab-photo cl-tab-photo-b"} sizes="(min-width: 1024px) 420px, 50vw" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
