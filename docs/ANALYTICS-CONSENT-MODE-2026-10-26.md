# Advanced Analytics consent mode - 2026-10-26

GA4 (`G-EHG2B1TK40`) loads once through the root layout for every route, including visits where the cookie choice is unknown or declined. Before any GA configuration or event, all four consent types default to denied. A saved acceptance updates only `analytics_storage` to granted before configuration.

| Cookie preference | Analytics storage | Measurement |
| --- | --- | --- |
| No choice yet | Denied | Limited cookieless signals |
| Declined | Denied | Limited cookieless signals |
| Accepted | Granted | Cookie-based Analytics measurement |

Advertising storage, advertising user data and ad personalization remain denied in all cases. Google Signals and ad personalization signals remain off. No custom persistent visitor identifier, URL passthrough or fingerprint is added. Automatic GA page views are retained; there is no additional manual page-view tracker.

A choice immediately sends Google's consent update before subsequent navigation. Revocation clears accessible GA cookies without reloading or blocking the tag, so cookieless measurement continues. Stored preferences and changes made in another tab are respected. If local storage is unavailable, cookie storage stays denied. The banner, privacy policy and FAQ now disclose that Google still receives limited data when cookies are declined. Cookieless is not data-free.

GA reporting limitation: cookieless pings do not provide a persistent identifier and cannot give an exact unique-user/session count. Behavioral modeling depends on Google's traffic/quality thresholds and the property's reporting settings. To see eligible modeled data, check GA Admin > Data display > Reporting identity > Blended. The documented eligibility criteria include 1,000 denied-storage events/day for at least 7 days and 1,000 granted-storage daily users on at least 7 of the previous 28 days; meeting these thresholds does not guarantee eligibility. No authenticated GA account settings were changed. This cannot recover historical visits or guarantee parity with GSC clicks.

Verification: start the local server, then run `node scripts/verify-analytics-consent.mjs` for deterministic frontend checks. Set `REAL_GA=1` to run with the real Google script; Google Analytics collection requests are intercepted in both modes to avoid adding verification traffic to the property. The checks cover ordering, unknown/declined visits, stored choices, acceptance, revocation, cross-tab changes and advertising denial. The real mode also checks for pre-acceptance cookieless requests and absence of GA cookies.

Sources:
- https://developers.google.com/tag-platform/security/guides/consent
- https://developers.google.com/tag-platform/security/concepts/consent-mode
- https://support.google.com/analytics/answer/11161109?hl=en

Local implementation only; deployment and verification of production reporting remain necessary.

Real-tag verification passed with 7 intercepted Analytics collection requests and no uncaught page errors. The default-denied, persisted-choice, revocation, cross-tab and advertising-denial checks passed.
TypeScript, targeted ESLint and git diff whitespace checks passed.
