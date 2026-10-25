# Couple Adventures completion checklist

Scope: frontend only. The owner clarified that there is no backend. Preserve all nine existing public URLs. No endpoints, server business logic, authentication changes, database work, or simulated remote synchronization.

- [x] Inventory frontend framework, route files, feature sources, API client, storage, shared layout, metadata, robots, XML and HTML sitemap.
- [x] Audit existing state: four implemented experiences (daily challenge, date roulette, midnight questions, secret mission); four placeholder routes (dice, lucky wheel, memory quest, future together). Hub has sample progress and locked cards. Feature source excluded from Git.
- [x] Replace hub with a focused responsive adventure directory, real local progress, useful filters, and concise FAQ.
- [x] Implement Couple Dice: two meaningful dice, prompt modes, accessible roll, replay, optional local round count.
- [x] Implement Lucky Wheel: editable choices, matching visual selection, spin/reset, usable result, no betting.
- [x] Implement Memory Quest: playable matching board, turns, progress/completion, replay and difficulty.
- [x] Implement Future Together: local goal board, categories, target dates, edit/complete/delete, clear storage feedback.
- [x] Preserve and repair existing daily challenge, date roulette, midnight questions and secret mission workflows.
- [x] Add distinct titles, descriptions, visible instructions, FAQs, canonical URLs and accurate structured data; include all nine pages in both sitemap surfaces.
- [x] Confirm source can be committed, without forcing ignored generated or private files.
- [x] Validate game interactions, persistence, corrupt/blocked storage, mobile/desktop UI, keyboard controls, routes, metadata and sitemap. Run source checks and production build where possible.

## Search research

Search-result observations on October 23, 2026 support intents such as free online games for couples, date night games at home, date idea wheel, daily couple challenges, deep questions for couples, and shared goals. This is qualitative search-intent research; no keyword-volume or Google Trends dataset is connected. No phrase is certified high-volume or trending, and no position guarantee is made. Use distinct intents per game, not repeated keyword blocks.

References: https://developers.google.com/search/docs/fundamentals/creating-helpful-content and https://developers.google.com/search/docs/essentials/spam-policies. Searches also surfaced first-party game directories at couplesandgames.com and intimaterelationships.org/games, supporting language users encounter for these activities; no competitor wording or question decks are copied.

## Implemented behavior and source notes

The four placeholder routes now render working frontend experiences with distinct visual themes. The preserved daily challenge, roulette, questions and mission experiences remain available. The hub uses actual browser state instead of sample XP, levels, streaks or artificial locks. No backend or API behavior was introduced. Browser-local data is not a partner account, encrypted vault or cloud backup.

The frontend now handles disabled storage with an in-memory fallback for the new games. State validators reject malformed browser data. New interactive controls wait for hydration so early input is not lost. Feature-level loading and error screens provide a retry path. The route wrapper supplies server-rendered instructions, specific headings, canonical metadata, WebPage/BreadcrumbList schema and relevant adventure links. The hub uses CollectionPage/ItemList schema. No ratings, fake reviews or FAQ rich-result promises were added.

### Search-intent map

| Page | Primary intent | Related longer query |
| --- | --- | --- |
| Hub | Free online games for couples | Date night games for couples at home |
| Couple Dice | Couple dice game | Date night dice game for couples at home |
| Daily Challenge | Daily couple challenges | Small relationship activities to do together |
| Date Roulette | Random date idea generator | Date ideas filtered by budget, time and mood |
| Future Together | Couple goals planner | Plan shared goals and next steps together |
| Lucky Wheel | Date night wheel | Custom couple activity spinner |
| Memory Quest | Memory matching game for couples | Two-player matching game with memory prompts |
| Midnight Questions | Deep questions for couples | Conversation game for long-distance couples |
| Secret Mission | Romantic couple challenges | Thoughtful surprise missions for a partner |

These are intent-aligned targets, not verified market search volumes. The supplied historical GSC export has no exact adventure-query opportunity in the extracted subset; matching terms primarily belong to the existing compatibility and would-you-rather pages. Those routes were not retargeted or cannibalized. See `couple-adventures/gsc-keyword-evidence.json`.

## Validation evidence

- 18 development browser cases passed: nine routes at 390 and 1280 pixels, status 200, expected canonical, one H1, one main landmark, no noindex, valid JSON-LD, and no horizontal overflow. The four new games subsequently received hydration guards and the existing game H1 headings were made more descriptive; the final 27-case sweep and production checks below supersede this initial geometry pass.
- `couple-adventures/gameplay-validation.json`: all four new games passed interaction, persistence, wheel pointer agreement, memory round completion, goal export/removal and genuine hub progress checks. All nine adventure URLs appear in the XML sitemap.
- `couple-adventures/engine-validation.json`: 365 ordered daily activities, repeat-reward prevention, next-day unlocks, completed-journey handling, malformed progress recovery and 180 unique roulette ideas passed.
- Initial feature lint had 60 errors in inherited code. The final broad comparison has 53, with no new diagnostics. This is not a claim that the entire repository is lint-clean.
- An interrupted development server left malformed generated Next.js type files. It was restarted; no authored route was removed to work around generated-file errors. Validation is being run sequentially to reduce local memory pressure.

Additional fixes found during play-throughs: guarded early input until hydration on all directly interactive game screens; restored already-open mission envelopes; contained the daily background and mission completion bar within their stage; corrected disabled related-game navigation; replaced inferred relationship percentages with literal activity counts.

### Completed interaction and recovery runs

- `couple-adventures/legacy-recovery-validation.json`: the four preserved games passed completion and reload checks. Date Roulette passed empty/reset filtering plus save/unsave feedback; Midnight Questions retains completed-question history; Secret Mission retains completion/XP without repeat award.
- All eight routes recovered from malformed stored containers and loaded without uncaught page errors when storage access was blocked. Dice and Memory Quest were also played with storage disabled.
- The final layout sweep covers 320, 768 and 1280 pixels. Wheel-label contrast is recorded in `couple-adventures/wheel-contrast.json`: all eight labels exceed 4.5:1 against their slices.
- Reduced-motion settings bypass the roulette reel animation and suppress mission confetti/parallax. Daily background particles use deterministic positions for consistent server/client output.

Final UI result: all **27 cases passed** across all nine routes at 320, 768 and 1280 pixels (`couple-adventures/final-ui-validation.json`). Each case checked canonical URL, one H1, one main landmark, no noindex, zero horizontal overflow, ready controls, and no uncaught page errors during the check. The production build subsequently passed, including full-project TypeScript checking and generation of 649 static pages.

## Final production result

- Production build **passed** (exit 0): optimized compilation, full-project TypeScript checking, and **649/649 static pages**. See `couple-adventures/build-validation.json` and `build.log`.
- `couple-adventures/production-validation.json`: all **nine public production routes** returned 200 with a server-rendered H1, canonical URL, indexable metadata and valid JSON-LD. Each adventure appears exactly once in the XML sitemap and is linked from the HTML sitemap.
- Production keyboard checks passed for hub filters and FAQ, dice, wheel, matching cards and goal submission. Visible dice focus styling was verified. The reduced-motion roulette generated exactly one history entry, and mission completion suppressed its confetti canvas.
- No uncaught page errors were recorded during production interaction checks.
- The feature audit lint baseline fell from **60 to 53 inherited errors**, with **no new diagnostics**. Residual errors are in inherited feature code, including alternate components and existing hooks/data; the repository is not claimed lint-clean.
- No backend/API client, credentials, remote records, account messages, live deployment or Search Console settings were changed. Browser progress is local and can be lost when site data is cleared. The feature sources are no longer excluded by `.gitignore`, so they can be included in a normal commit/deployment.

All eight adventures are now functional in the frontend. Search visibility still depends on deployment, crawl/index decisions, competition and content quality; no top-five result, keyword-volume estimate or trending claim is certified by this implementation.
