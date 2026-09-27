"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

/**
 * Ad consent store
 *
 * Kept deliberately dependency-free (no CMP library) so it stays consistent with
 * the rest of the app, which has no analytics/CMP package installed.
 *
 * The chosen value is persisted in localStorage and broadcast over a window event
 * so that <AdScripts /> can mount/unmount the ad tags without a full reload.
 */

export const CONSENT_KEY = "lv_ad_consent";
export const CONSENT_EVENT = "lv:consent-change";

export type ConsentValue = "granted" | "denied";

export function readConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    return stored === "granted" || stored === "denied" ? stored : null;
  } catch {
    // Safari private mode / storage disabled — treat as "not yet decided".
    return null;
  }
}

export function writeConsent(value: ConsentValue) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Non-fatal: the choice still applies for the current page view.
  }
  window.dispatchEvent(new CustomEvent<ConsentValue>(CONSENT_EVENT, { detail: value }));
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onStoreChange);
  // Covers the case where the visitor's choice changes in another tab.
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

/**
 * Reads the current consent choice as an external store.
 *
 * `getServerSnapshot` returns null so the server-rendered markup always assumes
 * "not yet decided"; the real value is picked up on hydration. That keeps the
 * first client render identical to the server output (no hydration mismatch)
 * while still letting a returning visitor's stored choice take effect.
 */
export function useAdConsent(): ConsentValue | null {
  return useSyncExternalStore(subscribe, readConsent, () => null);
}

export default function AdConsent() {
  const consent = useAdConsent();
  // The footer "Cookie settings" button re-opens the prompt even after a choice
  // has already been recorded.
  const [reopened, setReopened] = useState(false);

  // Any element carrying data-cookie-settings reopens this prompt from the footer.
  useEffect(() => {
    const onOpen = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest?.("[data-cookie-settings]")) setReopened(true);
    };
    document.addEventListener("click", onOpen);
    return () => document.removeEventListener("click", onOpen);
  }, []);

  // Allow the Escape key to dismiss without recording a choice.
  const onKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key === "Escape") setReopened(false);
  }, []);

  const decide = useCallback((value: ConsentValue) => {
    writeConsent(value);
    setReopened(false);
  }, []);

  const open = reopened || consent === null;

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie and advertising consent"
      onKeyDown={onKeyDown}
      className="fixed inset-x-0 bottom-0 z-[10003] flex justify-center px-3 pb-3 sm:px-6 sm:pb-6"
    >
      <div className="w-full max-w-3xl rounded-3xl border border-white/10 bg-[#050816]/95 p-5 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-6">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pink-500/15 text-pink-300"
          >
            <Cookie className="h-5 w-5" />
          </span>

          <div className="min-w-0 flex-1">
            <h2 className="text-base font-bold text-white sm:text-lg">
              We use cookies and advertising partners
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-white/70">
              LoveVerse is free to use, and advertising pays for the hosting. We and
              our partners (including Google AdSense and Monetag) use cookies to serve
              ads and measure how they perform. You can read the details in our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-pink-300 underline underline-offset-2 hover:text-pink-200"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => decide("denied")}
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => decide("granted")}
            className="rounded-full bg-gradient-to-r from-[#ff2f7b] to-[#8b1538] px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}