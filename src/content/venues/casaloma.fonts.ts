// Casa Loma's faces, from the site's own (theme.md, design.md): Cormorant Garamond for display, regular weight, capitals
// for the main line; Merriweather for body, labels and form fields. Open licence, self-hosted by next/font: the browser
// never calls Google for them.

import { Cormorant_Garamond, Merriweather } from "next/font/google";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-venue-display",
  preload: true,
});

const text = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  variable: "--font-venue-text",
  preload: true,
});

export const fontVariables = `${display.variable} ${text.variable}`;
