# PHASE 5.5 — RUNTIME H1 VALIDATION REPORT

**Date:** 2026-07-14  
**Method:** Build → `next start` → fetch every sitemap route → inspect rendered HTML  
**Routes scanned:** 205  
**Routes with issues:** 203  
**No code changes made.**

---

## Summary

| Issue Type | Count |
|------------|-------|
| Missing H1 | 0 |
| Multiple H1s (>1 in rendered DOM) | **203** |
| HTTP errors | 0 |
| Fetch errors | 0 |

---

## Root Cause

The **root layout** (`src/app/layout.tsx`) renders an `<h1>` containing the text `"LoveVerse"` as part of the site's branding/navbar **on every page**. This means every page that also defines its own `<h1>` inherits a duplicate.

---

## Detailed Findings

### 1. PAGES WITH 2 H1s (LoveVerse + Page Title) — MOST COMMON

These pages have exactly 2 H1s: the layout's `"LoveVerse"` and the page's own `<h1>`:

| Route | Rendered H1 Texts |
|-------|------------------|
| `/about` | LoveVerse \| About Us |
| `/contact` | LoveVerse \| Contact Us |
| `/date-ideas` | LoveVerse \| Date Ideas for Couples |
| `/date-ideas/[slug]` (all 34) | LoveVerse \| {Date Idea Title} |
| `/gifts` | LoveVerse \| Romantic Gifts |
| `/gifts/*` (all 22) | LoveVerse \| {Gift Category} |
| `/love-letters` | LoveVerse \| Love Letters |
| `/love-letters/*` (all 19) | LoveVerse \| {Letter Type} |
| `/love-stories` | LoveVerse \| Stories Of Love... |
| `/love-stories/[slug]` (all 50) | LoveVerse \| {Story Title} |
| `/love-stories/*-love-stories` | LoveVerse \| {Category} Love Stories |
| `/proposal-ideas` | LoveVerse \| Proposal Ideas |
| `/proposal-ideas/[slug]` (all 37) | LoveVerse \| {Idea Title} |
| `/proposal-ideas/*-proposals` | LoveVerse \| {Category} Proposals |
| `/quotes` | LoveVerse \| Love Quotes |
| `/quotes/*-quotes` | LoveVerse \| {Category} Quotes |
| `/messages` | LoveVerse \| Love Messages |
| `/messages/*` (all 120+) | LoveVerse \| {Message Category} |
| `/travel` | LoveVerse \| Romantic Travel |
| `/travel/*` (all ~50) | LoveVerse \| {Destination} |
| `/tools/*` | LoveVerse \| {Tool Name} |
| `/love-tools/*` | LoveVerse \| {Tool Name} |
| `/relationship-advice` | LoveVerse \| Relationship Advice |
| `/relationship-advice/[category]` (all 22) | LoveVerse \| {Category} |
| `/relationship-advice/[category]/[slug]` (all 51) | LoveVerse \| {Article Title} |
| `/couple-adventures/*` | LoveVerse \| {Adventure Name} |
| `/love-games/*` | LoveVerse \| {Game Name} |
| `/compare/*` | LoveVerse \| {Comparison} |
| `/attachment-style/*` | LoveVerse \| {Style Name} |
| `/would-you-rather-couples/*` (spicy, romantic, etc.) | LoveVerse \| {Theme} |

**Total pages in this pattern:** ~192

---

### 2. PAGES WITH 3 H1s — WOULD YOU RATHER PAGES

These have the layout's `"LoveVerse"` + page title + a third game title:

| Route | Rendered H1 Texts |
|-------|------------------|
| `/would-you-rather-couples` | LoveVerse \| Would You Rather Questions for Couples \| **Would You Rather?Couples Edition** |
| `/would-you-rather-couples-deep` | LoveVerse \| Deep Would You Rather Questions for Couples \| **Would You Rather?Couples Edition** |
| `/would-you-rather-couples-funny` | LoveVerse \| Funny Would You Rather Questions for Couples \| **Would You Rather?Couples Edition** |
| `/would-you-rather-couples-long-distance` | LoveVerse \| Long Distance Would You Rather Questions for Couples \| **Would You Rather?Couples Edition** |
| `/would-you-rather-couples-married` | LoveVerse \| Married Would You Rather Questions for Couples \| **Would You Rather?Couples Edition** |
| `/would-you-rather-couples-romantic` | LoveVerse \| Romantic Would You Rather Questions for Couples \| **Would You Rather?Couples Edition** |
| `/would-you-rather-couples-spicy` | LoveVerse \| Spicy Would You Rather Questions for Couples \| **Would You Rather?Couples Edition** |
| `/would-you-rather-new-couples` | LoveVerse \| Would You Rather Questions for New Couples \| **Would You Rather?Couples Edition** |

**Third H1 source:** `WYRGameClient.tsx` component — renders the game header as `<h1>`  
**Fix:** Convert game client H1 to `<h2>` (the page already has its own descriptive H1)

---

### 3. PAGES WITH 4 H1s — HOMEPAGE

| Route | Rendered H1 Texts |
|-------|------------------|
| `/` (homepage) | LoveVerse, Create Unforgettable Memories Together, Relationship Advice Hub, Love Letters That Feel Personal, Not Generated |

**Sources:**
1. `src/app/layout.tsx` — "LoveVerse" (brand H1)
2. `src/components/landing/Hero.tsx` — "Create Unforgettable Memories Together"
3. `src/components/landing/RelationshipToolsSection.tsx` — "Relationship Advice Hub"
4. `src/components/landing/LoveLetterGeneratorSection.tsx` — "Love Letters That Feel Personal, Not Generated"

**Fix:** Convert the 3 section H1s to `<h2>` (they are section headings, not page titles)

---

### 4. PAGES WITH 2 H1s — TRAVEL CATEGORY PAGES

| Route | Rendered H1 Texts | Component for Page H1 |
|-------|-------------------|----------------------|
| `/travel/honeymoon-destinations` | LoveVerse \| Dream Honeymoon Destinations | `src/app/travel/honeymoon-destinations/page.tsx` |
| `/travel/proposal-destinations` | LoveVerse \| Proposal Destinations | `src/app/travel/proposal-destinations/page.tsx` |
| `/travel/romantic-destinations` | LoveVerse \| Romantic Destinations | `src/app/travel/romantic-destinations/page.tsx` |

---

## Component Accountability

| Component | File | H1 Text | Issue |
|-----------|------|---------|-------|
| Root Layout (brand) | `src/app/layout.tsx` | "LoveVerse" | **Pollutes every page** — should be `<h2>` or `<span>` with aria role |
| WYR Game Client | `src/components/would-you-rather/WYRGameClient.tsx` | "Would You Rather?Couples Edition" | Extra H1 on all WYR pages |
| Home Hero | `src/components/landing/Hero.tsx` | "Create Unforgettable Memories Together" | Section header — should be `<h2>` |
| Relationship Tools Section | `src/components/landing/RelationshipToolsSection.tsx` | "Relationship Advice Hub" | Section header — should be `<h2>` |
| Love Letter Generator Section | `src/components/landing/LoveLetterGeneratorSection.tsx` | "Love Letters That Feel Personal, Not Generated" | Section header — should be `<h2>` |

---

## Fix Recommendations

### PRIORITY 1 — Remove the layout brand H1 (affects ALL 203 pages)
**File:** `src/app/layout.tsx`  
**Change:** Convert the brand `<h1>` to a `<span>` or `<div>` — NOT `<h2>`. A logo/brand name is not part of the document outline.  
**Impact:** Instantly fixes all ~192 pages with exactly 2 H1s.  
**Rationale:** The site logo is branding, not the page's main heading. It should not be a heading element at all.

### PRIORITY 2 — Fix homepage section headings (affects 1 page)
**Files:**
- `src/components/landing/Hero.tsx` — **Keep as `<h1>`** (this IS the page's main heading)
- `src/components/landing/RelationshipToolsSection.tsx` — Convert `<h1>` to `<h2>`
- `src/components/landing/LoveLetterGeneratorSection.tsx` — Convert `<h1>` to `<h2>`

**Resulting homepage hierarchy:**
```
<h1>Create Unforgettable Memories Together</h1>
<h2>Relationship Advice Hub</h2>
<h2>Love Letters That Feel Personal, Not Generated</h2>
```

### PRIORITY 3 — Fix WYR game client (affects 8 pages)
**File:** `src/components/would-you-rather/WYRGameClient.tsx`  
**Change:** Convert `<h1>` to `<h2>` — the page component already provides the descriptive `<h1>`.  
**Impact:** Fixes all 8 Would You Rather pages (reducing from 3 to 2 H1s, then Priority 1 will get them to 1 H1).

### PRIORITY 4 — Audit reusable hero components (do NOT blindly convert)
**Do NOT blindly convert every hero component H1 to H2.** The following components likely serve as the primary page heading and their H1 is correct:

- `DateHero` — used as page hero on date-idea pages
- `ProposalHero` — used as page hero on proposal pages
- `TravelHero` — used as page hero on travel pages
- `QuoteCollectionPage` — used as page hero on quote pages
- `GiftGuidePageLayout` — used as page hero on gift pages

**Recommended pattern for reusable components:**
Instead of hardcoding `<h1>` or `<h2>`, make the heading level configurable via a prop:

```tsx
type HeroProps = {
  headingAs?: "h1" | "h2";
};

const HeadingTag = headingAs ?? "h1";

<HeadingTag>{title}</HeadingTag>;
```

Then:
- Standalone page → `headingAs="h1"`
- Embedded section → `headingAs="h2"`

This makes the component reusable without creating heading conflicts.

---

## What NOT to do

- ❌ Do NOT replace the layout logo with `<h2>` — use `<span>` or `<div>` instead
- ❌ Do NOT blindly convert every hero component H1 to H2 — some are the page's primary heading
- ❌ Do NOT create pages with zero H1s — that's worse than multiple H1s

---

## Verification

After fixes, re-run the validator:
```bash
node scripts/runtime_h1_validator.js
```

Expected result: 0 routes with H1 issues (all 205 pages should have exactly 1 `<h1>`).
