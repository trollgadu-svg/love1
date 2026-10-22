# Trust-page review - October 23, 2026

Scope: `/contact`, `/about`, `/editorial-policy`, `/faq`, `/disclaimer`, and `/terms-and-conditions`. Existing URLs, canonical URLs, and indexing intent are preserved. Changes are local; no deployment or AdSense resubmission was performed.

## Corrections

| Page | Changes |
| --- | --- |
| Contact | Replaced nonexistent contact-form instructions with the existing support email; added correction-report details, privacy/story/service links, email-app fallback instructions, and a response-time estimate instead of a guarantee. Corrected blanket third-party privacy and content-sharing claims. Fixed the narrow-screen email button and muted text contrast. |
| About | Removed unsupported in-house staffing and specialist implications. Clarified the team byline, AI assistance, informational relationship content, free tools, practical limitations, and optional custom services. |
| Editorial policy | Described concrete source, attribution, AI, correction, and update standards without claiming universal professional review or a verified review schedule. Pointed story inquiries to the editorial submission guidelines and kept them distinct from custom surprise orders. Added direct correction and disclosure links. |
| FAQ | Aligned sharing permissions, quotation rights, privacy choices, editorial authorship, and support instructions. Added tool limitations and links to the relevant policies, story guidelines, and custom services. Improved the title and keyboard focus styling. |
| Disclaimer | Added practical limits for quiz scores, estimates, travel/gift details, and surprise outcomes. Reconciled update wording with the editorial policy; corrected the social title and update date. |
| Terms | Reconciled personal message adaptation, republication permissions, and third-party ownership. Added guidance to confirm optional service scope and commercial terms before ordering, and clarify permissions for submitted media. Corrected the social title and update date. |

All six route wrappers now use the layout's existing main landmark instead of nesting another main landmark. Existing internal navigation and footer policy links remain available. No owner identity, qualifications, mailing address, refund schedule, or business registration was invented.

## Verification

- Installed Next.js metadata documentation was consulted before edits.
- Targeted ESLint: all six source files have **zero errors and zero warnings**. Nine existing JSX escaping errors and five unused-code warnings were resolved. See `trust-pages/lint-validation.json`.
- Source diff whitespace check passed; the five referenced social-preview image files exist locally.
- While compiling the linked custom surprise directory, Next.js could not download its Cormorant Garamond Google Font and used the fallback font. This is recorded as a development network warning, not a claim of a warning-free production build.
- **18 browser cases passed**: all six routes at 320, 390, and 1280 pixels. Every case returned 200 with the expected canonical URL, one H1, no noindex directive, zero horizontal overflow, and no uncaught page errors during the check. FAQ open/close via Enter and category anchor targets passed at each width. All **12 unique internal destinations** linked from the six page bodies returned 200. See `trust-pages/runtime-validation.json`.
- Local Next.js development compilation was used; no new full production build was run for this change. Screenshots were inspected for Contact and FAQ at 390 pixels. A development-only hydration warning coincided with Playwright temporarily hiding an input caret for a screenshot; this audit does not claim that every console warning throughout the site has been eliminated.

## What still needs real-world confirmation

Support addresses and mailto links can be checked in source; mailbox access and actual reply times cannot be established by a browser audit. The owner must keep staffing, editorial workflows, commercial disclosures, and any service agreement accurate in practice. Optional service inquiries should establish price, deliverables, delivery/access arrangements, and revision/cancellation/refund terms before payment. This update does not create a payment or refund system.

Privacy and advertising configuration must reflect the services actually enabled at deployment. The existing analytics preference control is not an AdSense-certified consent platform. Advertising disclosures and any applicable advertising-consent configuration still need to be completed before ads are enabled, as noted in the prior remediation reports.

These pages support transparency and navigation; they do not establish that the whole site is AdSense-approved. Google says it may review all pages and requires useful original content, including adequate value beyond templates or collections. Source: [AdSense account approval and content-quality guidance](https://support.google.com/adsense/answer/81904?hl=en). Earlier content-quality and GSC findings remain documented in the category and remediation reports.
