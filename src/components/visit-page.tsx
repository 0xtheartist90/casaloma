// /visit: attractions, museum, tickets. Rebuilt 8 Nov from Sally's section plan (NEW-PAGES-DESIGN-AUDIT-2026-11-07.md, V0 to
// V13): a top bar with Buy Tickets through the page; the first screen on the photo's own sky, words on plaster beside it
// (option A); the mosaic of rooms; Christmas at the Castle and Holiday Lights until January 2, 2027; the 1914 story with the
// rooms in tabs; the film; what to expect beside a sticky photo; getting here and accessibility; the cafe and more to do; a
// closing photo with Buy Tickets. Real photos only. No form, no price, no gardens promise, no weddings.
// 9 Nov (Roy's feedback, Chloe's CRO brief section 2, Sage's research): the visitor's order. First screen; which ticket and
// what each one gets you, directly under it, with the holiday cards in season on Roy's December link; What to see in walking
// order, every stop with a short paragraph and its photos, which enlarge with the same words and a Buy Tickets button; before
// you come; getting here and accessibility; more to do; closing. The mosaic and the room tabs, which repeated each other, are
// merged into What to see.

import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import { preload } from "react-dom";
import { showHoliday, venue, visitRow } from "@/content/venue";
import type { Line, Pic, TicketCard } from "@/content/venue-types";
import { HeroVideo } from "./hero-video";
import { ArchBadge, Icon, type IconName } from "./icons";
import { Lightbox } from "./lightbox";
import { MarqueeControl } from "./marquee";
import { BuyTickets, CallLink, RuledLine, SiteFooter, ticketHref } from "./parts";
import { Frame, Tile } from "./photos";
import { PageBehaviour } from "./page-behaviour";
import { Reveal } from "./reveal";
import { SmoothScroll } from "./smooth-scroll";
import { StickyBar } from "./sticky-bar";
import { TopBar } from "./top-bar";

export function visitMetadata(): Metadata {
  const v = venue.visit;
  const canonical = `${venue.siteUrl}/visit`;
  return {
    title: v.title,
    description: v.description,
    robots: { index: false, follow: true },
    alternates: { canonical },
    openGraph: { title: v.title, description: v.description, url: canonical, images: [{ url: venue.share, width: 1200, height: 630, alt: v.photo.alt }] },
  };
}

// The holiday section comes off after January 2, 2027 (CV-40): left out of any build after that date (showHoliday), and
// removed in the browser by this line if a page built earlier is still served.
const HOLIDAY_END = `${venue.visit.holiday.until}T23:59:59-05:00`;
const holidayOff = `(function(){if(Date.now()>Date.parse(${JSON.stringify(HOLIDAY_END)})){document.querySelectorAll("[data-holiday]").forEach(function(n){n.remove()})}})()`;

function Hero({ row, holiday }: { row: string; holiday: boolean }) {
  const r = visitRow(row);
  const { photo, photoPhone } = venue.visit;
  const common = { alt: photo.alt, fill: true, fetchPriority: "high" as const, loading: "eager" as const };
  const {
    props: { srcSet: wideSet, src: wideSrc },
  } = getImageProps({ ...common, src: photo.src, quality: 75, sizes: "100vw" });
  const {
    props: { srcSet: phoneSet, src, ...img },
  } = getImageProps({ ...common, src: photoPhone.src, quality: 75, sizes: "100vw" });

  preload(src, { as: "image", imageSrcSet: phoneSet, imageSizes: "100vw", media: "(max-width: 1023px)", fetchPriority: "high" });
  preload(wideSrc, { as: "image", imageSrcSet: wideSet, imageSizes: "100vw", media: "(min-width: 1024px)", fetchPriority: "high" });

  // 28 Nov 2026 redesign: the castle full screen, a dark wash for the words, the white wordmark on the photo, the words and
  // both doors low on the left. Same words, same ids, same tracking as before.
  return (
    <section id="first" className="cl-vhero" style={r.h1Scale ? ({ "--h1-scale": r.h1Scale } as CSSProperties) : undefined}>
      <picture className="cl-vhero-photo">
        <source media="(min-width: 1024px)" sizes="100vw" srcSet={wideSet} />
        <source srcSet={phoneSet} sizes="100vw" />
        <img {...img} src={src} alt={photo.alt} />
      </picture>
      {venue.visit.heroVideo && <HeroVideo src={venue.visit.heroVideo} />}
      <div className="cl-vhero-wash" aria-hidden="true" />
      <div className="cl-vhero-head">
        {/* eslint-disable-next-line @next/next/no-img-element -- a small prepared wordmark */}
        <img className="cl-logo cl-vhero-logo" src={venue.brand.logoWhite} alt={venue.name} width={venue.brand.logoWidth} height={venue.brand.logoHeight} />
        <p className="cl-vhero-hours">{venue.visit.hours}</p>
      </div>
      <div className="cl-vhero-stack">
        <p className="cl-vhero-proof">{r.proof}</p>
        <h1 className="cl-vhero-h1">{r.h1}</h1>
        <div className="cl-vhero-actions" data-hero-copy>
          <BuyTickets where="hero" className="cl-btn" />
          {holiday && (
            <a className="cl-btn cl-btn-glass" href="#ticket-holiday" data-holiday="" data-cta-id="jump-holiday-hero" data-cta-location="hero">
              {venue.visit.tickets.holidayJump}
            </a>
          )}
        </div>
      </div>
      <a className="cl-vhero-cue" href="#ticket-cards" aria-label={venue.visit.tickets.heading}>
        <span aria-hidden="true" />
      </a>
    </section>
  );
}

function Top({ holiday }: { holiday: boolean }) {
  const v = venue.visit;
  return (
    <TopBar>
      <div className="cl-top-in">
        <a href="#first" className="cl-top-logo" aria-label={venue.name}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a small prepared wordmark */}
          <img className="cl-logo" src={venue.brand.logoBlack} alt="" width={venue.brand.logoWidth} height={venue.brand.logoHeight} />
        </a>
        <nav className="cl-top-nav" aria-label={venue.name}>
          {v.nav.map((n) => (
            <a key={n.href} href={n.href} className="cl-top-link">
              {n.label}
            </a>
          ))}
          {holiday && (
            <a href="#ticket-holiday" className="cl-top-link" data-holiday="">
              {v.holiday.heading}
            </a>
          )}
        </nav>
        <p className="cl-top-hours">
          <Icon name="watch" />
          {v.hours}
        </p>
        <BuyTickets where="top" className="cl-btn cl-btn-top" />
      </div>
    </TopBar>
  );
}

// 28 Nov 2026: an icon per ticket, and one per line of what it gets you, in the order of the venue file's lines.
const CARD_ICON: Record<TicketCard["id"], IconName> = { ga: "castle", holiday: "tree", lights: "lantern" };
const GET_ICONS: Record<TicketCard["id"], IconName[]> = {
  ga: ["window", "shield", "spiral", "car", "camera"],
  holiday: ["bauble", "letter"],
  lights: ["garland", "lyre"],
};

// 9 Nov: which ticket, and what each gets you, directly under the first screen. One card per ticket, each with its own link.
// The holiday cards are left out of any build after January 2, 2027, and removed in the browser after it (holidayOff).
function Tickets({ holiday }: { holiday: boolean }) {
  const t = venue.visit.tickets;
  const cards = t.cards.filter((c) => holiday || !c.holiday);
  return (
    <section id="tickets" className="cl-section cl-tickets" aria-labelledby="tickets-h">
      <div className="cl-wrap">
        <h2 id="tickets-h" className="cl-h2">
          {t.heading}
        </h2>
        {/* Phones: the three tickets named at once, each a jump to its card (Chloe: name the tickets in the first two screens). */}
        {cards.length > 1 && (
          <nav className="cl-tpick" aria-label={t.heading}>
            {cards.map((c) => (
              <a key={c.id} className="cl-tpick-a" href={`#ticket-${c.id}`} data-cta-id={`jump-ticket-${c.id}`} data-cta-location="tickets" data-holiday={c.holiday ? "" : undefined}>
                <Icon name={CARD_ICON[c.id]} />
                {c.title}
              </a>
            ))}
          </nav>
        )}
        {/* 28 Nov 2026: four rows per card (head, what you get, not included, foot), lined up across the cards by subgrid. */}
        <div id="ticket-cards" className={`cl-tcards cl-tcards-${cards.length}`} data-land="section">
          {cards.map((c) => (
            <article key={c.id} id={`ticket-${c.id}`} className={`cl-tcard cl-tcard-${c.id}${c.dark ? " cl-tcard-night" : ""}`} data-land="section" aria-labelledby={`ticket-${c.id}-h`} data-holiday={c.holiday ? "" : undefined} tabIndex={-1}>
              <header className="cl-tcard-head">
                {c.photo && (
                  <div className="cl-tcard-window">
                    {/* Eager: the cards are the second screen, so their windows are drawn before the visitor gets there. */}
                    <Image src={c.photo.src} alt={c.photo.alt} fill sizes="(min-width: 1024px) 34vw, 100vw" quality={80} loading="eager" />
                  </div>
                )}
                <ArchBadge name={CARD_ICON[c.id]} className="cl-tcard-badge" />
                <h3 id={`ticket-${c.id}-h`} className="cl-tcard-h">
                  {c.title}
                </h3>
                <p className="cl-tcard-when">
                  <Icon name="watch" />
                  <span>{c.when}</span>
                </p>
              </header>
              <div className="cl-tcard-gets">
                <p className="cl-tcard-label">{t.getsLabel}</p>
                <ul className="cl-tcard-list cl-tcard-yes">
                  {c.gets.map((l, k) => (
                    <li key={k}>
                      <span className="cl-tcard-ico">
                        <Icon name={GET_ICONS[c.id][k] ?? "window"} />
                      </span>
                      <span>
                        <RuledLine line={l} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* 28 Nov 2026: closed until asked, so the three cards fit one screen; the lines stay in the page. */}
              <details className="cl-tcard-not">
                <summary className="cl-tcard-label cl-tcard-not-sum">{t.notLabel}</summary>
                <ul className="cl-tcard-list cl-tcard-no">
                  {c.not.map((l, k) => (
                    <li key={k}>
                      <Icon name="x" />
                      <span>
                        <RuledLine line={l} />
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
              <footer className="cl-tcard-foot">
                {c.note && (
                  <p className="cl-tcard-note">
                    <Icon name="info" />
                    <span>{c.note}</span>
                  </p>
                )}
                <BuyTickets where={c.where} className={`cl-btn cl-tcard-btn${c.dark ? " cl-btn-night" : ""}`} />
              </footer>
            </article>
          ))}
        </div>
      </div>
      {holiday && <script dangerouslySetInnerHTML={{ __html: holidayOff }} />}
    </section>
  );
}

// 9 Nov: What to see, in walking order. Each stop shows one photo, its floor, its name and its paragraph; the photo enlarges
// with the same words and a Buy Tickets button, and the arrows walk on through the whole visit in order (one group).
// 28 Nov 2026 redesign, second pass: What to see as a marquee. The stops in walking order (then the two unnamed rooms)
// (only the named stops: the two rooms no source names are left out, 28 Nov 2026) drift past as one endless row of tall photos, each with its name and floor on it; keyboard focus or the pause button stops the row
// (hover only lifts the stop's paragraph onto its photo); a tap opens the photo with the same words and Buy Tickets. The row is drawn
// twice for the loop: the first set is the real one (the lightbox group, the tab order, the screen reader), the copy is
// aria-hidden, out of the tab order, and hands its taps to the real tile (marquee.tsx). A pause button stops it; under
// reduced motion it stands still and scrolls sideways by hand.
type TourSlide = { key: string; id?: string; floor?: string; name?: string; text?: string; photos: Pic[] };

function Slide({ s, copy }: { s: TourSlide; copy?: boolean }) {
  const first = s.photos[0];
  const plain = !s.name;
  return (
    <li id={copy ? undefined : s.id} className={`cl-slide${s.photos.length ? "" : " cl-slide-text"}${plain ? " cl-slide-plain" : ""}`}>
      <div className="cl-slide-photo">
        {!s.photos.length && <Icon name="shield" className="cl-slide-emblem" />}
        {copy
          ? first && (
              <button type="button" className="cl-tile cl-slide-tile" tabIndex={-1} data-lb-proxy={first.src}>
                <Image src={first.src} alt="" fill sizes="(min-width: 1024px) 340px, 70vw" quality={75} />
                {s.photos.length > 1 && <span className="cl-tile-more">+{s.photos.length - 1}</span>}
              </button>
            )
          : s.photos.map((p, n) => (
              <Tile key={p.src + n} p={p} className="cl-slide-tile" sizes="(min-width: 1024px) 340px, 70vw" stash={n > 0} more={n === 0 && s.photos.length > 1 ? s.photos.length - 1 : undefined} />
            ))}
        {!plain && (
          <div className="cl-slide-cap">
            {copy ? <p className="cl-stop-name">{s.name}</p> : <h3 className="cl-stop-name">{s.name}</h3>}
            <p className="cl-stop-floor">{s.floor}</p>
            <div className="cl-slide-more">
              <p className="cl-slide-more-p">{s.text}</p>
            </div>
          </div>
        )}
      </div>
    </li>
  );
}

function Tour() {
  const t = venue.visit.tour;
  const slides: TourSlide[] = [
    ...t.stops.map((st) => ({ key: st.id, id: `see-${st.id}`, floor: st.floor, name: st.name, text: st.text, photos: st.photos })),
  ];
  return (
    <section id="inside" className="cl-section cl-tour" aria-labelledby="inside-h">
      <div className="cl-wrap cl-tour-head">
        <div className="cl-tour-intro">
          <h2 id="inside-h" className="cl-h2">
            {t.heading}
          </h2>
          {t.intro.map((l) => (
            <p key={l} className="cl-p">
              {l}
            </p>
          ))}
        </div>
        {/* 28 Nov 2026: the man the intro names, hung like a painting in the castle, his name under the frame. */}
        {t.portrait && (
          <figure className="cl-portrait">
            <span className="cl-portrait-frame">
              <Image src={t.portrait.src} alt={t.portrait.alt} width={t.portrait.width} height={t.portrait.height} sizes="(min-width: 1024px) 200px, 130px" quality={80} />
            </span>
            <figcaption className="cl-portrait-name">{t.portrait.name}</figcaption>
          </figure>
        )}
        <MarqueeControl target="tour-marquee" />
      </div>
      <div id="tour-marquee" className="cl-marquee" style={{ "--n": slides.length } as CSSProperties}>
        <div className="cl-marquee-track">
          <ol className="cl-marquee-set" aria-labelledby="inside-h" data-lb-group="" data-lb-action-href={ticketHref("hero")} data-lb-action-label={venue.visit.buy} data-lb-action-id="buy-tickets-lightbox">
            {slides.map((s) => (
              <Slide key={s.key} s={s} />
            ))}
          </ol>
          <ol className="cl-marquee-set cl-marquee-copy" aria-hidden="true">
            {slides.map((s) => (
              <Slide key={s.key} s={s} copy />
            ))}
          </ol>
        </div>
      </div>
      <div className="cl-wrap cl-under">
        <BuyTickets where="expect" className="cl-btn cl-btn-line" />
      </div>
    </section>
  );
}

function Film() {
  const f = venue.visit.film;
  if (!f.ship) return null;
  return (
    <section className="cl-film" aria-label={f.label}>
      <div className="cl-film-in" style={{ maxWidth: f.width }}>
        {/* Muted, nothing but the poster loads until the tap; no autoplay anywhere, so reduced motion keeps the poster. */}
        <video className="cl-film-video" controls muted playsInline preload="none" poster={f.poster} width={f.width} height={f.height}>
          <source src={f.src} type="video/mp4" />
        </video>
      </div>
    </section>
  );
}

// 8 Nov (Roy's 9 Nov list): every photo on /visit enlarges. Before you come and Getting here carry Buy Tickets under the
// enlarged photo, like What to see; the three More cards carry none (escape games and tours are not this ticket).
const lightboxBuy = { href: ticketHref("hero"), label: venue.visit.buy, id: "buy-tickets-lightbox" };

// Before you come, beside the sticky photo (9 Nov: the ticket lines moved up to the cards). The photo column is short, so it
// always fits the window (S2).
function Expect() {
  const v = venue.visit;
  // 28 Nov 2026 redesign: no photo (every good one is already above it); the three notes are the section, each under its
  // own engraved icon in the arch badge of the ticket cards, side by side on the night band.
  const notes: { line: string; icon: IconName }[] = [
    { line: v.before.lines[2], icon: "family" },
    { line: v.before.lines[1], icon: "spiral" },
    { line: v.before.lines[0], icon: "fountain" },
  ];
  return (
    <section id="expect" className="cl-section cl-section-rule cl-before" aria-labelledby="expect-h">
      <div className="cl-wrap">
        <h2 id="expect-h" className="cl-h2">
          {v.before.heading}
        </h2>
        <ul className="cl-before-notes">
          {notes.map((n) => (
            <li key={n.line} className="cl-before-note">
              <ArchBadge name={n.icon} className="cl-before-badge" />
              <p className="cl-before-p">{n.line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// 28 Nov 2026 redesign: the address large, beside its pin, and a link to the map; the two ways in (the TTC, parking) each
// under its own engraved icon in the arch badge; the castle tall beside them; Accessibility as a castle panel with its
// own badge. The words are the ruled lines, unchanged.
const MAP_HREF = "https://www.google.com/maps/search/?api=1&query=Casa+Loma%2C+1+Austin+Terrace%2C+Toronto";

function Here() {
  const v = venue.visit;
  const [address, ttc, parking] = v.here.lines;
  const ways: { line: Line; icon: IconName }[] = [
    { line: ttc, icon: "tram" },
    { line: parking, icon: "parking" },
  ];
  return (
    <section id="here" className="cl-section cl-section-rule cl-here-sec" aria-labelledby="here-h">
      <div className="cl-wrap cl-here">
        <div className="cl-here-words">
          <h2 id="here-h" className="cl-h2">
            {v.here.heading}
          </h2>
          <p className="cl-address">
            <Icon name="pin" className="cl-address-pin" />
            {typeof address === "string" ? (
              <a className="cl-address-link" href={MAP_HREF} target="_blank" rel="noopener" data-cta-id="directions-map" data-cta-location="here">
                {/* "midtown Toronto." never splits: the line breaks after the street, if it breaks at all. */}
                {address.includes(", ") ? (
                  <>
                    {address.slice(0, address.lastIndexOf(", ") + 1)}{" "}
                    <span className="cl-nowrap">{address.slice(address.lastIndexOf(", ") + 2)}</span>
                  </>
                ) : (
                  address
                )}
              </a>
            ) : (
              <RuledLine line={address} />
            )}
          </p>
          <ul className="cl-ways">
            {ways.map((w, i) => (
              <li key={i} className="cl-way">
                <ArchBadge name={w.icon} className="cl-way-badge" />
                <p className="cl-way-p">
                  <RuledLine line={w.line} />
                </p>
              </li>
            ))}
          </ul>
        </div>
        <Frame p={v.herePhoto} className="cl-here-photo" sizes="(min-width: 1024px) 56vw, 100vw" ratio="4 / 5" zoom={lightboxBuy} />
      </div>
      <div className="cl-wrap">
        <details className="cl-access" open>
          <summary className="cl-access-sum">
            <span className="cl-access-title">
              <ArchBadge name="door" className="cl-access-badge" />
              <h3 className="cl-h3">{v.access.heading}</h3>
            </span>
          </summary>
          <ul className="cl-lines cl-lines-2">
            {v.access.lines.map((l, i) => (
              <li key={i}>
                <RuledLine line={l} />
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}

// 28 Nov 2026: in the venue file's order: the Liberty Cafe, escape games, tours and groups.
const MORE_ICONS: IconName[] = ["cup", "key", "pennant"];

function More() {
  return (
    <section id="more" className="cl-section cl-section-rule" aria-label="Liberty Cafe, escape games, tours and groups">
      <div className="cl-wrap cl-cards">
        {venue.visit.more.map((c, i) => (
          <article key={c.title} className="cl-card">
            <Frame p={c.photo} className="cl-card-photo" sizes="(min-width: 1024px) 34vw, 100vw" ratio="3 / 2" zoom />
            {/* 28 Nov 2026: each card's own engraved icon in the arch badge, as on the ticket cards. */}
            <div className="cl-card-head">
              <ArchBadge name={MORE_ICONS[i] ?? "window"} className="cl-card-badge" />
              <h3 className="cl-h3">{c.title}</h3>
            </div>
            {c.lines.map((l, i) => (
              <p key={i} className="cl-p">
                <RuledLine line={l} />
              </p>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}

// 28 Nov 2026 redesign: the castle at dusk as a framed panel, a fine white rule around it; in the middle the wordmark, the
// page's own heading, a quatrefoil, the hours beside the watch and Buy Tickets.
function Closing({ row }: { row: string }) {
  const v = venue.visit;
  const r = visitRow(row);
  return (
    <section className="cl-vclose cl-close" aria-labelledby="close-h">
      <Frame p={v.closingPhoto} className="cl-vclose-photo" sizes="100vw" />
      <div className="cl-close-frame" aria-hidden="true" />
      <div className="cl-vclose-card cl-close-card">
        {/* eslint-disable-next-line @next/next/no-img-element -- a small prepared wordmark */}
        <img className="cl-logo cl-close-logo" src={venue.brand.logoWhite} alt="" width={venue.brand.logoWidth} height={venue.brand.logoHeight} />
        <p id="close-h" className="cl-close-h">
          {r.h1}
        </p>
        <span className="cl-close-orn" aria-hidden="true" />
        <p className="cl-vclose-line cl-close-hours">
          <Icon name="watch" />
          {v.hours}
        </p>
        <BuyTickets where="closing" className="cl-btn" />
      </div>
    </section>
  );
}

export function VisitPage({ row }: { row: string }) {
  const v = venue.visit;
  const holiday = showHoliday();
  return (
    <>
      <link rel="canonical" href={`${venue.siteUrl}/visit`} />
      <Top holiday={holiday} />
      <main>
        <Hero row={row} holiday={holiday} />
        <Tickets holiday={holiday} />
        <Tour />
        <Film />
        <Expect />
        <Here />
        <More />
        <Closing row={row} />
      </main>
      <SiteFooter />
      {/* 8 Nov (Roy): the phone bar is Call plus Buy Tickets. */}
      <StickyBar label={v.buy}>
        <div className="cl-bar-in">
          <CallLink tel={venue.stickyCall.visit.tel} cta={venue.stickyCall.visit.cta} />
          <BuyTickets where="sticky" className="cl-bar-action" />
        </div>
      </StickyBar>
      <Lightbox />
      <PageBehaviour />
      <Reveal />
      <SmoothScroll />
    </>
  );
}
