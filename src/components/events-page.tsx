// /events: corporate and private events. Events 1 (design.md): the Library at full size with both rooms' numbers on it,
// form 546 on plaster. On desktop the form sits in the first-screen panel, on a phone directly
// under the first screen, with a sticky action after. No phone until Roy and Chloe pick one. No weddings, no birthdays.
// 9 Nov (Roy): each space says what it is best for, under its name, and has its own gallery: three photos show, the rest
// open from the third ("+N"); the arrows stay inside that space. The event photos enlarge too, as their own group. Each
// enlarged photo carries Check Your Date and Room, which closes it and moves to the form.

import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { getImageProps } from "next/image";
import { preload } from "react-dom";
import { eventsRow, venue } from "@/content/venue";
import { EnquiryForm } from "./enquiry-form";
import { CallLink, SiteFooter } from "./parts";
import { Lightbox } from "./lightbox";
import { Frame, Tile } from "./photos";
import { PageBehaviour } from "./page-behaviour";
import { Reveal } from "./reveal";
import { SmoothScroll } from "./smooth-scroll";
import { StickyBar } from "./sticky-bar";

export function eventsMetadata(): Metadata {
  const e = venue.events;
  const canonical = `${venue.siteUrl}/events`;
  return {
    title: e.title,
    description: e.description,
    robots: { index: false, follow: true },
    alternates: { canonical },
    openGraph: { title: e.title, description: e.description, url: canonical, images: [{ url: venue.share, width: 1200, height: 630, alt: e.photo.alt }] },
  };
}

function Hero({ row }: { row: string }) {
  const r = eventsRow(row);
  const { photo, photoPhone, numbers, support, action } = venue.events;
  const common = { alt: photo.alt, fill: true, fetchPriority: "high" as const, loading: "eager" as const };
  const {
    props: { srcSet: wideSet, src: wideSrc },
  } = getImageProps({ ...common, src: photo.src, quality: 75, sizes: "66vw" });
  const {
    props: { srcSet: phoneSet, src, ...img },
  } = getImageProps({ ...common, src: photoPhone.src, quality: 75, sizes: "100vw" });

  preload(src, { as: "image", imageSrcSet: phoneSet, imageSizes: "100vw", media: "(max-width: 1023px)", fetchPriority: "high" });
  preload(wideSrc, { as: "image", imageSrcSet: wideSet, imageSizes: "66vw", media: "(min-width: 1024px)", fetchPriority: "high" });

  return (
    <div id="first" className="cl-ehero" style={r.h1Scale ? ({ "--h1-scale": r.h1Scale } as CSSProperties) : undefined}>
      <picture className="cl-ehero-photo">
        <source media="(min-width: 1024px)" sizes="66vw" srcSet={wideSet} />
        <source srcSet={phoneSet} />
        <img {...img} src={src} alt={photo.alt} />
      </picture>
      <div className="cl-ehero-wash" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element -- a small prepared wordmark */}
      <img className="cl-logo cl-ehero-logo" src={venue.brand.logoWhite} alt={venue.name} width={venue.brand.logoWidth} height={venue.brand.logoHeight} />
      <div className="cl-ehero-copy">
        <h1 className="cl-ehero-h1">{r.h1}</h1>
        <div className="cl-nums">
          {numbers.map((n) => (
            <p key={n.room} className="cl-num">
              <span className="cl-num-room">{n.room}</span> <span className="cl-num-row"><b>{n.seated}</b> seated,</span> <span className="cl-num-row"><b>{n.cocktail}</b> cocktail</span>
            </p>
          ))}
        </div>
        <p className="cl-ehero-support">{support}</p>
        <p className="cl-ehero-action" data-hero-copy>
          <a className="cl-btn cl-btn-jump" href="#enquire" data-cta-id="check-date-hero" data-cta-location="hero">
            {action}
          </a>
        </p>
      </div>
    </div>
  );
}

// The spaces, 8 Nov (Sally's E2 to E5): one band per space, its ruled row (CE-22 to CE-26) with its big number and real
// photos that enlarge. The East Terrace and the entire facility share the last band. CE-20, CE-21, CE-28 above, CE-27 under.
function Spaces() {
  const s = venue.events.spaces;
  const c = s.columns;
  const bands = venue.events.bands;
  const rows = [s.list[0], s.list[1], s.list[2], s.list[3]];
  return (
    <section className="cl-section" aria-labelledby="spaces">
      <div className="cl-wrap">
        <div className="cl-spaces-head">
          <h2 id="spaces" className="cl-h2">
            {s.heading}
          </h2>
          <p className="cl-p">{s.intro}</p>
          <p className="cl-p">{s.together}</p>
        </div>
        {bands.map((b, k) => {
          const r = rows[k];
          const extra = b.id === "terrace" ? s.list[4] : null;
          const specs = [
            [c.size, r.size],
            [c.seated, r.seated],
            [c.cocktail, r.cocktail],
            [c.theatre, r.theatre],
          ].filter(([, v]) => v);
          const shown = Math.min(b.photos.length, 3);
          return (
            <article key={b.id} className={`cl-band${k % 2 ? " cl-band-flip" : ""}${shown === 1 ? " cl-band-one" : ""}${shown === 2 ? " cl-band-two" : ""}`} aria-labelledby={`space-${b.id}`}>
              <div className="cl-band-words">
                <p className="cl-big" aria-hidden="true">
                  {b.big}
                  <span className="cl-big-label">{b.bigLabel}</span>
                </p>
                <h3 id={`space-${b.id}`} className="cl-h3 cl-band-name">
                  {r.name}
                  {b.season && <span className="cl-band-season">{b.season}</span>}
                </h3>
                {b.bestFor && (
                  <p className="cl-bestfor">
                    <span className="cl-bestfor-label">{venue.events.bestForLabel}</span> {b.bestFor}
                  </p>
                )}
                {r.what && <p className="cl-p">{r.what}</p>}
                <dl className="cl-specs">
                  {specs.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                {extra && (
                  <>
                    <h3 className="cl-h3 cl-band-name">{extra.name}</h3>
                    <dl className="cl-specs">
                      <div>
                        <dt>{c.cocktail}</dt>
                        <dd>{extra.cocktail}</dd>
                      </div>
                    </dl>
                  </>
                )}
              </div>
              <div className="cl-band-photos" data-lb-group="" data-lb-action-href="#enquire" data-lb-action-label={venue.events.action} data-lb-action-id={`check-date-lightbox-${b.id}`}>
                {b.photos.map((p, n) => (
                  <Tile
                    key={p.src}
                    p={p}
                    className={n < 3 ? `cl-band-photo cl-band-photo-${n + 1}` : ""}
                    sizes={n === 0 ? "(min-width: 1024px) 700px, 100vw" : "(min-width: 1024px) 340px, 50vw"}
                    stash={n >= 3}
                    more={n === 2 && b.photos.length > 3 ? b.photos.length - 3 : undefined}
                  />
                ))}
              </div>
            </article>
          );
        })}
        <p className="cl-note">{s.note}</p>
      </div>
    </section>
  );
}

function TheEvent() {
  const t = venue.events.theEvent;
  return (
    <section className="cl-section cl-section-rule" aria-labelledby="the-event">
      <div className="cl-wrap">
        <h2 id="the-event" className="cl-h2">
          {t.heading}
        </h2>
        <div className="cl-cards" data-lb-group="" data-lb-action-href="#enquire" data-lb-action-label={venue.events.action} data-lb-action-id="check-date-lightbox-event">
          {t.lines.slice(0, 3).map((l, n) => (
            <article key={l} className="cl-card">
              <Tile p={t.photos[n]} className="cl-card-photo cl-card-tile" sizes="(min-width: 1024px) 420px, 100vw" />
              <p className="cl-p">{l}</p>
            </article>
          ))}
        </div>
        <ul className="cl-lines cl-event-more">
          <li>{t.lines[3]}</li>
          {/* CE-36: off until Sage files the row and flips SITE4 (Ines). */}
          {t.groupLine.ship && <li>{t.groupLine.text}</li>}
        </ul>
        <p className="cl-under cl-under-left">
          <a className="cl-btn cl-btn-line" href={t.packageLink.href} rel="noopener" data-cta-id="corporate-package" data-cta-location="event">
            {t.packageLink.label}
          </a>
        </p>
      </div>
    </section>
  );
}

export function EventsPage({ row }: { row: string }) {
  const e = venue.events;
  return (
    <>
      <link rel="canonical" href={`${venue.siteUrl}/events`} />
      <a className="cl-skip" href="#enquire" data-cta-id="skip-enquire" data-cta-location="top">
        {e.action}
      </a>
      <main>
        <section className="cl-efirst">
          <Hero row={row} />
          <div className="cl-ecol">
            <EnquiryForm pageVersion={row === "default" ? "events" : row} />
            {/* Desktop only: the dome fills the panel's foot on tall windows, so the form never stands over bare plaster. */}
            <Frame p={venue.events.panelPhoto} className="cl-ecol-photo" sizes="38vw" />
          </div>
        </section>
        <Spaces />
        <TheEvent />
        <section className="cl-vclose">
          <Frame p={e.closingPhoto} className="cl-vclose-photo" sizes="100vw" />
          <div className="cl-vclose-card">
            <p className="cl-vclose-line">{e.support}</p>
            <a className="cl-btn" href="#enquire" data-cta-id="check-date-closing" data-cta-location="closing">
              {e.action}
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
      {/* 8 Nov (Roy): the phone bar is Call plus the page's action, which slides back up to the form (Lenis). */}
      <StickyBar label={e.action}>
        <div className="cl-bar-in">
          <CallLink tel={venue.stickyCall.events.tel} cta={venue.stickyCall.events.cta} />
          <a className="cl-bar-action" href="#enquire" data-cta-id="check-date-sticky" data-cta-location="sticky">
            {e.action}
          </a>
        </div>
      </StickyBar>
      <Lightbox />
      <PageBehaviour />
      <Reveal />
      <SmoothScroll />
    </>
  );
}
