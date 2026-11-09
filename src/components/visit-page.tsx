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
import { getImageProps } from "next/image";
import { preload } from "react-dom";
import { showHoliday, venue, visitRow } from "@/content/venue";
import { Lightbox } from "./lightbox";
import { BuyTickets, CallLink, RuledLine, SiteFooter, ticketHref } from "./parts";
import { Frame, Tile } from "./photos";
import { PageBehaviour } from "./page-behaviour";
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
  } = getImageProps({ ...common, src: photo.src, quality: 75, sizes: "64vw" });
  const {
    props: { srcSet: phoneSet, src, ...img },
  } = getImageProps({ ...common, src: photoPhone.src, quality: 75, sizes: "100vw" });

  preload(src, { as: "image", imageSrcSet: phoneSet, imageSizes: "100vw", media: "(max-width: 1023px)", fetchPriority: "high" });
  preload(wideSrc, { as: "image", imageSrcSet: wideSet, imageSizes: "64vw", media: "(min-width: 1024px)", fetchPriority: "high" });

  return (
    <section id="first" className="cl-vhero" style={r.h1Scale ? ({ "--h1-scale": r.h1Scale } as CSSProperties) : undefined}>
      <div className="cl-vhero-stack">
        {/* eslint-disable-next-line @next/next/no-img-element -- a small prepared wordmark */}
        <img className="cl-logo" src={venue.brand.logoBlack} alt={venue.name} width={venue.brand.logoWidth} height={venue.brand.logoHeight} />
        <h1 className="cl-vhero-h1">{r.h1}</h1>
        <p className="cl-vhero-proof">{r.proof}</p>
        <p className="cl-vhero-hours">{venue.visit.hours}</p>
        <p className="cl-vhero-action" data-hero-copy>
          <BuyTickets where="hero" className="cl-btn" />
        </p>
        {holiday && (
          <p className="cl-vhero-jump" data-holiday="">
            <a className="cl-btn cl-btn-line cl-btn-jump-holiday" href="#ticket-holiday" data-cta-id="jump-holiday-hero" data-cta-location="hero">
              {venue.visit.tickets.holidayJump}
            </a>
          </p>
        )}
      </div>
      <picture className="cl-vhero-photo">
        <source media="(min-width: 1024px)" sizes="64vw" srcSet={wideSet} />
        <source srcSet={phoneSet} sizes="100vw" />
        <img {...img} src={src} alt={photo.alt} />
      </picture>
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
        <p className="cl-top-hours">{v.hours}</p>
        <BuyTickets where="top" className="cl-btn cl-btn-top" />
      </div>
    </TopBar>
  );
}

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
                {c.title}
              </a>
            ))}
          </nav>
        )}
        <div className={`cl-tcards cl-tcards-${cards.length}`}>
          {cards.map((c) => (
            <article key={c.id} id={`ticket-${c.id}`} className={`cl-tcard${c.dark ? " cl-tcard-night" : ""}`} aria-labelledby={`ticket-${c.id}-h`} data-holiday={c.holiday ? "" : undefined} tabIndex={-1}>
              <h3 id={`ticket-${c.id}-h`} className="cl-tcard-h">
                {c.title}
              </h3>
              <p className="cl-tcard-when">{c.when}</p>
              <p className="cl-tcard-label">{t.getsLabel}</p>
              <ul className="cl-tcard-list cl-tcard-yes">
                {c.gets.map((l, k) => (
                  <li key={k}>
                    <RuledLine line={l} />
                  </li>
                ))}
              </ul>
              <p className="cl-tcard-label">{t.notLabel}</p>
              <ul className="cl-tcard-list cl-tcard-no">
                {c.not.map((l, k) => (
                  <li key={k}>
                    <RuledLine line={l} />
                  </li>
                ))}
              </ul>
              {c.note && <p className="cl-tcard-note">{c.note}</p>}
              <BuyTickets where={c.where} className={`cl-btn cl-tcard-btn${c.dark ? " cl-btn-night" : ""}`} />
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
function Tour() {
  const t = venue.visit.tour;
  return (
    <section id="inside" className="cl-section cl-section-rule cl-tour" aria-labelledby="inside-h">
      <div className="cl-wrap" data-lb-group="" data-lb-action-href={ticketHref("hero")} data-lb-action-label={venue.visit.buy} data-lb-action-id="buy-tickets-lightbox">
        <div className="cl-tour-top">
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
          <div className="cl-tour-introphotos">
            {t.introPhotos.map((p) => (
              <Tile key={p.src} p={p} className="cl-tour-introphoto" sizes="(min-width: 1024px) 380px, 50vw" />
            ))}
          </div>
        </div>
        <ol className="cl-stops">
          {t.stops.map((st) => (
            <li key={st.id} id={`see-${st.id}`} className={`cl-stop${st.photos.length ? "" : " cl-stop-text"}`}>
              {st.photos.length > 0 && (
                <div className="cl-stop-photo">
                  {st.photos.map((p, n) => (
                    <Tile key={p.src + n} p={p} className="cl-stop-tile" sizes="(min-width: 1024px) 420px, 128px" stash={n > 0} more={n === 0 && st.photos.length > 1 ? st.photos.length - 1 : undefined} />
                  ))}
                </div>
              )}
              <div className="cl-stop-words">
                <p className="cl-stop-floor">{st.floor}</p>
                <h3 className="cl-stop-name">{st.name}</h3>
                <p className="cl-stop-text-p">{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="cl-under">
          <BuyTickets where="expect" className="cl-btn cl-btn-line" />
        </div>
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
  return (
    <section id="expect" className="cl-section cl-section-rule" aria-labelledby="expect-h">
      <div className="cl-wrap cl-expect">
        <div className="cl-expect-photo">
          <Frame p={v.expectPhoto} sizes="(min-width: 1024px) 460px, 100vw" ratio="552 / 640" zoom={lightboxBuy} />
        </div>
        <div className="cl-expect-words">
          <h2 id="expect-h" className="cl-h2">
            {v.before.heading}
          </h2>
          <ul className="cl-lines">
            {[v.before.lines[2], v.before.lines[1], v.before.lines[0]].map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Here() {
  const v = venue.visit;
  const [address, ttc, parking] = v.here.lines;
  return (
    <section id="here" className="cl-section cl-section-rule" aria-labelledby="here-h">
      <div className="cl-wrap cl-here">
        <div className="cl-here-words">
          <h2 id="here-h" className="cl-h2">
            {v.here.heading}
          </h2>
          <p className="cl-address">
            <RuledLine line={address} />
          </p>
          <p className="cl-p">
            <RuledLine line={ttc} />
          </p>
          <p className="cl-p">
            <RuledLine line={parking} />
          </p>
        </div>
        <Frame p={v.herePhoto} className="cl-here-photo" sizes="(min-width: 1024px) 620px, 100vw" ratio="3 / 2" zoom={lightboxBuy} />
      </div>
      <div className="cl-wrap">
        <details className="cl-access" open>
          <summary className="cl-access-sum">
            <h3 className="cl-h3">{v.access.heading}</h3>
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

function More() {
  return (
    <section id="more" className="cl-section cl-section-rule" aria-label="Liberty Cafe, escape games, tours and groups">
      <div className="cl-wrap cl-cards">
        {venue.visit.more.map((c) => (
          <article key={c.title} className="cl-card">
            <Frame p={c.photo} className="cl-card-photo" sizes="(min-width: 1024px) 420px, 100vw" ratio="4 / 3" zoom />
            <h3 className="cl-h3">{c.title}</h3>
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

function Closing() {
  const v = venue.visit;
  return (
    <section className="cl-vclose">
      <Frame p={v.closingPhoto} className="cl-vclose-photo" sizes="100vw" />
      <div className="cl-vclose-card">
        <p className="cl-vclose-line">{v.hours}</p>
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
        <Closing />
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
      <SmoothScroll />
    </>
  );
}
