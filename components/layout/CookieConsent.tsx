"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Cookie } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useIntroDone } from "@/lib/intro";
import { CONSENT_KEY, readStorage, writeStorage, type Consent } from "@/lib/visit";
import { EASE_OUT } from "@/lib/motion";

/* A beat after the loader clears, so the page lands before the notice does. */
const DELAY_MS = 700;
const consentDefaults = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
} as const;

declare global {
  interface Window {
    dataLayer?: unknown[];
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

function applyChoice(measurementId: string, choice: Consent) {
  window[`ga-disable-${measurementId}`] = choice === "declined";
  if (choice === "declined") {
    for (const name of ["_ga", `_ga_${measurementId.slice(2)}`]) {
      document.cookie = `${name}=; Max-Age=0; Path=/`;
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${window.location.hostname}`;
    }
    return;
  }

  if (document.getElementById("aarysoft-ga4")) return;
  const queue = (window.dataLayer ??= []);
  function gtag(..._args: unknown[]) {
    // gtag.js consumes the Arguments object used in Google's queue snippet.
    // eslint-disable-next-line prefer-rest-params
    queue.push(arguments);
  }
  gtag("consent", "default", consentDefaults);
  gtag("consent", "update", { analytics_storage: "granted" });
  gtag("js", new Date());
  gtag("config", measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const script = document.createElement("script");
  script.id = "aarysoft-ga4";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
}

export function CookieConsent({ measurementId }: { measurementId: string }) {
  const introDone = useIntroDone();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!introDone) return;
    const saved = readStorage(CONSENT_KEY);
    if (saved === "accepted" || saved === "declined") applyChoice(measurementId, saved);
    const timer = saved === "accepted" || saved === "declined" ? undefined : window.setTimeout(() => {
      const current = readStorage(CONSENT_KEY);
      if (current !== "accepted" && current !== "declined") setOpen(true);
    }, DELAY_MS);
    const syncChoice = (event: StorageEvent) => {
      if (event.key !== CONSENT_KEY) return;
      if (event.newValue === "accepted" || event.newValue === "declined") {
        applyChoice(measurementId, event.newValue);
        setOpen(false);
      }
    };
    window.addEventListener("storage", syncChoice);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("storage", syncChoice);
    };
  }, [introDone, measurementId]);

  const choose = (value: Consent) => {
    writeStorage(CONSENT_KEY, value);
    applyChoice(measurementId, value);
    setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="transition-colors duration-200 hover:text-white"
      >
        Cookie settings
      </button>
      <AnimatePresence>
      {open && (
        <motion.section
          aria-labelledby="cookie-title"
          aria-describedby="cookie-body"
          className="fixed bottom-4 left-4 right-4 z-[80] rounded-[var(--radius-lg)] border border-ink-200 bg-white p-5 shadow-[0_24px_60px_-20px_rgba(13,12,21,0.35)] sm:bottom-6 sm:left-6 sm:right-auto sm:w-[25rem] sm:p-6"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
              style={{ background: "var(--color-lavender-soft)" }}
            >
              <Cookie className="h-5 w-5 text-ink-900" strokeWidth={1.6} />
            </span>
            <div>
              <h2 id="cookie-title" className="text-lg font-semibold tracking-[-0.01em] text-ink-900">
                Analytics cookies
              </h2>
              <p id="cookie-body" className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-500">
                Allow Google Analytics cookies to help us understand how visitors use this site.
                You can change your choice under Cookie settings. Read our{" "}
                <Link href="/privacy" className="font-medium text-ink-900 underline underline-offset-2">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Button variant="secondary" className="w-full" onClick={() => choose("declined")}>
              Decline
            </Button>
            <Button className="w-full" onClick={() => choose("accepted")}>
              Allow analytics
            </Button>
          </div>
        </motion.section>
      )}
      </AnimatePresence>
    </>
  );
}
