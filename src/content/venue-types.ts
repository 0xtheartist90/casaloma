// The shape of Casa Loma's two pages at one address, /visit and /events. Every word on the pages lives in
// src/content/venues/casaloma.ts, under its RULED COPY id. Routes: "/" (redirects to /visit), /visit and /events (each with
// `?for=`), /privacy; anything else is 404.

export type Photo = { src: string; alt: string; width: number; height: number };
/** A real photo with an optional room name, shown when enlarged or under a tile (names from sources.csv or facts.md). */
export type Pic = Photo & { name?: string; guest?: boolean; desc?: string };
/** 9 Nov: one stop on the visit, in walking order: where it is, its name, a short sourced paragraph, its real photos. */
export type Stop = { id: string; floor: string; name: string; text: string; photos: Pic[] };
/** 9 Nov: one ticket card on /visit: when, what you get, what is not included, and its own TicketWeb link. */
export type TicketCard = {
  id: "ga" | "holiday" | "lights";
  title: string;
  when: string;
  gets: Line[];
  not: Line[];
  note?: string;
  where: "ga-card" | "holiday" | "lights";
  /** The holiday cards come off after January 2, 2027 (CV-40). */
  holiday?: boolean;
  /** 28 Nov 2026: the arch window at the top of the card. */
  photo?: Pic;
  dark?: boolean;
};
/** One tab of the rooms and sights (8 Nov): its label, its ruled lines, two real photos. */
export type RoomTab = { id: string; label: string; lines: string[]; photos: Pic[] };
/** One event space band on /events (8 Nov): the ruled row, its big number and real photos. */
export type SpaceBand = { id: string; big: string; bigLabel: string; photos: Pic[]; bestFor?: string; season?: string };

/** One row on /visit: only the H1 and the proof line change. */
export type VisitRow = { h1: string; h1Scale?: number; proof: string };
/** One row on /events: only the H1 changes. */
export type EventsRow = { h1: string; h1Scale?: number };

/** A line of words, some of it a tel: or mailto: link. Joined, the parts read exactly as the ruled line. */
export type LinePart = string | { text: string; href: string; cta?: string; ctaId?: string };
export type Line = LinePart[] | string;

export type Space = {
  name: string;
  size: string;
  seated: string;
  cocktail: string;
  theatre: string;
  what: string;
};

export type VenueConfig = {
  id: string;
  name: string;
  group: string;
  siteUrl: string;
  gtmId: string;
  tripleseat: { formId: string };
  share: string;
  address: { street: string; city: string; region: string; postalCode: string };
  brand: {
    logoWhite: string;
    logoBlack: string;
    logoWidth: number;
    logoHeight: number;
    favicon: string;
    appleIcon: string;
    themeColor: string;
  };
  ticketUrl: string;
  /** 9 Nov, Roy: the December TicketWeb calendar for Christmas at the Castle, and for Holiday Lights. */
  christmasUrl: string;
  lightsUrl: string;
  /** 8 Nov (Roy): the phone sticky bar is Call plus the page's own action. One sourced number per page. */
  stickyCall: { label: string; visit: { tel: string; cta: string }; events: { tel: string; cta: string } };
  visit: {
    title: string;
    description: string;
    photo: Photo;
    photoPhone: Photo;
    /** 28 Nov 2026: the first screen's film, over the photo on desktop. */
    heroVideo?: string;
    hours: string;
    buy: string;
    rows: Record<string, VisitRow>;
    see: { heading: string; lines: string[]; photos: Photo[] };
    ticket: { heading: string; lines: Line[] };
    holiday: {
      /** The last day these lines may be built into the page: January 2, 2027 (CV-40). A rebuild after that drops them. */
      until: string;
      heading: string;
      lines: string[];
      lightsHeading: string;
      lightsLines: string[];
      closing: string;
    };
    before: { heading: string; lines: string[] };
    here: { heading: string; lines: Line[] };
    /** 8 Nov, Sally's plan V0 to V13. */
    nav: { href: string; label: string }[];
    /** 9 Nov: the ticket cards, directly under the first screen. */
    tickets: { heading: string; getsLabel: string; notLabel: string; holidayJump: string; cards: TicketCard[] };
    /** 9 Nov: What to see, one section in walking order. */
    tour: { heading: string; intro: string[]; introPhotos: Pic[]; stops: Stop[]; /** 28 Nov 2026: beside the intro. */ portrait?: Pic };
    holidayPhoto?: Pic;
    film: { ship: boolean; src: string; poster: string; width: number; height: number; label: string; bytes: number };
    expectPhoto: Pic;
    herePhoto: Pic;
    access: { heading: string; lines: Line[] };
    more: { title: string; photo: Pic; lines: Line[] }[];
    closingPhoto: Pic;
  };
  events: {
    title: string;
    description: string;
    photo: Photo;
    photoPhone: Photo;
    domePhoto: Photo;
    numbers: { room: string; seated: string; cocktail: string }[];
    support: string;
    action: string;
    writeTo: { before: string; email: string };
    rows: Record<string, EventsRow>;
    spaces: {
      heading: string;
      intro: string;
      columns: { space: string; size: string; seated: string; cocktail: string; theatre: string; what: string };
      list: Space[];
      note: string;
      together: string;
    };
    theEvent: {
      heading: string;
      lines: string[];
      packageLink: { label: string; href: string };
      /** CE-36: built in, ships only after Sage files the row in this venue's ledger and flips SITE4. */
      groupLine: { text: string; ship: boolean };
      photos: Pic[];
    };
    /** 8 Nov: the photo that fills the form panel's foot on tall desktop windows. */
    panelPhoto: Pic;
    bestForLabel: string;
    bands: SpaceBand[];
    closingPhoto: Pic;
  };
  enquiry: {
    leadIn: string;
    notice: { text: string; link: string };
    /** CE-N2. Empty while the promotional emails box is hidden: Ines's condition, if the box is hidden the line goes too. */
    newsletterLine: string;
    companyHelper: string;
    thanks: { heading: string; line: string };
    /** The value to preset in the required "How did you hear about us?" select, only if the form offers it. */
    referralPreset: string;
  };
  privacyLabel: string;
  notFound: { visit: string; events: string };
};
