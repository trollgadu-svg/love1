"use client";

import { useEffect, useSyncExternalStore } from "react";
import Script from "next/script";
import Link from "next/link";

const storageKey = "loveverse-analytics-consent-v1";
const changeEvent = "loveverse-consent-change";
const measurementId = "G-EHG2B1TK40";

function getConsent() {
  try {
    const value = localStorage.getItem(storageKey);
    return value === "accepted" || value === "declined" ? value : "unknown";
  } catch { return "unknown"; }
}
function subscribe(listener: () => void) {
  window.addEventListener(changeEvent, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(changeEvent, listener);
    window.removeEventListener("storage", listener);
  };
}
function clearAnalyticsCookies() {
  const host = window.location.hostname;
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_")) {
      for (const domain of ["", host, host.replace(/^www\./, "")]) {
        document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
      }
    }
  }
}
function applyAnalyticsConsent(value: ReturnType<typeof getConsent>) {
  const analyticsWindow = window as unknown as {
    gtag?: (...args: unknown[]) => void;
  };
  analyticsWindow.gtag?.("consent", "update", {
    analytics_storage: value === "accepted" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  if (value !== "accepted") clearAnalyticsCookies();
}

export default function AnalyticsConsent() {
  const consent = useSyncExternalStore(subscribe, getConsent, () => "unknown");
  useEffect(() => {
    // Read storage to avoid applying a stale hydration snapshot. This also
    // updates Google when a choice changes in another tab.
    applyAnalyticsConsent(getConsent());
  }, [consent]);
  function choose(value: "accepted" | "declined") {
    try { localStorage.setItem(storageKey, value); }
    catch { return; } // Keep cookie storage denied if the choice cannot persist.
    // Tell Google before any subsequent navigation or event can occur.
    applyAnalyticsConsent(value);
    window.dispatchEvent(new Event(changeEvent));
  }
  return (
    <>
      <Script id="google-analytics-config" strategy="afterInteractive">
          {`window['ga-disable-${measurementId}'] = false;
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied'
            });
            try {
              if (localStorage.getItem('${storageKey}') === 'accepted') {
                gtag('consent', 'update', { analytics_storage: 'granted' });
              }
            } catch {}
            gtag('set', 'ads_data_redaction', true);
            gtag('js', new Date());
            gtag('config', '${measurementId}', { allow_google_signals: false, allow_ad_personalization_signals: false });`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      {consent === "unknown" ? (
        <section aria-label="Analytics preferences" className="fixed bottom-0 inset-x-0 z-[100] max-h-[50dvh] overflow-y-auto border-t border-gray-200 bg-white p-5 text-gray-900 shadow-lg">
          <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl text-sm">
              <p className="font-semibold">Your privacy choices</p>
              <p className="mt-1">We send limited cookieless usage signals to Google Analytics. Allow Analytics cookies for more detailed measurement? You can decline cookies and change your choice below. <Link className="underline" href="/privacy-policy">Privacy policy</Link></p>
            </div>
            <div className="flex shrink-0 gap-3">
              <button type="button" className="min-h-11 rounded-lg border border-gray-600 px-4 py-2 text-sm" onClick={() => choose("declined")}>Decline cookies</button>
              <button type="button" className="min-h-11 rounded-lg border border-gray-600 px-4 py-2 text-sm" onClick={() => choose("accepted")}>Allow analytics cookies</button>
            </div>
          </div>
        </section>
      ) : (
        <div className="bg-[#03050f] px-4 pb-4 text-center text-sm text-white">
          <button type="button" className="underline" onClick={() => choose(consent === "accepted" ? "declined" : "accepted")}>
            {consent === "accepted" ? "Turn off analytics cookies" : "Allow analytics cookies"}
          </button>
        </div>
      )}
    </>
  );
}
