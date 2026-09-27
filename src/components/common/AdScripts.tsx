"use client";

import Script from "next/script";
import { useAdConsent } from "./AdConsent";

/**
 * Third-party ad tags.
 *
 * These are rendered only after the visitor makes an advertising-consent choice
 * (see <AdConsent />). Nothing here is emitted into the server HTML, so no ad
 * vendor receives a request — and no cookies are set — before consent is given.
 *
 * Both tags must also be allowlisted in the Content-Security-Policy header in
 * next.config.ts, otherwise the browser blocks them at runtime.
 */
export default function AdScripts() {
  const consent = useAdConsent();

  if (consent !== "granted") return null;

  return (
    <>
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1455186152565324"
        strategy="afterInteractive"
        crossOrigin="anonymous"
      />

      <Script
        src="https://quge5.com/88/tag.min.js"
        data-zone="287991"
        strategy="afterInteractive"
        data-cfasync="false"
      />
    </>
  );
}