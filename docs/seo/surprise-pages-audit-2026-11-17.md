# Surprise pages: search visibility and enquiries

Audit date: November 17, 2026. GSC: final web data, October 18–November 14, 2026 (28 days), property `sc-domain:myloveverse.com`. USA first, India second. Baseline data is saved beside this report.

## What matters

- The immediate revenue opportunity is to make package enquiries work. The main creation page's package buttons recorded a click without opening a contact route; birthday package and final buttons looped between sections. Anniversary and proposal package buttons only scrolled to Instagram.
- The five service routes recorded a combined **0 clicks and 10 impressions worldwide**, with no rows in the USA or India page results. Missing rows do not establish a specific ranking. There is too little service data to claim progress toward top 5 yet.
- Google inspection reports **9 of the 11 audited URLs indexed**. The creation page is unknown to Google; the cafe proposal guide is crawled but currently not indexed. These statuses are measured before deployment of this work.
- Existing service URLs, canonical URLs, navigation hierarchy and editorial page titles are retained. Top 5 is a target, not a guaranteed result. The changes are local until deployed.

## Route coverage and baseline

| Page | Global clicks / impressions / position | USA impressions / position | Google inspection |
| --- | --- | --- | --- |
| `/create-surprise-page` | No row | No row | Unknown to Google |
| `/birthday-surprise` | 0 / 1 / 7.0 | No row | Indexed |
| `/anniversary-surprise` | 0 / 1 / 6.0 | No row | Indexed |
| `/proposal-surprise` | 0 / 3 / 3.3 | No row | Indexed |
| `/contact-us-surprise` | 0 / 5 / 6.6 | No row | Indexed |
| `/contact` | Outside surprise page filter | Outside filter | Indexed |
| `/gifts/romantic-surprise-box-ideas` | 3 / 172 / 8.0 | 5 / 36.2 | Indexed |
| `/proposal-ideas/surprise-proposals` | 0 / 101 / 51.5 | 68 / 63.2 | Indexed |
| `/proposal-ideas/airport-surprise-proposal` | 0 / 28 / 5.8 | No row | Indexed |
| `/proposal-ideas/cafe-surprise-proposal` | 0 / 1 / 8.0 | No row | Crawled, not indexed |
| `/proposal-ideas/surprise-ring-box-proposal` | 0 / 3 / 9.0 | No row | Indexed |

The global average position of 3.3 for the proposal service is based on only three impressions. It is not evidence of a stable top 5 ranking. Cafe's historical impression and current exclusion can coexist because performance and inspection refer to different times.

India: the gift box guide has one impression at position 3 and no clicks. No other page rows matched the surprise filter. Query tables exclude anonymized searches and can have fewer impressions than page totals.

## Query decisions

| USA query | Impressions | Position | Page and decision |
| --- | ---: | ---: | --- |
| surprise proposal | 26 | 63.9 | Preserve surprise proposal ideas collection; improve practical introduction and link to the digital service |
| surprise proposals | 9 | 45.0 | Same collection; retain title, route and idea cards |
| romantic surprise proposal ideas | 8 | 74.9 | Same collection; add practical setting and reveal guidance |
| surprise proposal ideas | 7 | 64.4 | Same collection; preserve exact subject |
| genius proposal ideas | 7 | 38.0 | Same collection; avoid forcing an awkward query into copy |
| surprise engagement proposal | 3 | 62.0 | Same collection; distinguish editorial ideas from the website service |
| romantic gift box | 1 | 39.0 | Preserve gift guide and add an optional digital reveal link |
| surprise box for her | 1 | 44.0 | Preserve gift guide intent |

The remaining USA query rows and India query row are in the baseline JSON. The service phrases “birthday surprise website”, “anniversary surprise website” and “proposal surprise website” are service intent targets supported by the offer and live SERP checks, not established high-volume GSC winners.

## Implemented locally

### 1. Make a package enquiry possible

- Every paid package on the four pricing pages links to `/contact` with its occasion, plan and source prefilled. Main and final service calls to action now reach the enquiry instead of looping around demos.
- The contact page collects a requested reveal date, recipient's time zone and optional brief. Required fields are checked before a draft can be prepared.
- The visitor reviews the brief, opens an email draft addressed to the site's existing public support email, and sends it from their email app. A copy option provides a fallback. There is no new lead backend, automatic email delivery, payment processing or false success message.
- Analytics records `surprise_enquiry_email_opened` only after accepted analytics consent and a click on the draft link. Only the allowlisted source is included; the message, date and time zone are excluded. This event measures intent, not a delivered enquiry or qualified lead. Actual received enquiries must be checked in the support inbox.

### 2. Apply the owner's approved pricing

- Confirmed in this conversation: use INR **₹399 / ₹799 / ₹1,199** with dollar amounts in brackets. Basic/Essential, Premium and Luxury/Signature share these prices. Custom work remains on request.
- Shared price data drives all four public package lists, corresponding offer schema and price FAQ answers. Birthday's stale USD 9.99 structured offer was corrected to INR 399.
- Brackets show **approx. US $4.24 / $8.50 / $12.76**, using a rounded reference of INR 94 per USD on November 17, 2026. The displayed note states that these are estimates and that actual conversion and payment fees may differ. These are not fixed USD charges.
- Reference: [State Bank of India forex card rates, November 17, 2026](https://sbi.bank.in/documents/16012/1400784/FOREX_CARD_RATES.pdf/c48bdc41-1271-97d0-27a1-d1e4d19eca19?download=true&t=1794896613254&version=1.2271), showing USD rates around INR 94. Dollar estimates should be revisited when pricing is reviewed.

### 3. Clarify service intent and discovery

- Main, birthday, anniversary and proposal headings now explicitly identify their surprise website service. Existing page titles and canonical URLs remain.
- Creation and birthday search descriptions explain the offer and next step. The creation page now includes the existing server-rendered occasion directory. The directory also links back to creation demos and packages.
- Corrected the hub's footer links so proposal, anniversary and birthday labels lead to their corresponding service pages. Hub contact buttons link directly to the enquiry section.
- Added contextual digital reveal links from the gift box article, surprise proposal collection, airport guide, cafe guide and ring-box guide. Physical gift and venue planning intent remains intact.
- Replaced the surprise proposal collection's generic shock-focused introduction with practical setting, timing and backup guidance, without changing its title, URL or idea list.

### 4. Keep claims and markup consistent

- Birthday FAQs and FAQ structured data now use the same source. Native expandable answers are present in initial HTML and work without JavaScript.
- Removed unsupported instant delivery, lifetime hosting, bank-grade security and refund claims from the birthday pricing/features areas. Clarified delivery and link access answers in the other service FAQs. Availability, hosting, revisions and custom extras require agreement before an order.
- Added INR offers matching the visible package prices to main, anniversary and proposal service structured data. Structured data describes the page; it does not guarantee a rich result or better ranking.

## Verification

Production build passed for all 649 generated pages, including TypeScript. Targeted ESLint passed for the service modules, enquiry components and updated proposal category data. The final 11-route production browser audit passed: all routes returned 200 with their canonical URL, one H1 and no noindex directive; approved INR prices and approximate USD amounts matched; all package links reached the enquiry. Prefilled occasion and plan, required fields, email draft content, draft refresh after edits, consent-aware analytics without personal data, mobile and desktop layouts, and the direct email fallback with JavaScript disabled all passed. No emails were sent.

The first build hit Windows resource limits; a network-restricted retry could not fetch existing Google Fonts. A complete build with network access and one worker passed, followed by another successful build for the final form safeguard. Eight unrelated gift pages timed out on their first generation attempt during the final run and recovered on retry. Temporary build worker configuration was removed afterward.

Reproduce the meaningful route and enquiry checks against a production server on port 3100 with `node scripts/audit-surprise-seo.mjs`. It checks all 11 routes, canonical URLs, one H1, indexability, matching prices, package enquiry links, required fields, prefilled occasion/plan, the draft contents, consent-aware analytics and mobile layout. It prevents external email navigation and sends no email.

## After deployment

1. Deploy the reviewed changes. Check the service routes and perform one real enquiry from your own email app to confirm receipt in the support inbox.
2. Use GSC URL Inspection to test the live `/create-surprise-page` and cafe guide, then request indexing where available. Their sitemap entries already exist; no URL changes or new sitemap entries were needed. The connected tools only inspected URLs and did not submit indexing requests.
3. Compare USA data first, then India, over the next complete 28-day window after deployment against this baseline. Track service impressions and relevant query clicks before drawing ranking conclusions from tiny samples.
4. Track email draft opens separately from received enquiries, qualified enquiries and paid orders. Do not treat browser clicks as booked revenue.
5. Keep gift-box and airport guide content stable while monitoring their stronger global visibility. If a page loses clicks, inspect query and country changes before further edits.

## Research limits

OpenSEO inspected the 11 URLs and returned final GSC page/query data filtered to pages containing “surprise”. Two US English live SERP checks sampled “birthday surprise website” and “anniversary surprise website” to depth 20; no LoveVerse result was observed in the returned merged samples. Those snapshots are variable and are not a forecast.

Competitor pages [Wishprise](https://wishprise.online/) and [GiftsQR](https://giftsqr.com/) were read for the clarity of their create/share flows. Their pricing or delivery claims were not adopted. No backlinks were bought, public reports published, indexing requests made or customer messages sent.
