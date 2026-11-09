"use client";

// The enquiry form, #enquire. Tripleseat's ORIGINAL JS embed for dynamic form 546, drawn into a box React never renders
// into. Not a rebuilt form. The source build's pattern, with what a dynamic form changes (read from Tripleseat's script
// for 546 as text on 7 Nov 2026, never sent):
// - Its own script: /ts/dynamic_leads/ts_script.js with dynamic_lead_form_id, not /v1/leads/ts_script.js with lead_form_id.
// - Its own names: field names are form_data[...] and the click id is form_data[gclid]; the script fills the click id and
//   campaign fields from the address itself. We never touch them. The button is .tripleseat-dlf-submit, no #lead_submit.
// - THE HOOK DIFFERS: the script defines TS.custom_success_callback as a stub and never calls it. A send replaces the form
//   with #tsLeadSuccessMessage ("Request Received!"), or goes to redirect_url if the form has one set. So the sent signal
//   here is that element appearing. It carries no lead id. We still set the callback, in case Tripleseat wires it: the
//   push runs once either way. Unproven until a real send.
//
// Page-side only (Roy's form rule, 6 Nov 2026), never inside Tripleseat: the stylesheet hides the optional rows and the
// form's own headings; on drawing we preset the required "How did you hear about us?" to Search Engine (only if the form
// offers it; if not, the row stays visible), clear the Nature of this Event sample text (it names weddings, which are off
// this page), put CE-5 on Tripleseat's button and add the helper beside Company. Field order stays Tripleseat's. Its privacy
// box stays visible and unticked, never preset. The promotional emails box is hidden, never ticked. No code reads a filled
// field.
//
// Around it, ours only:
// - reCAPTCHA: the script's own document.write of Google's api.js is ignored on a page that has loaded, so we load api.js
//   ourselves, after the embed has written the form, because api.js draws every .g-recaptcha box present when it finishes
//   loading. Same fix as the source build (6 Nov 2026).
// - Success: the form fades out (200 ms), the panel eases to the thank-you's height while a check mark draws, then the
//   thank-you fades in; focus moves to its heading, never to a field. Reduced motion: it swaps at once.
// - Tracking: enquiry_form_ready once, when the drawn form first comes half into view; enquiry_form_start once, on the
//   first focus in a field (the listener reads only the tag name); tripleseat_enquiry once, on the sent signal. Nothing
//   writes the address bar or history.

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { venue } from "@/content/venue";
import { TS_KEY } from "@/lib/enquiry-mode";
import { prefersReducedMotion, scrollToTarget } from "@/lib/scroll";
import { pushEnquiryReady, pushEnquirySent, pushEnquiryStart } from "@/lib/tracking";

const TS_SCRIPT = "https://api.tripleseat.com/ts/dynamic_leads/ts_script.js";
const RECAPTCHA = "https://www.google.com/recaptcha/api.js";
/** Nothing drawn in this time: the panel says nothing new; the email line under it is the way through. */
const GIVE_UP_MS = 15_000;

type Phase = "waiting" | "loading" | "ready" | "sent" | "failed";

type TripleseatGlobal = {
  dlfPublic?: unknown;
  custom_success_callback?: (message: unknown, leadId: unknown) => void;
  enquiryHookSet?: boolean;
};

// Tripleseat's markup carries its own copy of Google's tag, which never runs, so a tag on the page proves nothing: only
// window.grecaptcha or our own earlier request counts.
let recaptchaAsked = false;

function loadRecaptcha() {
  if (recaptchaAsked || (window as unknown as { grecaptcha?: unknown }).grecaptcha) return;
  recaptchaAsked = true;
  const s = document.createElement("script");
  s.src = RECAPTCHA;
  s.async = true;
  s.defer = true;
  document.head.appendChild(s);
}

export function EnquiryForm({ pageVersion }: { pageVersion: string }) {
  const e = venue.enquiry;
  const formId = venue.tripleseat.formId;
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [phase, setPhase] = useState<Phase>("waiting");
  const [referralPreset, setReferralPreset] = useState(false);
  const phaseRef = useRef<Phase>("waiting");
  const fromHeight = useRef(0);
  const timers = useRef<number[]>([]);

  const toPhase = (p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  };

  useEffect(() => {
    const panel = panelRef.current;
    const mount = mountRef.current;
    if (!panel || !mount) return;
    const cleanups: (() => void)[] = [];
    let started = false;
    let alive = true;

    // ---------------------------------------------------------------------------------------- after the send
    const showSuccess = () => {
      if (!alive || phaseRef.current === "sent") return;
      fromHeight.current = bodyRef.current?.getBoundingClientRect().height ?? 0;
      const done = () => toPhase("sent");
      if (prefersReducedMotion() || typeof mount.animate !== "function") return done();
      const fade = mount.animate(
        [
          { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
          { opacity: 0, transform: "translateY(-8px)", filter: "blur(3px)" },
        ],
        { duration: 200, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" },
      );
      fade.finished.then(done, done);
    };

    // The script defines the callback when it runs and does not call it today; ours replaces the stub.
    const installHook = (): boolean => {
      const TS = (window as unknown as { TS?: TripleseatGlobal }).TS;
      if (!TS || !TS.dlfPublic) return false;
      if (TS.enquiryHookSet) return true;
      TS.enquiryHookSet = true;
      TS.custom_success_callback = function (_message: unknown, leadId: unknown) {
        // _message (Tripleseat's thank-you text) is never read, shown, stored or pushed.
        try {
          pushEnquirySent(leadId, pageVersion);
        } catch {}
        showSuccess();
      };
      return true;
    };

    // The real sent signal on this form: Tripleseat's success heading replaces the form.
    const sent = new MutationObserver(() => {
      if (!mount.querySelector("#tsLeadSuccessMessage")) return;
      sent.disconnect();
      try {
        pushEnquirySent(undefined, pageVersion);
      } catch {}
      showSuccess();
    });
    sent.observe(mount, { subtree: true, childList: true });
    cleanups.push(() => sent.disconnect());

    // ---------------------------------------------------------------------------------------- the two GA4 events
    const onFocus = (ev: FocusEvent) => {
      const t = ev.target as Element | null;
      if (t && mount.contains(t) && (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA")) pushEnquiryStart(pageVersion);
    };
    panel.addEventListener("focusin", onFocus);
    cleanups.push(() => panel.removeEventListener("focusin", onFocus));

    const watchReady = () => {
      const root = mount.querySelector("#dynamic_lead_form");
      if (!root || !("IntersectionObserver" in window)) return;
      const steps = Array.from({ length: 21 }, (_, i) => i / 20);
      const io = new IntersectionObserver(
        (entries) => {
          for (const en of entries) {
            const half = en.intersectionRatio >= 0.5 || (en.rootBounds ? en.intersectionRect.height >= en.rootBounds.height * 0.5 : false);
            if (en.isIntersecting && half) {
              pushEnquiryReady(pageVersion);
              io.disconnect();
            }
          }
        },
        { threshold: steps },
      );
      io.observe(root);
      cleanups.push(() => io.disconnect());
    };

    // ---------------------------------------------------------------------------------------- page-side changes
    const dress = () => {
      const form = mount.querySelector<HTMLFormElement>("#dynamic_lead_form");
      if (!form) return;

      const button = form.querySelector(".tripleseat-dlf-submit");
      if (button) button.textContent = venue.events.action;

      // Its sample text names weddings, which are off this page. The label stays.
      const nature = form.querySelector<HTMLInputElement>("#nature_of_event");
      if (nature) nature.placeholder = "";

      const company = form.querySelector('label[for="company"]');
      if (company && !company.querySelector(".cl-ts-helper")) {
        const helper = document.createElement("span");
        helper.className = "cl-ts-helper";
        helper.textContent = e.companyHelper;
        company.append(" ", helper);
      }

      // Only if this exact value exists in the form. Otherwise the row stays visible, and required.
      const referral = form.querySelector<HTMLSelectElement>("#form_data_referral_source_id");
      const wanted = referral && Array.from(referral.options).find((o) => o.text.trim() === e.referralPreset);
      if (referral && wanted) {
        referral.value = wanted.value;
        referral.dispatchEvent(new Event("change", { bubbles: true }));
        setReferralPreset(true);
      }
    };

    // ---------------------------------------------------------------------------------------- drawing the form
    const drawn = () => {
      if (!alive) return;
      dress();
      toPhase("ready");
      watchReady();
      let tries = 0;
      const poll = () => {
        if (!alive || installHook() || ++tries >= 40) return;
        timers.current.push(window.setTimeout(poll, 250));
      };
      poll();
    };
    const failed = () => {
      if (alive && phaseRef.current === "loading") toPhase("failed");
    };

    const load = () => {
      if (mount.childNodes.length) return;
      toPhase("loading");
      const giveUp = window.setTimeout(failed, GIVE_UP_MS);
      cleanups.push(() => window.clearTimeout(giveUp));
      const script = document.createElement("script");
      script.src = `${TS_SCRIPT}?dynamic_lead_form_id=${encodeURIComponent(formId)}&public_key=${encodeURIComponent(TS_KEY)}`;
      script.async = true;
      script.onload = () => {
        // The embed has written the form right after its script tag: now Google's api.js can draw the checkbox.
        if (mount.querySelector(".g-recaptcha")) loadRecaptcha();
        if (mount.querySelector("#dynamic_lead_form")) drawn();
        else failed();
      };
      script.onerror = failed;
      const link = document.createElement("a");
      link.id = "tripleseat_link";
      link.href = "https://www.tripleseat.com";
      link.textContent = "Private Event Software powered by Tripleseat";
      mount.append(script, link);
    };

    const start = () => {
      if (started || !alive) return;
      started = true;
      load();
    };

    // At once, after the hero photo.
    const img = document.querySelector<HTMLImageElement>(".cl-ehero-photo img");
    const go = () => window.setTimeout(start, 0);
    if (!img || img.complete) go();
    else {
      img.addEventListener("load", go, { once: true });
      img.addEventListener("error", go, { once: true });
      const cap = window.setTimeout(start, 2500);
      cleanups.push(() => {
        img.removeEventListener("load", go);
        img.removeEventListener("error", go);
        window.clearTimeout(cap);
      });
    }

    return () => {
      alive = false;
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
      cleanups.forEach((c) => c());
    };
  }, [e.companyHelper, e.referralPreset, formId, pageVersion]);

  // The thank-you: the panel eases from the form's height to its own, then focus moves to the heading.
  useLayoutEffect(() => {
    if (phase !== "sent") return;
    const body = bodyRef.current;
    const panel = panelRef.current;
    if (!body || !panel) return;
    const to = body.getBoundingClientRect().height;
    if (!prefersReducedMotion() && fromHeight.current > to && typeof body.animate === "function") {
      body.style.overflow = "hidden";
      const a = body.animate([{ height: `${fromHeight.current}px` }, { height: `${to}px` }], { duration: 520, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
      const end = () => {
        body.style.overflow = "";
      };
      a.finished.then(end, end);
    }
    headingRef.current?.focus({ preventScroll: true });
    const top = panel.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.7) scrollToTarget(panel);
  }, [phase]);

  return (
    <div
      id="enquire"
      ref={panelRef}
      className="cl-panel cl-ts"
      tabIndex={-1}
      role="region"
      aria-label={venue.events.action}
      aria-busy={phase === "loading" || undefined}
      data-state={phase}
      data-referral={referralPreset ? "preset" : undefined}
      data-clarity-mask="True"
      data-land="section"
    >
      <div className="cl-panel-in">
        <div className="cl-ts-head">
          <p className="cl-ts-lead">{e.leadIn}</p>
          <p className="cl-ts-notice">
            {e.notice.text}{" "}
            <a className="cl-link" href="/privacy#enquiries">
              {e.notice.link}
            </a>
          </p>
          {e.newsletterLine && <p className="cl-ts-notice">{e.newsletterLine}</p>}
        </div>
        <div className="cl-ts-body" ref={bodyRef}>
          {/* Tripleseat owns everything inside this box; React never renders into it. */}
          <div className="cl-ts-mount" ref={mountRef} />
          <div className="cl-ts-sent" role="status">
            {phase === "sent" && (
              <>
                <svg className="cl-ts-check" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false">
                  <circle cx="24" cy="24" r="22.5" />
                  <path d="M14.5 24.8 21 31.2 34 17.6" />
                </svg>
                <h3 className="cl-ts-sent-h" tabIndex={-1} ref={headingRef}>
                  {e.thanks.heading}
                </h3>
                <p className="cl-ts-sent-line">{e.thanks.line}</p>
              </>
            )}
          </div>
        </div>
        <p className="cl-ts-write">
          {venue.events.writeTo.before}
          <a className="cl-link" href={`mailto:${venue.events.writeTo.email}`} data-cta-id="events-email" data-cta-location="panel">
            {venue.events.writeTo.email}
          </a>
        </p>
      </div>
    </div>
  );
}
