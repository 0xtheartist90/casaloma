// The venue this build is for. next.config.ts points @venue/config at src/content/venues/<slug>.ts, so only that venue is
// in the build. Components read the venue through this module only, typed as VenueConfig, never a venue file directly.

import { config } from "@venue/config";
import type { EventsRow, VenueConfig, VisitRow } from "./venue-types";

export type { EventsRow, Line, LinePart, Photo, Pic, RoomTab, Space, SpaceBand, Stop, TicketCard, VenueConfig, VisitRow } from "./venue-types";

export const venue: VenueConfig = config;

/** The `?for=` values of each page (every row but the default). */
export const visitRowKeys = Object.keys(venue.visit.rows).filter((k) => k !== "default");
export const eventsRowKeys = Object.keys(venue.events.rows).filter((k) => k !== "default");

export const visitRow = (key: string): VisitRow => venue.visit.rows[key] ?? venue.visit.rows.default;
export const eventsRow = (key: string): EventsRow => venue.events.rows[key] ?? venue.events.rows.default;

/** "1 Austin Terrace, Toronto, ON M5R 1X8" */
export const addressLine = `${venue.address.street}, ${venue.address.city}, ${venue.address.region} ${venue.address.postalCode}`;

/** CV-40: the holiday lines come off after January 2, 2027. Static pages: it takes a rebuild after that date. */
export const showHoliday = () => new Date() <= new Date(`${venue.visit.holiday.until}T23:59:59-05:00`);
