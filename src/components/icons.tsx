// 28 Nov 2026: Casa Loma's own line icons for the ticket cards, drawn for this page in the manner of an engraving: thin
// strokes, the castle's own motifs (battlements, a pennant, Gothic windows, the regimental shield, the spiral stair, a 1910
// car, a lantern). Drawn inline, no request. Decorative only: every icon is aria-hidden and always sits beside its words.

const PATHS = {
  // General Admission: the castle front, two towers, the gate, a pennant.
  castle: (
    <>
      <path d="M2 21h20" />
      <path d="M3.5 21V9.5h1.3V8h1.4v1.5h1.4V8H9v1.5h1.2V21" />
      <path d="M13.8 21V9.5H15V8h1.4v1.5h1.4V8h1.4v1.5h1.3V21" />
      <path d="M10.2 13h3.6" />
      <path d="M10.6 21v-3.2a1.4 1.4 0 0 1 2.8 0V21" />
      <path d="M6.9 12.5v2.2M17.1 12.5v2.2" />
      <path d="M6.9 8V3.5l2.6 1-2.6 1" />
    </>
  ),
  // Christmas at the Castle: a tree with its star.
  tree: (
    <>
      <path d="m12 2.6.6 1.2 1.3.2-.95.9.22 1.3L12 5.6l-1.17.6.22-1.3-.95-.9 1.3-.2z" />
      <path d="M12 7.6 8.2 12.4h2.1L6.6 17.4h10.8l-3.7-5h2.1z" />
      <path d="M11 17.4v3.1h2v-3.1" />
      <path d="M10.6 14.6h.01M13.6 15.4h.01M12.2 10.8h.01" />
    </>
  ),
  // Holiday Lights: a Victorian lantern, lit.
  lantern: (
    <>
      <path d="M12 2.4v2" />
      <path d="M8.6 6.6h6.8l-1.6-2.2h-3.6z" />
      <path d="M9.2 6.6h5.6l-.8 9.6h-4z" />
      <path d="M12 13.6c-1.1-.8-1.1-2.2 0-3.3 1.1 1.1 1.1 2.5 0 3.3z" />
      <path d="M9.6 16.2h4.8l.5 1.9H9.1z" />
      <path d="M12 18.1v2.5M9.5 20.6h5" />
      <path d="M4.8 9.6l1.7.5M19.2 9.6l-1.7.5M5.3 14.2l1.6-.3M18.7 14.2l-1.6-.3" />
    </>
  ),
  // The times: a pocket watch.
  watch: (
    <>
      <circle cx="12" cy="13.6" r="7" />
      <circle cx="12" cy="4" r="1.3" />
      <path d="M12 5.3v1.3" />
      <path d="M12 10v3.6l2.4 1.5" />
      <path d="M12 7.9v.6M17.7 13.6h-.6M12 19.3v-.6M6.3 13.6h.6" />
    </>
  ),
  // The historic rooms: a Gothic window with its tracery.
  window: (
    <>
      <path d="M5.5 21V11.2C5.5 7.6 8.2 4.7 12 3c3.8 1.7 6.5 4.6 6.5 8.2V21z" />
      <path d="M12 3v18M5.5 14h13" />
      <path d="M7.8 14v-1.8a2.1 2.1 0 0 1 4.2 0M12 12.2a2.1 2.1 0 0 1 4.2 0V14" />
      <path d="M4 21h16" />
    </>
  ),
  // The exhibits and the regimental museum: a shield with its chevron and a crown.
  shield: (
    <>
      <path d="M12 5.2 5.6 7.4v4.4c0 4.1 2.7 7.4 6.4 9.4 3.7-2 6.4-5.3 6.4-9.4V7.4z" />
      <path d="m8.6 11.4 3.4 2.6 3.4-2.6" />
      <path d="m8.6 14.6 3.4 2.6 3.4-2.6" />
      <path d="m9.6 3.8.9-1.2 1.5 1 1.5-1 .9 1.2" />
    </>
  ),
  // The two towers: a tower with its spiral stair.
  spiral: (
    <>
      <path d="M4.5 21h15" />
      <path d="M6.8 21V8h1.4V6h1.5v2h1.4V6h1.8v2h1.4V6h1.5v2h1.4v13" />
      <path d="M9.4 19.4c1.6-.9 5.2-.6 5.2-2.2s-5.2-.9-5.2-2.6 5.2-.9 5.2-2.6-3.4-1.1-5.2-1.6" />
    </>
  ),
  // The tunnel, the stables and the antique cars: a 1910 touring car.
  car: (
    <>
      <circle cx="6.5" cy="17" r="2.6" />
      <circle cx="17.5" cy="17" r="2.6" />
      <path d="M6.5 14.4v5.2M3.9 17h5.2M17.5 14.4v5.2M14.9 17h5.2" />
      <path d="M9.1 17h5.8" />
      <path d="M3.2 15.2V12.6l3.6-.6L8.6 7h4.6v5h4.4l3.2 1.6v1.6" />
      <path d="M13.2 7 15 4.4" />
    </>
  ),
  // The documentary and the audio guide: an early cine camera.
  camera: (
    <>
      <circle cx="7" cy="6.6" r="2.9" />
      <circle cx="14" cy="6.6" r="2.9" />
      <rect x="3.6" y="10.4" width="12.4" height="7.6" rx="1" />
      <path d="m16 12.6 4.4-2.1v7.4L16 15.8" />
      <path d="M7.4 18v2.6M12.2 18v2.6M5.8 20.6h8" />
    </>
  ),
  // Christmas, what you get: a glass bauble.
  bauble: (
    <>
      <circle cx="12" cy="14.2" r="6.3" />
      <path d="M10.4 8.3V6.6h3.2v1.7" />
      <path d="M12 6.6a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6" />
      <path d="M6.3 12.6c2.4 1.3 9 1.3 11.4 0M6.6 16.6c2.4 1.1 8.4 1.1 10.8 0" />
    </>
  ),
  // Letters to the North Pole: an envelope with its wax seal.
  letter: (
    <>
      <rect x="2.8" y="5.6" width="18.4" height="12.8" rx="1" />
      <path d="m3.2 6.2 8.8 6.6 8.8-6.6" />
      <circle cx="12" cy="13.4" r="2.2" />
      <path d="m11 15.4-.6 2.2M13 15.4l.6 2.2" />
    </>
  ),
  // Holiday Lights, what you get: a garland of lights.
  garland: (
    <>
      <path d="M2.4 6.6c3 4.2 6.3 4.2 9.6 0 3.3 4.2 6.6 4.2 9.6 0" />
      <path d="M5.6 9.4v1.4M12 7.2v1.4M18.4 9.4v1.4" />
      <path d="M5.6 10.8c-1 .9-1 2.6 0 3.4 1-.8 1-2.5 0-3.4zM12 8.6c-1 .9-1 2.6 0 3.4 1-.8 1-2.5 0-3.4zM18.4 10.8c-1 .9-1 2.6 0 3.4 1-.8 1-2.5 0-3.4z" />
      <path d="M3 20.4h18M7 17.8l-1 2.6M17 17.8l1 2.6" />
    </>
  ),
  // Carolers: a lyre.
  lyre: (
    <>
      <path d="M8.2 3.6C5.9 4.4 5 6.6 5.6 9.2c.6 2.6 2.6 4.4 2.9 8.6h7c.3-4.2 2.3-6 2.9-8.6.6-2.6-.3-4.8-2.6-5.6" />
      <path d="M7.4 7.6h9.2" />
      <path d="M10.4 7.6v10.2M12 7.6v10.2M13.6 7.6v10.2" />
      <path d="M8 20.4h8M12 17.8v2.6" />
    </>
  ),
  // Before you come: a grown-up and a child, hand in hand.
  family: (
    <>
      <circle cx="8.6" cy="5" r="2" />
      <path d="M5.8 21v-5.4H4.9v-4.1a2.6 2.6 0 0 1 2.6-2.6h2.2a2.6 2.6 0 0 1 2.6 2.6v4.1h-.9V21" />
      <circle cx="17" cy="10.4" r="1.6" />
      <path d="M15.2 21v-3.3h-.7v-2.6a1.8 1.8 0 0 1 1.8-1.8h1.4a1.8 1.8 0 0 1 1.8 1.8v2.6h-.7V21" />
      <path d="M12.3 13.6h2.2" />
    </>
  ),
  // Before you come: the garden fountain.
  fountain: (
    <>
      <path d="M3.5 17h17l-1.6 3.5H5.1z" />
      <path d="M8 11.2h8l-1.1 2.6H9.1z" />
      <path d="M12 13.8V17" />
      <path d="M12 11.2V6.4" />
      <path d="M12 6.4c-2.2 0-3.8 1.5-4.3 4.2M12 6.4c2.2 0 3.8 1.5 4.3 4.2" />
      <path d="M12 3.6v.4" />
      <path d="M6.6 14.6c-.9.6-1.4 1.4-1.6 2.4M17.4 14.6c.9.6 1.4 1.4 1.6 2.4" />
    </>
  ),
  // More to do: the Liberty Cafe's cup, the escape games' key, the guide's pennant for tours and groups.
  cup: (
    <>
      <path d="M3.5 19h15" />
      <path d="M5 9.5h11V13a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z" />
      <path d="M16 10.6h1.4a2 2 0 0 1 0 4H16" />
      <path d="M8.6 3.6c-.8 1 .8 2 0 3.4M12 3.6c-.8 1 .8 2 0 3.4" />
    </>
  ),
  key: (
    <>
      <circle cx="6.6" cy="12" r="3.4" />
      <circle cx="6.6" cy="12" r="1.2" />
      <path d="M10 12h11" />
      <path d="M18.2 12v3.2M15.6 12v2.4M20.6 12v1.8" />
    </>
  ),
  pennant: (
    <>
      <path d="M6 21V3.4" />
      <path d="M6 4.6h11.5l-2.6 3.5 2.6 3.5H6" />
      <path d="M4 21h4" />
    </>
  ),
  // Getting here: the address, the TTC, parking; the accessible door.
  pin: (
    <>
      <path d="M12 21.2s-6.6-6.1-6.6-11a6.6 6.6 0 0 1 13.2 0c0 4.9-6.6 11-6.6 11z" />
      <circle cx="12" cy="10.2" r="2.4" />
    </>
  ),
  tram: (
    <>
      <path d="M6 7h12v10.5H6z" />
      <path d="M6 11h12M10.5 7v4M13.5 7v4" />
      <path d="M12 7V4.6l3-1.8" />
      <path d="M8.6 14.4h.01M15.4 14.4h.01" />
      <path d="M8.4 17.5 7 20.4M15.6 17.5l1.4 2.9M4 20.6h16" />
    </>
  ),
  parking: (
    <>
      <path d="M5 3.6h14v16.8H5z" />
      <path d="M10 16.6V7.6h3.1a2.6 2.6 0 0 1 0 5.2H10" />
    </>
  ),
  door: (
    <>
      <path d="M6.5 21V10.4a5.5 5.5 0 0 1 11 0V21" />
      <path d="M12 4.9V21" />
      <path d="M10.4 13.6h.01M13.6 13.6h.01" />
      <path d="M3.5 21h17" />
    </>
  ),
  x: <path d="M17 7 7 17M7 7l10 10" />,
  info: (
    <>
      <path d="m12 3 9 9-9 9-9-9z" />
      <path d="M12 15.4v-4.2M12 8.6h.01" />
    </>
  ),
  arrow: <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  pause: <path d="M9 5.5v13M15 5.5v13" />,
  play: <path d="M8 5.2v13.6L19 12z" />,
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg className={`cl-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  );
}

/** The ticket card's badge: a Gothic arch window, double ruled, the ticket's icon inside. */
export function ArchBadge({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <span className={`cl-arch ${className}`}>
      <svg className="cl-arch-frame" viewBox="0 0 56 68" fill="none" aria-hidden="true" focusable="false">
        <path className="cl-arch-fill" d="M2 66V28C2 15 13 5.5 28 1.5 43 5.5 54 15 54 28v38z" />
        <path className="cl-arch-line" d="M6 62.5V28.8C6 18.6 14.6 10.4 28 6.2c13.4 4.2 22 12.4 22 22.6v33.7z" />
      </svg>
      <Icon name={name} />
    </span>
  );
}
