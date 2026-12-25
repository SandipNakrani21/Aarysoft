/*
 * What this browser remembers about the visitor, kept in localStorage.
 *
 *  - `CONSENT_KEY`  the visitor's cookie choice, so the notice is asked once.
 *
 * Storage can be unavailable (private mode, blocked site data), so every read
 * and write is guarded; without it the site simply behaves as a first visit.
 */

export const CONSENT_KEY = "aarysoft-analytics-consent-v1";
export const CONSENT_NOTICE_ATTR = "data-consent-notice";
// Only controls the notice's initial visibility. It never enables analytics.
export const consentScript = `try{var c=localStorage.getItem("${CONSENT_KEY}");if(c!=="accepted"&&c!=="declined")document.documentElement.setAttribute("${CONSENT_NOTICE_ATTR}","")}catch(e){document.documentElement.setAttribute("${CONSENT_NOTICE_ATTR}","")}`;

export type Consent = "accepted" | "declined";

export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Nothing to do: the choice just won't persist past this page view.
  }
}
