// /privacy, linked from every route. The source build's page with its enquiry section on, in Casa Loma's name and address,
// using events@casaloma.ca until a phone is picked. No table bookings here, so those lines are gone; TicketWeb's line added,
// as Ines ruled (copy.md, RULED COPY, "Around the words"). Also out, as on Liberty Grand, so the page says what happens: the
// newsletter wording (that box is hidden), the hidden rows, and the Tripleseat reference number (form 546 passes no lead id to
// the page). The lines this changed are listed for Ines in DEPLOY.md. Every venue value comes from the venue file.

import type { Metadata } from "next";
import { SiteFooter } from "@/components/parts";
import { addressLine, venue } from "@/content/venue";

export const dynamic = "force-static";
export const metadata: Metadata = {
  title: `${venue.name} | Privacy`,
  description: `How ${venue.name} uses cookies and the information these pages collect, for tickets and enquiries.`,
  robots: { index: false, follow: true },
};

/** The date this page's wording was last changed (also the record of which wording was live). */
const UPDATED = "7 November 2026";
const EMAIL = venue.events.writeTo.email;

export default function PrivacyPage() {
  return (
    <>
      <main className="cl-wrap cl-doc">
        <a href="/visit" className="cl-doc-logo" aria-label={venue.name}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a small prepared wordmark */}
          <img className="cl-logo" src={venue.brand.logoBlack} alt="" width={venue.brand.logoWidth} height={venue.brand.logoHeight} />
        </a>
        <h1>Privacy on this page</h1>
        <p>
          This page is run for {venue.name}, {venue.group}, {addressLine}. It explains what the page records when you visit, why, and how to say no.
        </p>

        <h2>What the page records</h2>
        <ul>
          <li>Cookies and similar tools record how the page is used: the buttons you tap.</li>
          <li>If you arrive from an ad, the ad click id that Google adds to the page address, so we can tell which ads lead to ticket clicks, calls and enquiries.</li>
          <li>That a Buy Tickets button or a phone number was tapped.</li>
          <li>That an event enquiry was sent.</li>
        </ul>
        <p>The enquiry form asks for your details. Below is where they go.</p>

        <h2>The services involved</h2>
        <ul>
          <li>Google Tag Manager, which loads the measurement tools below.</li>
          <li>Google Ads, to measure which ads lead to ticket clicks, calls and event enquiries.</li>
          <li>TicketWeb, when you buy tickets: you leave this page, and your details go to TicketWeb under its own privacy policy.</li>
          <li>
            Tripleseat, when you send an event enquiry, and Google reCAPTCHA, its spam check: see{" "}
            <a className="cl-link" href="#enquiries">
              If you send an event enquiry
            </a>
            .
          </li>
        </ul>
        <p>
          How Google uses this information:{" "}
          <a className="cl-link" href="https://policies.google.com/technologies/partner-sites" rel="noopener">
            policies.google.com
          </a>
          .
        </p>

        <section aria-labelledby="enquiries">
          <h2 id="enquiries">If you send an event enquiry</h2>
          <p>
            <strong>What you give us.</strong> Your name, email address and phone number, and your event details: date, start time, number of guests and
            the kind of event.
          </p>
          <p>
            <strong>Why.</strong> To reply to your enquiry, plan and quote your event, and follow up with you about it.
          </p>
          <p>
            <strong>Who receives it.</strong> {venue.name} and its events team at {venue.group}. Tripleseat, the events booking system we use, receives and stores your
            enquiry for us as our service provider. Tripleseat is based in the United States, so your details may be stored and processed there, where courts and
            authorities may be able to see them under US law.{" "}
            <a className="cl-link" href="https://www.tripleseat.com/privacy-policy/" rel="noopener">
              Tripleseat&apos;s privacy policy
            </a>
          </p>
          <p>
            <strong>Spam check.</strong> The form uses Google reCAPTCHA to check that a person, not a program, is sending it. reCAPTCHA collects information about your
            device and browser and may use Google cookies. Google&apos;s{" "}
            <a className="cl-link" href="https://policies.google.com/privacy" rel="noopener">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a className="cl-link" href="https://policies.google.com/terms" rel="noopener">
              Terms of Service
            </a>{" "}
            apply.
          </p>
          <p>
            <strong>What we measure.</strong> If you came from an ad, the ad&apos;s click id and campaign tags from the page address are saved with your enquiry, so we
            can tell which ads lead to events. When the form is sent, Google Ads is told that an enquiry was sent, and may receive its Tripleseat reference number. Your name, email, phone number and event details are never sent to Google.
          </p>
          <p>
            <strong>Your choices.</strong> You can write to our events team at{" "}
            <a className="cl-link" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>{" "}
            instead of using the form. You can ask to see, correct or delete your enquiry, or stop our emails, at any time: write to {EMAIL} or to {venue.name},{" "}
            {addressLine}. You can unsubscribe from any email we send.
          </p>
          <p>
            <strong>Concerns.</strong> If we have not resolved a privacy concern, you can contact the Office of the Privacy Commissioner of Canada at{" "}
            <a className="cl-link" href="https://www.priv.gc.ca" rel="noopener">
              priv.gc.ca
            </a>
            .
          </p>
        </section>

        <h2>How to say no</h2>
        <ul>
          <li>Block or delete cookies in your browser settings.</li>
          <li>
            Turn off personalised ads in{" "}
            <a className="cl-link" href="https://myadcenter.google.com/" rel="noopener">
              My Ad Center
            </a>
            .
          </li>
        </ul>

        <h2>Questions</h2>
        <p>
          Write to{" "}
          <a className="cl-link" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>{" "}
          or to {venue.name}, {addressLine}.
        </p>
        <p>Last updated: {UPDATED}.</p>
        <p>
          <a className="cl-link cl-tap" href="/visit">
            {venue.notFound.visit}
          </a>
        </p>
        <p>
          <a className="cl-link cl-tap" href="/events">
            {venue.notFound.events}
          </a>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
