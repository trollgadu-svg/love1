# Occasion surprise experiences — 18 November 2026

## Implemented locally

- `/birthday-surprise`: warm birthday invitation, two photo memories, birthday film, personal letter, interactive candle wish and replay.
- `/anniversary-surprise`: sage journal theme, two shared memories, anniversary film, unfolding letter and three interactive promise notes.
- `/proposal-surprise`: midnight theme, photo story, proposal film, letter and question reveal. Visitors can try a marriage proposal or a first-date question. Both response choices work; neither is stored or sent.
- Visitors can preview the recipient's name. That field is local to the current page and is not saved or added to an enquiry.
- Five chapters can be explored in sequence or selected directly. Keyboard focus moves to the current chapter, unfolded letter and revealed question.
- Main enquiry links retain the occasion, example template and originating service page.
- Existing complete example URLs now also contain the relevant film before the letter.

## Media

The six original generated example photos were reused. No stock photos or claimed customer footage were added. Three original, approximately 12-second silent MP4 films combine those photos with gentle camera movement and text. Each film is under 1 MB, has English captions and a readable transcript, and loads only when requested. The examples disclose their fictional stories and generated photos.

To render the films again, use `node scripts/render-surprise-films.mjs`. This requires the installed Playwright Chromium browser with H.264 MediaRecorder support. Rendering is not part of the application build.

## Preserved

The original global navigation and footer, service URLs, metadata, canonicals, structured data, pricing, FAQs and remaining service content are retained. Duplicate placeholder demos were replaced by the new working flow. The root layout supplies the single main landmark; the three page wrappers no longer nest additional main landmarks.

The full example pages retain `noindex, follow`. No ranking or conversion increase is claimed before deployment and measurement.

## Verification

- `scripts/audit-occasion-experiences.mjs` passed for all three occasions: five chapters, name preview, memory controls, actual film playback, letter, finales, restart, enquiry parameters and in-page anchors.
- Each chapter was checked at 1440, 1024, 768, 390 and 320 pixels, with no horizontal overflow. No JavaScript runtime errors were observed during that audit.
- `scripts/audit-example-films.mjs` passed for all three complete examples: video playback, one H1, retained noindex and layouts at 390 and 1440 pixels.
- TypeScript validation passed after regenerating Next route types. An intermediate check encountered a malformed generated development route declaration; `next typegen` regenerated it successfully.
- Screenshots and the interaction audit JSON are in `docs/seo/previews/`.
- A reduced-motion hydration mismatch in the older proposal animation sections was corrected using a shared hook that preserves the server snapshot during hydration.

Changes are local; no commit, push, deployment or payment flow was performed in this task.
