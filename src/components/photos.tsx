// Real photos on the two pages (8 Nov). A Tile is a button that enlarges its photo (lightbox.tsx); a Frame is a plain photo
// box. Both draw the photo with object-fit cover inside their own box, and the box is never set wider than the file's own
// pixels (max-width), so nothing is stretched or upscaled.
// 9 Nov: a Tile also carries its description (shown when enlarged), and a gallery can hold more photos than it shows: the
// extra ones are tiles with no picture drawn (`stash`), still in the group, so the arrows reach them; the last shown tile
// says how many more there are (`more`).

import Image from "next/image";
import type { CSSProperties } from "react";
import type { Pic } from "@/content/venue";

export function Tile({ p, sizes, className = "", stash, more }: { p: Pic; sizes: string; className?: string; stash?: boolean; more?: number }) {
  const label = more ? `${p.name ? `${p.name}, ` : ""}enlarge, ${more} more photos` : p.name ? `${p.name}, enlarge` : "Enlarge photo";
  return (
    <button
      type="button"
      className={`cl-tile ${className}${stash ? " cl-tile-stash" : ""}`}
      data-lb={p.src}
      data-lb-w={p.width}
      data-lb-h={p.height}
      data-lb-name={p.name ?? ""}
      data-lb-alt={p.alt}
      data-lb-desc={p.desc ?? ""}
      aria-label={label}
      tabIndex={stash ? -1 : undefined}
      aria-hidden={stash || undefined}
    >
      {!stash && <Image src={p.src} alt={p.alt} fill sizes={sizes} quality={75} />}
      {!stash && p.name && !more && <span className="cl-tile-name">{p.name}</span>}
      {!stash && !!more && (
        <span className="cl-tile-more" aria-hidden="true">
          +{more}
        </span>
      )}
    </button>
  );
}

// 8 Nov (Roy's 9 Nov list): `zoom` makes a Frame's photo enlarge too. The box keeps its size and ratio; a Tile fills it,
// and the box is its own lightbox group (one photo), with an optional action under the enlarged photo.
type Zoom = true | { href: string; label: string; id: string };

export function Frame({ p, sizes, className = "", ratio, eager, zoom }: { p: Pic; sizes: string; className?: string; ratio?: string; eager?: boolean; zoom?: Zoom }) {
  const style = { "--max": `${p.width}px`, ...(ratio ? { aspectRatio: ratio } : {}) } as CSSProperties;
  if (zoom) {
    const a = zoom === true ? null : zoom;
    return (
      <div
        className={`cl-frame cl-frame-zoom ${className}`}
        style={style}
        data-lb-group=""
        data-lb-action-href={a?.href}
        data-lb-action-label={a?.label}
        data-lb-action-id={a?.id}
      >
        <Tile p={p} sizes={sizes} className="cl-frame-tile" />
      </div>
    );
  }
  return (
    <div className={`cl-frame ${className}`} style={style}>
      <Image src={p.src} alt={p.alt} fill sizes={sizes} quality={75} loading={eager ? "eager" : "lazy"} />
    </div>
  );
}
