# Couple Adventures UI and search-content refresh

User direction: dark plum throughout the hub and all eight adventures. Improve Midnight Questions and Secret Mission first, then review the remaining interfaces. Frontend only; preserve URLs and browser-local progress.

- [x] Review current framework instructions, prior verification, game data and persisted state formats.
- [x] Verify current Google guidance for AI search features, structured data and FAQ eligibility.
- [ ] Replace the crowded questions dashboard with a focused conversation card, optional filters/timer/journal, and saved activity.
- [ ] Replace the crowded mission dashboard with one readable mission brief, reveal/completion, and secondary journal/rewards.
- [ ] Apply a coherent dark-plum theme and readable controls to all other adventures and the hub.
- [ ] Improve server-rendered answers, practical examples, distinct search intent, limitations, navigation and truthful schema across all eight pages.
- [ ] Verify mobile/tablet/desktop layouts, old state restoration, key interactions, storage recovery, metadata and sitemaps.
- [ ] Run lint comparison and production build; document final results.

GEO is interpreted as generative-engine optimization. This does not add location pages or invented business locations. AEO/GEO work focuses on visible, concise answers and useful crawlable content. Google says there are no special extra technical requirements or AI-only schema for inclusion in its AI features, and indexability does not guarantee inclusion. FAQ rich results are restricted; visible FAQs will not be represented as a guaranteed rich-result feature.

Sources checked October 23, 2026:
- https://developers.google.com/search/docs/appearance/ai-features
- https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- https://developers.google.com/search/blog/2023/08/howto-faq-changes

## Immediate layout repair after screenshot feedback

- Removed character-level wrapping from the adventure container.
- Replaced Midnight Questions sidebars with one full-width conversation card; optional filters, timer, notes and history are disclosures.
- Added explicit zero minimum widths to fieldsets and grid children, responsive 24-36px question text, and stacked mobile controls.
- Applied dark plum to the shared adventure page frame and conversation experience. Other individual game themes still need review.
- Browser checks on localhost:3000 at 390px and 1440px: question content widths 286px and 722px; both question heights about 104px; zero horizontal overflow and zero browser errors. Mark discussed persisted one history item in each fresh browser context.
- Targeted ESLint passed for MidnightQuestionsExperience, ambience and AdventurePage. Full production build not repeated for this immediate repair.
- Screenshots: docs/couple-ui-refresh/fixed-midnight-390.png and fixed-midnight-1440.png.
