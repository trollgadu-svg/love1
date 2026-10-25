# Homepage spacing and Analytics maintenance — 2026-10-26

The homepage used 80–128px of hero top padding even though the sticky navbar already occupies document space. Several section boundaries combined 112–144px padding on both sections with an additional 96px divider. Some sections also added 96–128px top margins.

Changes preserve existing content, metadata, routes and links:

- Hero top padding is now 32px on mobile, 40px on small screens and 48px on desktop. Its unnecessary viewport minimum height was removed.
- Main section padding is now 40/56/64px. Relationship hub subsection padding is 32/48px.
- Homepage dividers use 16/24px padding; dividers on other pages retain their original spacing.
- Removed the homepage spacer intended for a fixed navbar and the duplicate nested main landmark.

Analytics is mounted once in the root layout using measurement ID `G-EHG2B1TK40`, so nested routes inherit it. Advanced Consent Mode now loads GA for all visitors with Analytics storage denied by default. Unknown/declined visitors send limited cookieless signals; accepting cookies grants Analytics storage. Advertising consent stays denied. See `docs/ANALYTICS-CONSENT-MODE-2026-10-26.md`.

Browser checks using the real Google tag confirmed that automatic Enhanced Measurement sends initial and browser-history page views. Collection events can be delayed. Automatic page views are preserved; a manual tracker would risk counting visits twice.

GA Admin configuration to verify: Admin > Data streams > this web stream > Enhanced measurement > Page views > Advanced settings. **Page changes based on browser history events** should remain enabled for the existing automatic implementation. No authenticated GA/GSC account settings or reports were available to inspect or modify. The loaded tag's behavior was tested, rather than inferring private settings from source code.

A GSC click and a GA session/user are different metrics. Visitors who decline or ignore analytics, script blockers, repeated search clicks within a session, reporting time zones and reporting delays can create differences. Compare GSC **clicks** with GA **sessions** filtered to `google / organic`, using matching dates, hosts, page scope and time zones. The exact reported twofold gap cannot be attributed from frontend code alone, and historical missing events cannot be recovered by this change.

Verification script: `node scripts/verify-home-analytics.mjs` (start the local development server first; override `SITE_URL` if needed). It stubs the Analytics script download to avoid sending test traffic and make frontend checks independent of Google network delays. It checks consent and revocation, one GA configuration on homepage, privacy-policy and deep collection landings, one main landmark and mobile overflow. The real tag was tested separately in an isolated browser with collection requests intercepted; an initial and browser-history page view were observed. This does not verify report ingestion in the private GA account. Screenshots: `docs/home-desktop.png`, `docs/home-mobile.png`.

References:
- https://developers.google.com/analytics/devguides/collection/ga4/views
- https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console
- Installed Next.js docs: `node_modules/next/dist/docs/01-app/02-guides/scripts.md`, `third-party-libraries.md`, and the `use-pathname` / layout references.

These are local changes; deployment and observation of the production GA property are still required.

Validation: `next typegen` and `tsc --noEmit --incremental` passed after regenerating stale local route types. Targeted ESLint and `git diff --check` passed. Local browser verification uses Webpack because Turbopack encountered a Windows file-lock error.

Final browser check passed: homepage/privacy/deep collection GA configuration, consent and revocation, 48px desktop / 32px mobile hero padding, a single main landmark, and no horizontal overflow at 390px. No uncaught page errors were observed.
