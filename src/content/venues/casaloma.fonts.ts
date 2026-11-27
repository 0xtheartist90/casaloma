// Casa Loma's faces. Cormorant Garamond for display, regular weight, capitals for the main line (from the site's own).
// 28 Nov 2026 redesign: Manrope for body, labels, buttons and form fields, a clean modern sans beside the serif. Open
// licence, self-hosted by next/font: the browser never calls Google for them.

import { Cormorant_Garamond, Manrope } from "next/font/google";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-venue-display",
  preload: true,
});

const text = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-venue-text",
  preload: true,
});

export const fontVariables = `${display.variable} ${text.variable}`;
