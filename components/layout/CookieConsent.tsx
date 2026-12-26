"use client";

import { Cookie } from "lucide-react";
import { useEffect, useState, type ComponentProps } from "react";
import { Button } from "@/components/ui/Button";
import { CONSENT_KEY, CONSENT_NOTICE_ATTR, readStorage, writeStorage, type Consent } from "@/lib/visit";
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

  // Count real visits only: a production build opened on localhost or any
  // other host keeps the choice but never contacts Google.
  if (window.location.origin !== process.env.NEXT_PUBLIC_SITE_URL) return;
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

function useHydratedControl() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}

/** Arm only the tiny control, rather than rerendering the whole notice. */
function ConsentAction(props: ComponentProps<typeof Button>) {
  const ready = useHydratedControl();
  return <Button {...props} disabled={!ready || props.disabled} />;
}

function ConsentSettings({ expanded, ...props }: ComponentProps<"button"> & { expanded: boolean }) {
  const ready = useHydratedControl();
  return <button {...props} disabled={!ready} aria-expanded={ready ? expanded : undefined} />;
}

export function CookieConsent({ measurementId }: { measurementId: string }) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const saved = readStorage(CONSENT_KEY);
    if (saved === "accepted" || saved === "declined") {
      applyChoice(measurementId, saved);
      document.documentElement.removeAttribute(CONSENT_NOTICE_ATTR);
      setOpen(false);
    } else {
      document.documentElement.setAttribute(CONSENT_NOTICE_ATTR, "");
    }
    const syncChoice = (event: StorageEvent) => {
      if (event.key !== CONSENT_KEY) return;
      if (event.newValue === "accepted" || event.newValue === "declined") {
        applyChoice(measurementId, event.newValue);
        document.documentElement.removeAttribute(CONSENT_NOTICE_ATTR);
        setOpen(false);
      }
    };
    window.addEventListener("storage", syncChoice);
    return () => {
      window.removeEventListener("storage", syncChoice);
    };
  }, [measurementId]);

  const choose = (value: Consent) => {
    writeStorage(CONSENT_KEY, value);
    applyChoice(measurementId, value);
    document.documentElement.removeAttribute(CONSENT_NOTICE_ATTR);
    setOpen(false);
  };

  return (
    <>
      <ConsentSettings
        type="button"
        expanded={open}
        aria-controls="cookie-notice"
        onClick={() => {
          document.documentElement.toggleAttribute(CONSENT_NOTICE_ATTR, !open);
          setOpen(!open);
        }}
        className="transition-colors duration-200 hover:text-white"
      >
        Cookie settings
      </ConsentSettings>
      {open && (
        <section
          id="cookie-notice"
          aria-labelledby="cookie-title"
          aria-describedby="cookie-body"
          className="fixed bottom-4 left-4 right-4 z-[80] rounded-[var(--radius-lg)] border border-ink-200 bg-white p-5 shadow-[0_24px_60px_-20px_rgba(13,12,21,0.35)] sm:bottom-6 sm:left-6 sm:right-auto sm:w-[25rem] sm:p-6"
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
                <a href="/privacy" className="font-medium text-ink-900 underline underline-offset-2">
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <ConsentAction variant="secondary" className="w-full" onClick={() => choose("declined")}>
              Decline
            </ConsentAction>
            <ConsentAction className="w-full" onClick={() => choose("accepted")}>
              Allow analytics
            </ConsentAction>
          </div>
        </section>
      )}
    </>
  );
}
