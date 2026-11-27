// Casa Loma: /visit and /events. Every word is copy.md's RULED COPY (Ines, 7 Nov 2026), word for word, under its id.
// PROVISIONAL until Sage reads the new casaloma.ca, about 11 Nov. No link from either page goes to casaloma.ca.
// Photo alt text is not in RULED COPY: it says only what the photo shows, and is listed for Ines in DEPLOY.md.

import type { VenueConfig } from "@/content/venue-types";

const P = "/venues/casaloma/photos";
const B = "/venues/casaloma/brand";
const G = "/venues/casaloma/photos/g";
// A real photo from photos\ (scripts/prepare-photos.mjs), its own pixel size, what it shows, and the room name where
// sources.csv or facts.md gives one. guest: an OpenTable diner's photo, which Ines reads before it ships (Sally, 7 Nov).
const pic = (file: string, width: number, height: number, alt: string, name?: string, guest?: boolean) => ({ src: `${G}/${file}.jpg`, width, height, alt, name, guest });

// Shared photos, 8 Nov. Alt text says only what the photo shows; listed for Ines in DEPLOY.md.
const PH = {
  drawingRoom: pic("drawing-room", 1600, 1067, "A drawing room with gilded walls, a chandelier and a marble fireplace"),
  towerOut: pic("tower-out", 1600, 2400, "A stone tower of Casa Loma against the sky"),
  // 9 Nov: named. sources.csv: the same photo is casaloma.ca's HenrysSuite2.jpg (also_at).
  henrySuite: pic("henry-suite", 1600, 1067, "A bedroom with a carved four poster bed and dark panelling", "Sir Henry's Suite"),
  greatHall6: pic("great-hall-6", 580, 387, "The Great Hall, with tall windows and a carved wooden gallery", "Great Hall"),
  towerStair: pic("tower-stair", 1600, 1067, "A round brick room with a spiral stair"),
  greatHall2: pic("great-hall-2", 580, 387, "The Great Hall, with banners and a lantern under its arched ceiling", "Great Hall"),
  library6: pic("library-6", 580, 387, "Bookcases in the Library", "Library"),
  library5: pic("library-5", 580, 464, "The Library, empty, with its panelled walls and herringbone floor", "Library"),
  tunnel1: pic("tunnel-1", 1334, 889, "The tunnel, with large photographs along its wall", "Tunnel"),
  tunnel2: pic("tunnel-2", 1334, 889, "The tunnel's entrance, with a photo exhibit on the wall", "Tunnel"),
  windsor: pic("windsor", 580, 387, "A bedroom with a chandelier and a canopied bed", "Windsor Room"),
  goldRoom: pic("gold-room", 1600, 1067, "A castle room with period furnishings, a chandelier and a marble fireplace"),
  stables: pic("stables", 800, 536, "The stables, with dark wooden stalls", "Stables"),
  maxwell: pic("maxwell", 749, 599, "A red 1910 Maxwell Model Q", "1910 Maxwell Model Q"),
  maxwell2: pic("maxwell-2", 800, 577, "A dark blue 1910 Maxwell Model Q", "1910 Maxwell Model Q"),
  roundRoom: pic("round-room", 580, 387, "A round room with a piano, armchairs and a patterned rug", "Round Room"),
  henryStudy: pic("henry-study", 580, 387, "A panelled study with a chandelier and a fireplace", "Sir Henry's Study"),
  backstage: pic("backstage", 1600, 1066, "A dark gallery with a red carpet and lit displays", "Backstage Celebrity Gallery"),
  spiral: pic("spiral", 427, 640, "A spiral stair in a brick tower", "Tower"),
  groupOfSeven: pic("group-of-seven", 1600, 1066, "A room hung with paintings, with a long table and chairs", "Group of Seven collection"),
  hollywood: pic("hollywood", 1600, 1066, "A gallery of framed film posters", "Hollywood Film Gallery"),
  intelligence: pic("intelligence", 1600, 1067, "Display cases with uniforms and papers", "2 Intelligence and Camp X"),
  powering: pic("powering", 1600, 900, "An exhibit room with panels and display tables", "Powering Progress exhibit"),
  corridor: pic("corridor", 1600, 1066, "A long corridor hung with portraits"),
  visitors: pic("visitors", 552, 640, "Three visitors, seen from behind, looking at a portrait"),
  cafe: pic("cafe", 1600, 1067, "The Liberty Cafe", "Liberty Cafe"),
  castleDusk: pic("castle-dusk", 2400, 1601, "Casa Loma at dusk, its windows lit"),
  // 28 Nov 2026: the ticket cards' photos, each cut to the card's own shape (1.83 to 1) at full size, so the browser never
  // stretches or guesses the crop. General Admission: the drawing room (its rooms are the ticket); the two holiday cards
  // from the new photos (Downloads/casa loma: 3, the decorated corridor; 4, the castle lit at night beside its tree).
  ticketGa: pic("ticket-ga", 1600, 874, "A drawing room with gilded walls, a chandelier and a marble fireplace"),
  ticketChristmas: pic("ticket-christmas-visitors", 1440, 786, "Two visitors walking down a corridor hung with garlands and wreaths, toward a lit doorway"),
  ticketLights: pic("ticket-lights-entrance", 1440, 786, "Casa Loma's entrance at night, a large lit star and lit reindeer beside a tall Christmas tree"),
  // 28 Nov 2026: the Liberty Cafe itself (sent by the user), in place of the coffee-and-pastry close-up.
  libertyCafe: pic("liberty-cafe", 2000, 1357, "The Liberty Cafe, a room of tables and chairs with panelled walls, arched doorways and paintings", "Liberty Cafe"),
  // 28 Nov 2026: the Queen's Own Rifles museum corridor, casaloma.ca/exhibits (IMG_1279-Edit.jpg, its alt: the museum).
  qorMuseum: pic("qor-museum", 2000, 1333, "A long corridor hung with regimental portraits, with display cases of rifles and uniforms", "Queen's Own Rifles museum"),
  // 28 Nov 2026: Sir Henry Pellatt's portrait in the Queen's Own Rifles uniform (sent by the user), beside What to see.
  sirHenry: pic("sir-henry-pellatt", 465, 660, "A painted portrait of Sir Henry Pellatt in a dark regimental uniform with medals and gold braid", "Sir Henry Pellatt"),
  // 28 Nov 2026: an evening event in the gardens (Downloads/casa loma: 14), in place of the small, red-lit corporate-party.
  gardensEveningEvent: pic("gardens-evening-event", 1126, 2000, "Guests at round tables in the gardens below Casa Loma at sunset"),
  castleFront: pic("castle-front", 1600, 1067, "The front of Casa Loma by day"),
  dome: { src: `${P}/conservatory-dome.jpg`, width: 1400, height: 787, alt: "The Conservatory's stained glass dome by daylight", name: "Conservatory" },
  libraryCorporate: pic("library-corporate", 1200, 800, "The Library set with a stage, armchairs and two screens", "Library"),
  conservatoryDay: pic("conservatory-day", 600, 400, "The Conservatory by day, set with round tables", "Conservatory"),
  corporateParty: pic("corporate-party", 640, 640, "An evening event, lit red, with a large 50 on the stage"),
  pavilion: pic("pavilion", 1600, 1065, "The Glass Pavilion lit at dusk, on the lower terrace", "Glass Pavilion"),
  terraceDusk: pic("terrace-dusk", 1600, 1067, "Casa Loma and the grounds below it at dusk"),
  // 8 Nov, in place of the diner photos: two more of the venue's own (libertygroup.com lg-8, old casaloma.ca IMG_1330). No room name: neither source gives one.
  dinnerSet: pic("dinner-set", 1600, 2400, "A panelled room with bookcases, set for a long dinner under chandeliers"),
  stageLit: pic("stage-lit", 1600, 1067, "A blue-lit room with rows of seats, a low stage and lighting rigs"),
  // 9 Nov, one gallery per space (Roy). Sage, event-rooms-research.md; rows in photos\sources.csv. The room name comes from the
  // 2026 package caption, the venue's page or file name, or the room's own features ("by look"). desc says only what the
  // photo shows (sources.csv setup_shown), never a use the venue has not stated. Branded photos: Ines reads before they ship.
  libraryReception: { ...pic("library-reception", 1600, 1067, "The Library set for a reception, with a long bar under crystal chandeliers", "Library"), desc: "Set for a corporate reception, with a bar." },
  libraryBanquet: { ...pic("library-banquet", 1600, 1197, "The Library set with round tables under crystal chandeliers", "Library"), desc: "Set for a banquet, with round tables." },
  conservatoryReception: { ...pic("conservatory-reception", 1600, 1067, "The Conservatory lit pink and blue for a reception, under its stained glass dome", "Conservatory"), desc: "Set for a corporate reception, with event lighting." },
  conservatoryRounds: { ...pic("conservatory-rounds", 900, 600, "The Conservatory set with round tables, under its stained glass dome", "Conservatory"), desc: "Set with round tables." },
  pavilionReception: { ...pic("pavilion-reception", 1600, 1067, "A crowd at a reception in the Glass Pavilion, under a draped ceiling and chandeliers", "Glass Pavilion"), desc: "Set for a corporate reception, with a stage." },
  pavilionBar: { ...pic("pavilion-bar", 1600, 1067, "A bar and an open floor under the Glass Pavilion's draped ceiling", "Glass Pavilion"), desc: "A bar and dance floor under the draped ceiling." },
  pavilionConcert: { ...pic("pavilion-concert", 1600, 1067, "An audience seated in rows in the Glass Pavilion, facing a lit stage", "Glass Pavilion"), desc: "A concert, seated in rows." },
  pavilionDusk: { ...pic("pavilion-dusk", 1600, 1067, "The Glass Pavilion from outside at dusk, with guests in the gardens", "Glass Pavilion"), desc: "From outside at dusk, guests in the gardens." },
  gardensEvening: { ...pic("gardens-evening", 1600, 1066, "An evening event at tables on the grounds, the castle lit purple behind", "Gardens"), desc: "An evening event on the grounds below the castle." },
  gardensCastle: { ...pic("gardens-castle", 1600, 1263, "The castle above the gardens and a fountain, by day", "Gardens"), desc: "The castle above the gardens and fountain." },
  gardensRunway: { ...pic("gardens-runway", 1000, 1500, "A runway through the gardens at night, guests on both sides", "Gardens"), desc: "A fashion show runway." },
  terrace: pic("terrace", 800, 1067, "Flower beds on the terrace, with a castle tower behind", "Terrace"),
  eventReception: pic("event-reception", 1600, 1067, "A panelled room under an oval ceiling, set with a bar and gold drapes"),
};

// 9 Nov, What to see in walking order (Roy). Each stop's text is new: our words from Sage's research
// (feedback-2026-11-09\casaloma-visit-research.md, rows R1 to R26, VENUE graded unless marked). For Quill and Ines before it
// ships. HOLD rows stay off (Oak Room, the Round Room's curved walls, sonar, film and performer names, visit length).
type P = (typeof PH)[keyof typeof PH] & { desc?: string };
const stop = (id: string, floor: string, name: string, text: string, photos: P[]) => ({
  id,
  floor,
  name,
  text,
  photos: photos.map((p) => ({ ...p, name: p.name ?? name, desc: text })),
});

export const config: VenueConfig = {
  id: "casaloma",
  name: "Casa Loma",
  group: "Liberty Entertainment Group",
  siteUrl: "https://casaloma.libertygroup.com",
  // Tess's table (TRACKING-RECHECK-2026-11-06.md, MORNING LIST), for the planned address on libertygroup.com.
  gtmId: "GTM-P3CMMV6C",
  tripleseat: { formId: "546" },
  share: "/venues/casaloma/og/share.jpg",
  address: { street: "1 Austin Terrace", city: "Toronto", region: "ON", postalCode: "M5R 1X8" },
  brand: {
    logoWhite: `${B}/logo-white.png`,
    logoBlack: `${B}/logo-black.png`,
    logoWidth: 768,
    logoHeight: 149,
    favicon: `${B}/icon-64.png`,
    appleIcon: `${B}/icon-180.png`,
    themeColor: "#1d1d1f", // 28 Nov 2026: charcoal, with the brass accent
  },
  // TicketWeb, General Admission, org 226633, the calendar (facts.md "Files and pages a page could link"; ledger INT7).
  // Check it against the new site after 11 Nov: "the ticket link goes to whatever the new site sells through" (design.md).
  ticketUrl: "https://www.ticketweb.ca/events/org/226633?view=calendar&pl=CasaLoma",
  // Christmas at the Castle: Roy's link, org 226633. Holiday Lights: the venue's own organiser link, as casaloma.ca gives it
  // (Roy, 8 Nov 2026, in chat: switch the Holiday Lights button to org 249753).
  christmasUrl: "https://www.ticketweb.ca/events/org/226633?view=calendar&pl=CasaLoma&mo=december&yr=2026",
  lightsUrl: "https://www.ticketweb.ca/events/org/249753?view=calendar&pl=Holiday&mo=december&yr=2026",
  // 8 Nov (Roy: "Phone bar is to call"): the phone sticky bar is Call plus the page's own action. /visit: Guest Services,
  // CV-65 (settled visitors' line). /events: 416-923-1171 as the venue's 2026 Corporate Package p.4 and /privateevents give
  // it (facts.md "Events phone"); /corporateevents gives 647-725-0043 instead. Roy may swap it here, one line.
  stickyCall: {
    label: "Call",
    visit: { tel: "tel:+14169231171", cta: "visit-sticky-call" },
    events: { tel: "tel:+14169231171", cta: "events-sticky-call" },
  },

  visit: {
    title: "Casa Loma | Tour a Castle in Toronto", // CV-80
    description: "Tour Casa Loma, a castle completed in 1914 with 98 rooms, in midtown Toronto. Open 9:30 am to 5 pm, last admission 4:30 pm. Buy tickets online.", // CV-81
    photo: { src: `${P}/visit-castle.jpg`, alt: "Casa Loma by day, its two towers and red roofs", width: 2400, height: 1350 },
    photoPhone: { src: `${P}/visit-castle-phone.jpg`, alt: "Casa Loma by day, its two towers and red roofs", width: 1400, height: 875 },
    // 28 Nov 2026: casaloma.ca's own aerial film (Casa-Loma-Website-Vid-3_4-1.mp4, 1280 x 720, 41 s, muted loop).
    heroVideo: "/venues/casaloma/video/casaloma-aerial.mp4",
    hours: "Open 9:30 am to 5 pm. Last admission 4:30 pm.", // CV-2
    buy: "Buy Tickets", // CV-4, CV-70
    rows: {
      default: { h1: "Tour a Castle in Toronto", proof: "Completed in 1914, 98 rooms" }, // CV-1, CV-3
      "things-to-do": { h1: "Things to Do in Toronto", proof: "Tour a castle completed in 1914, 98 rooms" }, // CV-5
      attractions: { h1: "Toronto Attractions", proof: "Tour a castle completed in 1914, 98 rooms" }, // CV-6
      museums: { h1: "A Castle Museum in Toronto", h1Scale: 0.8, proof: "Completed in 1914, 98 rooms" }, // CV-7
      family: { h1: "A Kid Friendly Castle Visit", h1Scale: 0.92, proof: "All children tour with an adult. 98 rooms." }, // CV-8
      "worth-it": { h1: "98 Rooms, Towers and a Tunnel", h1Scale: 0.88, proof: "Completed in 1914, 98 rooms" }, // CV-9
    },
    see: {
      heading: "What to see", // CV-20
      lines: [
        "Secret passages, and rooms with period furnishings, designed by architect EJ Lennox.", // CV-21
        "The Great Hall, with a 60 ft oak beamed ceiling and a 40 ft bay window.", // CV-22
        "Towers to climb, with skyline views.", // CV-23
        "The 800 ft tunnel, 18 ft under Austin Terrace, with the Dark Side of Toronto photo exhibit.", // CV-24
        "Antique cars in the stables, among them a 1910 Maxwell Model Q, a 1922 Ford Model T Woody and a 1929 Ford Model A.", // CV-25
        "The Group of Seven collection and the Queen's Own Rifles of Canada Regimental Museum, on the third floor. The Hollywood Film Gallery, in the basement.", // CV-26
      ],
      photos: [
        { src: `${P}/see-rooms.jpg`, alt: "A castle room with period furnishings, a chandelier and a marble fireplace", width: 960, height: 720 },
        { src: `${P}/see-tower.jpg`, alt: "A round brick room with a spiral stair", width: 960, height: 720 },
        { src: `${P}/see-tunnel.jpg`, alt: "The tunnel, with large photographs along its wall", width: 960, height: 720 },
      ],
    },
    ticket: {
      heading: "With your ticket", // CV-30
      lines: [
        "General Admission is for a date and time, bought online. It includes the Sir Henry Pellatt documentary and the mobile audio guide app.", // CV-31
        "The castle is not open at night. Evening programmes and escape games are separate tickets.", // CV-33
      ],
    },
    holiday: {
      until: "2027-01-02",
      heading: "Christmas at the Castle", // CV-40
      lines: [
        "Select dates, December 4, 2026 to January 2, 2027, 9:30 am to 5 pm, last admission 4:30 pm.", // CV-41
        "A 20 foot tree in the Great Hall, eight designer trees, live performances, and Santa until December 24.", // CV-42
      ],
      lightsHeading: "Holiday Lights", // CV-43
      lightsLines: [
        "Select dates, December 4, 2026 to January 2, 2027, 5 pm to 10 pm, last admission 9 pm.", // CV-44
        "Illuminated gardens and tunnels, about 2 km on foot, mostly outdoors. No tour inside the castle. Entrance at Davenport and Walmer. Strollers are not permitted.", // CV-45
      ],
      closing: "Tickets are for the date and time shown, exchange only.", // CV-46
    },
    before: {
      heading: "Before you come", // CV-50
      lines: [
        "The Lower Gardens and the Terrace are closed for the season.", // CV-51
        "The Scottish Tower closes at 3 pm Wednesday to Friday and 1 pm on weekends. The Norman Tower stays open.", // CV-52
        "Touring Casa Loma is kid friendly; all children must be with an adult. Strollers are not recommended, due to stairs.", // CV-53
        "The Liberty Cafe, on the lower level, is open 10 am to 4 pm, with admission. No outside food or drink inside.", // CV-54
        "Dinner at BlueBlood Steakhouse is booked separately.", // CV-55
      ],
    },
    here: {
      heading: "Getting here", // CV-60
      lines: [
        "1 Austin Terrace, midtown Toronto.", // CV-61
        "By TTC: Dupont station, then the 110 Baldwin Steps or the hill. Spadina station, then the 127 bus. St. Clair West station, about 15 minutes on foot. St. Clair station, then the streetcar and about 10 minutes on foot.", // CV-62
        "Paid onsite parking, cashless, with overflow at George Brown College. Uber, Lyft and taxis enter the East lot.", // CV-63
        "The main door is wheelchair accessible with both doors open, with a ramp and a drop-off in the East lot. Exhibit rooms on floors 1 to 3 are accessible, except the Queen's Own Rifles Room, Pellatt Room and Servant's Room. One small staff-operated heritage elevator serves the basement, second and third floors. Towers are spiral stairs only, and the tunnel to the stables has stairs.", // CV-64
        // CV-65
        ["Guest Services: ", { text: "416-923-1171", href: "tel:+14169231171", cta: "visit-guest-services-call" }, ", ", { text: "info@casaloma.ca", href: "mailto:info@casaloma.ca", ctaId: "visit-guest-services-email" }, "."],
      ],
    },
    // ------------------------------------------------------------- 8 Nov, Sally's plan (NEW-PAGES-DESIGN-AUDIT-2026-11-07.md)
    // The top bar's links reuse the ruled headings.
    nav: [
      { href: "#ticket-cards", label: "With your ticket" }, // CV-30 (28 Nov 2026: lands the cards, all three whole under the bar)
      { href: "#inside", label: "What to see" }, // CV-20
      { href: "#here", label: "Getting here" }, // CV-60
    ],
    // 9 Nov (Roy, Chloe's V2): which ticket, directly under the first screen. Ruled lines where they exist (ids beside them);
    // NEW lines are our words from Sage's research, section 3, for Ines. No prices. Links: config.ticketUrl, christmasUrl,
    // lightsUrl (parts.tsx).
    tickets: {
      heading: "With your ticket", // CV-30
      getsLabel: "What you get", // NEW label
      notLabel: "Not included", // NEW label
      holidayJump: "Christmas at the Castle and Holiday Lights", // CV-40, CV-43 (Chloe's V1)
      cards: [
        {
          id: "ga",
          title: "General Admission", // the ticket's name in CV-31
          when: "Open 9:30 am to 5 pm. Last admission 4:30 pm.", // CV-2
          gets: [
            "The historic rooms on three floors, with period furnishings and secret passages", // NEW, R1, R6, R7; school brochure 2025 "Tour admission includes"
            "The exhibits, with the Queen's Own Rifles of Canada Regimental Museum", // NEW, R10 "Admission is included with Casa Loma general admission"
            "The two towers, up spiral stairs", // NEW, R14
            "The 800 ft tunnel and the stables, with the antique cars", // NEW, R18, R19; brochure "The tunnel experience", "Stables including antique car exhibit"
            "The Sir Henry Pellatt documentary and the mobile audio guide app", // CV-31, its second sentence
          ],
          not: [
            "Guided history tours are at an added fee, subject to availability.", // CV-32
            "The castle is not open at night. Evening programmes and escape games are separate tickets.", // CV-33
            "The Lower Gardens and the Terrace are closed for the season.", // CV-51
            "Dinner at BlueBlood Steakhouse is booked separately.", // CV-55
          ],
          note: "General Admission is for a date and time, bought online.", // CV-31, its first sentence
          photo: PH.ticketGa,
          where: "ga-card",
        },
        {
          id: "holiday",
          title: "Christmas at the Castle", // CV-40
          when: "Select dates, December 4, 2026 to January 2, 2027, 9:30 am to 5 pm, last admission 4:30 pm.", // CV-41
          gets: [
            "A 20 foot tree in the Great Hall, eight designer trees, live performances, and Santa until December 24.", // CV-42
            "Kids can meet Santa and his elves, and send letters to the North Pole. Santa is here 10:30 am to 4 pm.", // NEW, /project/christmas-at-the-castle/
          ],
          not: [
            "Holiday Lights in the gardens. Add it at checkout, for the same date, after 5:30 pm.", // NEW, same page: "unless upgrade is added", "valid on the same date, after 5:30pm"
          ],
          note: "Tickets are for the date and time shown, exchange only.", // CV-46 (Sage: the source says it of Christmas tickets)
          photo: PH.ticketChristmas,
          where: "holiday",
          holiday: true,
        },
        {
          id: "lights",
          title: "Holiday Lights", // CV-43
          when: "Select dates, December 4, 2026 to January 2, 2027, 5 pm to 10 pm, last admission 9 pm.", // CV-44
          gets: [
            "Illuminated gardens and tunnels, about 2 km on foot, mostly outdoors.", // CV-45
            "Carolers, Christmas short films, and Santa until December 24, 5:30 pm to 10 pm.", // NEW, /project/christmas-at-the-castle/
          ],
          not: ["No tour inside the castle.", "Strollers are not permitted."], // CV-45
          note: "Entrance at Davenport and Walmer.", // CV-45
          photo: PH.ticketLights,
          where: "lights",
          holiday: true,
          dark: true,
        },
      ],
    },
    // 9 Nov: What to see, one section in walking order (merges the mosaic and the tabs, which repeated each other).
    tour: {
      heading: "What to see", // CV-20
      portrait: PH.sirHenry,
      intro: [
        "Sir Henry Pellatt's castle was completed in 1914, with 98 rooms. He and Lady Mary Pellatt lived here less than ten years before financial trouble forced him to leave.", // NEW, R1 (/experience-the-castle/, /history/)
        "Secret passages, and rooms with period furnishings, designed by architect EJ Lennox.", // CV-21
        // 8 Nov: the walking route line is off. No source gives the route (the venue's floor maps are broken; Chloe, ROUND1).
      ],
      // Two rooms no source names: shown without a name, with the castle-wide ruled line (CV-21) when enlarged.
      introPhotos: [
        { ...PH.goldRoom, desc: "Secret passages, and rooms with period furnishings, designed by architect EJ Lennox." },
        { ...PH.drawingRoom, desc: "Secret passages, and rooms with period furnishings, designed by architect EJ Lennox." },
      ],
      stops: [
        stop("great-hall", "Main floor", "Great Hall", "A 60 ft oak beamed ceiling and a 40 ft bay window. Sir Henry never finished it; the work was taken up in the late 1920s, when the castle was briefly a hotel. At Christmas, the 20 foot tree stands here.", [PH.greatHall6, PH.greatHall2]), // CV-22, R2
        stop("library", "Main floor", "Library", "A long panelled room with the original herringbone oak floors, crystal chandeliers and bookshelves.", [PH.library5, PH.library6]), // R3
        stop("conservatory", "Main floor", "Conservatory", "A bright room of windows over the gardens, under an Italian stained glass dome, with a wrought iron fountain and a rose marble floor.", [PH.dome]), // R4
        stop("family", "Main and second floors", "Sir Henry's rooms", "Original early 20th century living quarters, with period furnishings: Sir Henry's study and suite, the Windsor Room and the Round Room.", [PH.henryStudy, PH.henrySuite, PH.windsor, PH.roundRoom]), // R6, R8, R9 (names only)
        stop("qor", "Third floor", "Queen's Own Rifles museum", "The Queen's Own Rifles of Canada Regimental Museum fills much of the third floor. Sir Henry rose from private to command the regiment, from 1901 to 1912. Included with General Admission.", [PH.qorMuseum]), // R10; photo 28 Nov 2026, casaloma.ca/exhibits
        stop("intelligence", "Third floor", "2 Intelligence and Camp X", "In the Austin Room: uniforms, photographs, tools and spy gear, from combat knives to suitcase radio sets. In the Second World War, the castle was home to Station M, a secret workshop that made gadgets for the SOE and Camp X.", [PH.intelligence]), // R11, R12 (Station M only)
        stop("group-of-seven", "Third floor", "Group of Seven collection", "Artwork by members of the Group of Seven, active from 1920 to 1933.", [PH.groupOfSeven]), // R13
        stop("towers", "Towers", "Norman and Scottish Towers", "Spiral stairs climb to the two towers, with views over the city. The Scottish Tower closes at 3 pm Wednesday to Friday and 1 pm on weekends. The Norman Tower stays open.", [PH.towerStair, PH.spiral, PH.towerOut]), // R14, CV-23, CV-52
        stop("hollywood", "Basement", "Hollywood Film Gallery", "A look behind the scenes at the films and television shows shot at the castle over more than 30 years.", [PH.hollywood]), // R16, no titles
        stop("tunnel", "Below ground", "The tunnel", "An 800 ft tunnel, 18 ft under Austin Terrace, leads to the stables. Its Dark Side of Toronto exhibit tells the city's darker days in archival photographs: Prohibition, the Depression, the Great Toronto Fire and Toronto's first plane crash.", [PH.tunnel1, PH.tunnel2]), // CV-24, R18
        stop("stables", "Stables", "Stables and antique cars", "The garage and carriage room show vintage cars from the early 1900s: two 1910 Maxwell Model Q, a 1922 Ford Model T Woody, a 1924-1925 Ford Model T Touring and a 1929 Ford Model A.", [PH.stables, PH.maxwell, PH.maxwell2]), // CV-25, R19
        stop("backstage", "Stables", "Backstage Celebrity Gallery", "Upstairs in the stables: life-like silicone figures from films and events held at the castle.", [PH.backstage]), // R20, no names
      ],
    },
    // 9 Nov: the mosaic (V2) and the room tabs (V4, V5) are merged into `tour` above. The Powering Progress tile is off
    // (Sage R15: "Now until March 1st", most likely 1 Mar 2026).
    // V3. Christmas at the Castle and Holiday Lights: words only (8 Nov: the diner photo is off; no venue photo of the 2026 decor).
    // V6. The venue's own film, 41 s, 1280 by 720, 12.9 MB, from the old casaloma.ca (photos\film\). Tap to play, muted;
    // nothing but the poster (its frame at 1.7 s) loads before the tap. sources.csv: "Stays out of every build until Roy and
    // Liberty say yes": ship false takes it off the page. 8 Nov: off; the mp4 and poster moved out of public\ to
    // photos\film\off-host\. Back only after the written yes and a frame-by-frame read.
    film: { ship: false, src: "/venues/casaloma/film/casa-loma-film.mp4", poster: `${P}/film-poster.jpg`, width: 1280, height: 720, label: "Casa Loma", bytes: 12963725 },
    expectPhoto: PH.visitors,
    herePhoto: PH.castleFront,
    // V11. CV-64 in its own four sentences, word for word, then NEW lines marked below, then CV-65.
    access: {
      heading: "Accessibility",
      lines: [
        "The main door is wheelchair accessible with both doors open, with a ramp and a drop-off in the East lot.", // CV-64
        "Exhibit rooms on floors 1 to 3 are accessible, except the Queen's Own Rifles Room, Pellatt Room and Servant's Room.", // CV-64
        "One small staff-operated heritage elevator serves the basement, second and third floors.", // CV-64
        "Towers are spiral stairs only, and the tunnel to the stables has stairs.", // CV-64
        // NEW, 8 Nov, for Ines: facts.md, "Accessibility, NEW detail".
        "Two accessible parking spots, in the West lot. Accessible washrooms on the main floor.",
        "The audio guide has visual descriptions. Transcripts and large print on request.",
        "Service animals with a vest or documentation.",
        // CV-65
        ["Guest Services: ", { text: "416-923-1171", href: "tel:+14169231171", cta: "visit-access-call" }, ", ", { text: "info@casaloma.ca", href: "mailto:info@casaloma.ca", ctaId: "visit-access-email" }, "."],
      ],
    },
    // V12. Card titles are names; lines are ruled, except the escape game names (NEW, facts.md "Escape games").
    more: [
      {
        title: "Liberty Cafe",
        photo: PH.libertyCafe,
        // 28 Nov 2026, the user: shorter. CV-54 cut down, no new facts; CV-55 (BlueBlood) dropped here, it stays on the
        // General Admission card. For Ines: this card no longer reads word for word as RULED COPY.
        lines: ["On the lower level, 10 am to 4 pm, with admission. No outside food or drink."], // from CV-54
      },
      {
        title: "Escape games",
        // 28 Nov 2026: the dark tunnel, sharp (the spiral was 427 px wide). casaloma.ca's own escape images are illustrated
        // posters with partner logos, so not used.
        photo: PH.tunnel2,
        // NEW, 8 Nov, for Ines: the five names in facts.md, "Escape games, separate tickets". CV-33 stays in the list above.
        lines: ["Murdoch Mysteries, Escape From the Tower, King of the Bootleggers, Station M and The Dragon's Song."],
      },
      {
        title: "Tours and groups",
        photo: PH.corridor,
        lines: [
          "Guided history tours are at an added fee, subject to availability.", // CV-32
          // CV-34, the same links and ids it had in the list
          ["Group rates: ", { text: "647-725-1822", href: "tel:+16477251822", cta: "visit-group-rates-call" }, ", ", { text: "info@casaloma.ca", href: "mailto:info@casaloma.ca", ctaId: "visit-group-email" }, "."],
        ],
      },
    ],
    closingPhoto: PH.castleDusk,
  },

  events: {
    title: "Casa Loma | Private and Corporate Events", // CE-50
    description: "Private and corporate events at Casa Loma. Library: 210 seated, 250 cocktail. Conservatory: 80 seated, 150 cocktail. Check your date and room.", // CE-51
    photo: { src: `${P}/events-library.jpg`, alt: "The Library at Casa Loma, set with round tables under crystal chandeliers", width: 2400, height: 1350 },
    photoPhone: { src: `${P}/events-library-phone.jpg`, alt: "The Library at Casa Loma, set with round tables under crystal chandeliers", width: 1100, height: 1326 },
    domePhoto: { src: `${P}/conservatory-dome.jpg`, alt: "The Conservatory's stained glass dome by daylight", width: 1400, height: 787 },
    numbers: [
      { room: "Library:", seated: "210", cocktail: "250" }, // CE-2
      { room: "Conservatory:", seated: "80", cocktail: "150" }, // CE-3
    ],
    support: "A castle completed in 1914, in midtown Toronto.", // CE-4
    action: "Check Your Date and Room", // CE-5
    writeTo: { before: "Or write to ", email: "events@casaloma.ca" }, // CE-6
    rows: {
      default: { h1: "Casa Loma Private and Corporate Events" }, // CE-1
      "private-events": { h1: "Casa Loma Private Events" }, // CE-7
      "event-space": { h1: "Casa Loma Event Spaces" }, // CE-8
    },
    spaces: {
      heading: "The spaces", // CE-20
      intro: "A castle of 98 rooms, designed by EJ Lennox. Two event spaces on the main floor, and a pavilion in summer.", // CE-21
      columns: { space: "Space", size: "Size, long x wide", seated: "Seated", cocktail: "Cocktail", theatre: "Theatre", what: "What it is" },
      list: [
        {
          name: "Library",
          size: "80 x 39 ft",
          seated: "210",
          cocktail: "250",
          theatre: "204, with riser, podium and TV screen",
          what: "Rich wood, herringbone oak floors, crystal chandeliers, antique panels and bookshelves. For receptions and dinners.",
        }, // CE-22
        {
          name: "Conservatory",
          size: "40 x 36 ft",
          seated: "80",
          cocktail: "150",
          theatre: "",
          what: "Elaborate plaster ceilings, a stained glass dome, a wrought iron fountain, a rose marble floor and garden windows. Its daylight suits daytime meetings and luncheons.",
        }, // CE-23
        { name: "Glass Pavilion + Gardens", size: "48 x 65 ft", seated: "220", cocktail: "300", theatre: "", what: "Summer only, late May to mid-September. Fully enclosed, on the lower terrace." }, // CE-24
        { name: "East Terrace", size: "", seated: "", cocktail: "200", theatre: "", what: "Ask us which dates it is open for events." }, // CE-25
        { name: "Entire facility", size: "", seated: "", cocktail: "1,500, set-up not stated", theatre: "", what: "" }, // CE-26
      ],
      note: "Capacities are maximums from the 2026 packages. Sizes are from the 2024-25 package; theatre from the site's floor plan.", // CE-27
      together: "The Library and the Conservatory work together: a presentation in one, a reception in the other.", // CE-28
    },
    theEvent: {
      heading: "For conferences, galas and product launches", // CE-30
      lines: [
        "Also client appreciation events and executive meetings.", // CE-31
        "The package lists Wi-Fi, audio and visual production and customized lighting.", // CE-32
        "Also executive chef menus, bar packages, cameo leather chairs, fine china, Smart Serve staff and an on-site coordinator.", // CE-33
        "Paid parking on the grounds, valet on request. The main door is wheelchair accessible, with accessible washrooms on the main floor.", // CE-34
      ],
      // CE-35. facts.md: the 2026 package, no prices. Read 7 Nov: 200, application/pdf, 12,896,334 bytes.
      packageLink: {
        label: "View the Corporate Package (PDF, 12.9 MB)",
        href: "https://cdn.loadprotocol.com/liberty-group/Corporate%20Package%202026-%20digital-compressed%C2%A0(1).pdf",
      },
      // CE-36: built in, off. Ines: it ships only after Sage files the row in this venue's ledger and flips SITE4.
      groupLine: { text: "Corporate event menus from the group behind Michelin-starred Don Alfonso 1890 and DaNico.", ship: false },
      // 8 Nov: an evening event, a lit stage, a long dinner set. None repeats a space band. No room name where the site gives none.
      // 9 Nov: the evening event moved to the Conservatory gallery; a reception with no room name in its place. They enlarge.
      // 8 Nov: event-reception is off (a branded drinks sign); the evening event is back in its place, with no room name.
      photos: [PH.gardensEveningEvent, PH.stageLit, PH.dinnerSet], // beside CE-31, CE-32, CE-33 (28 Nov: gardens event for corporate-party)
    },
    panelPhoto: PH.dome,
    // 9 Nov (Roy): what each space suits, under its name. NEW lines for Quill and Ines, each from the venue's own words
    // (Sage, event-rooms-research.md): Library, CP 2026 p.4 "receptions and dinners" and the floor plan "Library Theatre _
    // Presentation"; Conservatory, CP p.4 "ideal for daytime meetings or luncheons, transforming seamlessly into a
    // sophisticated space for evening networking and celebrations"; Pavilion, casaloma.ca "Dine and dance under the stars and
    // under the Castle", the plan "Reception with Dance Floor", "both the castle and the cityscape become a back drop";
    // Terrace, CP p.4 "perfect for cocktail receptions and client entertainment", "breathtaking views of downtown Toronto".
    bestForLabel: "Best for", // NEW label
    // 8 Nov, Sally's E2 to E5; 9 Nov: one gallery per space, independent (Roy). Each band is its own lightbox group: the
    // arrows never run into the next space. Three photos show; the rest open from the third.
    bands: [
      // 8 Nov: photos showing a third party's brand name are off: library-reception, pavilion-reception, pavilion-bar and
      // pavilion-dusk (World Class), pavilion-concert (Rock Symphony on the screen), gardens-runway (a name on the tent),
      // event-reception (a branded drinks sign). The files stay in photos\ for Ines.
      { id: "library", big: "210", bigLabel: "seated", bestFor: "Receptions, dinners and presentations.", photos: [{ ...PH.libraryCorporate, desc: "Set for a panel, with a stage, armchairs and two screens." }, PH.libraryBanquet, { ...PH.library5, desc: "Empty, with its panelled walls and herringbone floor." }, { ...PH.library6, desc: "The bookcases." }] },
      // corporate-party: the Conservatory by look (stained glass dome, arched windows; Sage, sources.csv corporate-50).
      { id: "conservatory", big: "80", bigLabel: "seated", bestFor: "Daytime meetings and luncheons, then evening networking and celebrations.", photos: [PH.conservatoryReception, PH.conservatoryRounds, { ...PH.dome, desc: "The stained glass dome by daylight." }, { ...PH.conservatoryDay, desc: "By day, set with round tables." }] },
      { id: "pavilion", big: "220", bigLabel: "seated", bestFor: "Summer receptions and dinners with a dance floor, the castle and the skyline behind.", season: "Summer only", photos: [{ ...PH.pavilion, desc: "Lit at dusk, on the lower terrace." }, PH.gardensEvening, PH.gardensCastle] },
      { id: "terrace", big: "200", bigLabel: "cocktail", bestFor: "Cocktail receptions and client entertainment, with views of downtown Toronto.", photos: [PH.terrace, PH.terraceDusk] },
    ],
    closingPhoto: PH.castleDusk,
  },

  enquiry: {
    leadIn: "Send your date, start time and guest count. Tours on request.", // CE-40
    notice: {
      // CE-N1
      text: "We use the details you send here to reply to your enquiry and plan your event with you. Tripleseat, the events system we use, receives and keeps them for Casa Loma and may store them in the United States. If you came from an ad, its click id is saved with your enquiry.",
      link: "How we handle your details",
    },
    // CE-N2 goes with the promotional emails box, which this build hides (Ines, "Around the words").
    newsletterLine: "",
    companyHelper: "Personal is fine", // CE-41
    // CE-42
    thanks: { heading: "Thank you, we have your request.", line: "Your preferred date is not guaranteed until our team confirms it." },
    referralPreset: "Search Engine",
  },

  privacyLabel: "Privacy",
  notFound: { visit: "Tour a Castle in Toronto", events: "Casa Loma Private and Corporate Events" },
};
