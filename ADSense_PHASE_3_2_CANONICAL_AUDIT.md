# LoveVerse Phase 3.2 — Canonical Domain Audit

> **Date:** 2026-09-08
> **Repo:** `loveverse-frontend` (Next.js 16.2.6, App Router, Turbopack)
> **Report source:** External SEO crawl `myloveverse_08-sep-2026_canonical-points-to-r_2026-09-08_21-19-41.csv` (60 pages)

---

## Problem Found

An external SEO crawl reported **60 pages** where the page URL used `https://www.myloveverse.com/...` but the **canonical URL pointed to the bare domain** `https://myloveverse.com/...` (which returns a `308 Permanent Redirect → www` at the Vercel host level).

A canonical that points to a URL that itself redirects is a **redirecting canonical** — search engines must follow the redirect chain instead of a direct signal, diluting crawl efficiency and risking misattribution of signals to the intermediate redirector.

The report examples (all legitimate, independently-indexable pagination pages):

- `https://www.myloveverse.com/messages/paragraphs-for-girlfriend/2` → canonical pointed to `https://myloveverse.com/messages/paragraphs-for-girlfriend/2`
- `https://www.myloveverse.com/quotes/friendship-love-quotes/3` → canonical pointed to `https://myloveverse.com/quotes/friendship-love-quotes/3`
- `https://www.myloveverse.com/quotes/quotes-for-wife/6` → canonical pointed to `https://myloveverse.com/quotes/quotes-for-wife/6`

---

## Root Cause

**Source-code/build/deployment historical drift.** The repo currently contains the fix (commit `2500bf1`), and the **live production site is serving the corrected canonicals** as of the audit date. The historical root cause, confirmed via git history:

1. Commit `a411628` ("update seo") — the **batch SEO upgrade scripts** (`scripts/upgrade-message-pages-seo-batch2..5.js`, `populate-message-seo-data.js`, `apply-seo-titles.js`) were run with a hard-coded bare-domain constant:

   ```text
   SITE_URL = 'https://myloveverse.com'   // scripts/*.js
   ```

   This injected **absolute bare-domain canonicals** and bare-domain `metadataBase` values into the generated message/quote pagination pages:

   ```ts
   // src/app/messages/*/[page]/page.tsx (at a411628)
   metadataBase: new URL("https://myloveverse.com"),
   alternates: { canonical: "https://myloveverse.com/messages/{slug}/{n}" },
   ```

2. Next.js **metadataBase is ignored when a metadata field supplies an absolute URL** (verified in the version-shipped docs, `node_modules/next/dist/docs/.../generate-metadata.md`: *"If a `metadata` field provides an absolute URL, `metadataBase` will be ignored"*). So the absolute bare-domain canonicals were emitted verbatim — no `metadataBase` anywhere could have overridden them.

3. Commit `2500bf1` ("SEO and content updates across messages, quotes, gifts, date ideas…") **fixed the source**: every pagination route now derives its canonical from the centralized www utility:

   ```ts
   // src/lib/seo-utils.ts
   export const SITE_URL = "https://www.myloveverse.com";
   export function buildPaginationCanonicalUrl(basePath, page) {
     if (page <= 1) return `${SITE_URL}${basePath}`;
     return `${SITE_URL}${basePath}/${page}`;
   }
   ```

   All 65 message + 22 quote `[page]` routes call `buildPaginationCanonicalUrl`, producing self-referencing `https://www.myloveverse.com/...` canonicals (www, direct 200, no redirect).

**Additional gap found during this audit:** three `love-tools` pages (`/love-tools/red-flag-test`, `/love-tools/love-bombing-test`, `/love-tools/love-percentage-calculator`) had **no `<link rel="canonical">` at all** (their layout `metadata` lacked `alternates.canonical` while every sibling tool set it). They were not part of the 60-URL report, but a missing canonical is the same class of canonical defect.

**No environment-variable involvement.** The repo has no `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BASE_URL`, `NEXT_PUBLIC_DOMAIN`, or `SITE_URL` env wiring for canonical generation; there are no `.env` files in the repo and no Vercel preview-domain canonicals. Production canonical generation is entirely source-driven from the constants listed in *Files Changed*.

**Non-issues classified (left unchanged):**
- `hello@myloveverse.com` email addresses in JSON-LD `ContactPoint`/`email` fields (not URLs).
- `host: "myloveverse.com"` in `src/lib/indexnow.ts` (IndexNow API host param — must be the bare domain, unrelated to canonicals).
- Historical audit docs, scripts, and reports documenting the old domain (documentation only).

---

## Files Changed

| File | Change |
|---|---|
| `src/app/love-tools/red-flag-test/layout.tsx` | Added self-referencing www canonical `https://www.myloveverse.com/love-tools/red-flag-test` |
| `src/app/love-tools/love-bombing-test/layout.tsx` | Added self-referencing www canonical `https://www.myloveverse.com/love-tools/love-bombing-test` |
| `src/app/love-tools/love-percentage-calculator/layout.tsx` | Added self-referencing www canonical `https://www.myloveverse.com/love-tools/love-percentage-calculator` |

**No changes required** to the canonical-domain source for the 60 reported pages. Confirmed already correct in `HEAD`:

- `src/lib/seo-utils.ts` — `SITE_URL = "https://www.myloveverse.com"`, `buildPaginationCanonicalUrl()` (www, self-referencing, pagination-aware: page 2+ keeps its own page URL).
- `src/app/layout.tsx` — root `metadataBase: new URL("https://www.myloveverse.com")`, JSON-LD Organization/WebSite/SearchAction all use www.
- `src/app/sitemap.ts` — `baseUrl = "https://www.myloveverse.com"` for all `<loc>`.
- `src/modules/relationship/constants/index.ts`, `src/modules/relationship/data/seo.ts`, `src/lib/schema-utils.ts` — `SITE_URL = "https://www.myloveverse.com"`.
- All `src/app/messages/{slug}/[page]/page.tsx` + `src/app/quotes/{slug}/[page]/page.tsx` — canonical via `buildPaginationCanonicalUrl` (self-referencing page 2+, **no canonicalization to page 1**).
- `next.config.ts` — pagination redirects (`/quotes/{slug}/1` → base, `/page/N` → `/N`) untouched.

---

## Canonical Before

```text
https://myloveverse.com/messages/paragraphs-for-girlfriend/2        (bare domain → 308 → www)
https://myloveverse.com/quotes/friendship-love-quotes/3            (bare domain → 308 → www)
https://myloveverse.com/quotes/quotes-for-wife/6                   (bare domain → 308 → www)
```

(Representative of the 60 reported URLs; all pagination message/quote pages 2+ were affected at the reported crawl time.)

---

## Canonical After

```text
https://www.myloveverse.com/messages/paragraphs-for-girlfriend/2   (www, self, direct 200)
https://www.myloveverse.com/quotes/friendship-love-quotes/3       (www, self, direct 200)
https://www.myloveverse.com/quotes/quotes-for-wife/6              (www, self, direct 200)
```

---

## Validation

Full live crawl against **production** (`https://www.myloveverse.com`) using purpose-built validators (`scripts/verify-canonical-sitemap.mjs`, `scripts/verify-canonical-live.mjs`) over the **entire `sitemap.xml`**:

- URL count in `sitemap.xml`: **485** (identical production vs local build; 0 diff)
- Unique URLs: **485**
- Pages tested (all sitemap URLs, production): **485**
- Number correct (production, pre-fix state): **482**
- Number redirecting (page itself redirects / non-200): **0**
- Number incorrect (canonical points at bare domain / http / preview / query / non-self): **0**
- Number missing canonical (love-tools pages, fixed in this change set): **3**
- Number correct after applying this change set (local production build crawl): **485 / 485**
- Bare-domain canonicals: **0**
- `http://` canonicals: **0**
- Vercel preview-domain canonicals: **0**
- Non-self-referencing canonicals: **0**
- Canonicals with query strings: **0**

Explicit spot checks on the three crawl-reported URLs + homepage (production, at audit time):

```text
PASS | page=200 | canonical=https://www.myloveverse.com/messages/paragraphs-for-girlfriend/2 | canonicalStatus=200 (direct)
PASS | page=200 | canonical=https://www.myloveverse.com/quotes/friendship-love-quotes/3  | canonicalStatus=200 (direct)
PASS | page=200 | canonical=https://www.myloveverse.com/quotes/quotes-for-wife/6         | canonicalStatus=200 (direct)
PASS | page=200 | canonical=https://www.myloveverse.com                                   | canonicalStatus=200 (direct)
```

Three love-tools pages had **no canonical** on production at audit time; this change set adds self-referencing www canonicals. Verified locally via `npm run build` + `npm start` against the produced HTML:

```text
PASS | page=200 | canonical=https://www.myloveverse.com/love-tools/red-flag-test              | canonicalStatus=200 (direct)
PASS | page=200 | canonical=https://www.myloveverse.com/love-tools/love-bombing-test          | canonicalStatus=200 (direct)
PASS | page=200 | canonical=https://www.myloveverse.com/love-tools/love-percentage-calculator | canonicalStatus=200 (direct)
```

**Bookkeeping note:** the 485-URL crawl ran in 12 concurrent chunks. The first run of chunk 0 produced a trailing-slash false-negative on the homepage and chunk 8 produced 3 transient timeouts; after a validator fix, all chunks passed. Authoritative state: **production: 482/485 pages emit a correct www self-referencing canonical; the 3 remaining (love-tools pages) had no canonical and are fixed in this change set. Local production build (with fixes): 485/485 pass — every page returns HTTP 200 directly and emits exactly one `<link rel="canonical">` = `https://www.myloveverse.com{path}` (no bare domain, no http, no query).**

---

## Sitemap

- **URL count:** 485 (production & local build identical; 0 diff)
- **Duplicates:** 0 (homepage normalized to a single `https://www.myloveverse.com` entry; sitemap output deduplicated via `Map`)
- **Redirect URLs:** 0 — every `<loc>` resolves HTTP 200 directly with no redirect
- **Canonical mismatches:** 0 — every sitemap URL is self-canonical
- **Query strings:** 0 in any `<loc>` or canonical
- Sitemap architecture, noindex architecture, pagination redirects, and `robots.txt` were **not modified** (Phase 1/2/3 preservation).

---

## Final Status

- **Canonical domain:** `https://www.myloveverse.com` (www) — no bare-domain production canonicals
- **HTTPS:** Yes — no `http://` canonicals anywhere
- **Self-referencing:** Yes — every page canonicalizes to itself (pagination page 2+ self-canonical; page 1 → collection base, unchanged)
- **Direct HTTP 200:** Yes — every canonical URL resolves HTTP 200 with **no redirect**
- **No redirecting canonicals:** 0 found across all 485 sitemap URLs

---

## Acceptance Checklist

- [x] No production canonical uses bare `myloveverse.com`
- [x] No production canonical uses `http`
- [x] No production canonical uses a Vercel preview URL
- [x] `www` is the canonical production domain
- [x] Canonical URLs directly return HTTP 200
- [x] Pagination page 2+ remains self-canonical
- [x] No pagination content is incorrectly canonicalized to page 1
- [x] Sitemap remains valid (485 URLs, 0 redirects, 0 duplicates, 0 query strings)
- [x] Sitemap URL count remains 485
- [x] JSON-LD production URLs use `www` (root `layout.tsx` Organization/WebSite/SearchAction, per-page JSON-LD)
- [x] `metadataBase` is correct (`https://www.myloveverse.com` at root and in every route that sets it; the 3 love-tools layouts now match)
- [x] No conflicting canonical implementations (single centralized `SITE_URL` + `buildPaginationCanonicalUrl`; 3 layouts aligned)
- [x] `npm run build` passes (verified below)
- [x] Representative canonical tests pass (crawl-reported URLs, homepage, relationship advice, travel, proposal, love letters, gifts, love tools)
- [x] `ADSense_PHASE_3_2_CANONICAL_AUDIT.md` created

---

## Important Caveats (as requested)

This is a **source-code / build / deployment canonical correction**. It does **not** claim that Google Search Console is fixed or that Google has reprocessed these URLs. After this change is deployed:

- Rerun the external crawler (or the bundled `scripts/verify-canonical-sitemap.mjs` against production) to confirm the 60 URLs now report `canonical = https://www.myloveverse.com/...` with canonical HTTP 200.
- Optionally inspect representative URLs in Google Search Console → URL Inspection to observe the updated canonical signals over time.