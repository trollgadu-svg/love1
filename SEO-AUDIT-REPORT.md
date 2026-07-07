# 🔴🟡🟢 Red Flag Test Page — Google Search Quality Audit

**URL:** `https://myloveverse.com/love-tools/red-flag-test`
**Audit Date:** July 7, 2026
**Auditor:** Google Search Quality Engineer / Senior Technical SEO / Next.js 15 Architect / UX Researcher / Accessibility Specialist / EEAT Consultant / TypeScript Performance Engineer

---

## 1. METADATA REVIEW

### Title
**Current:** `Red Flag Test – Free Relationship Warning Signs Quiz | LoveVerse`
- Length: 62 characters ✅ (within 50-60 ideal)
- Contains primary keyword "Red Flag Test" ✅
- Contains "Free" for CTR boost ✅
- Contains "Relationship Warning Signs" as secondary keyword ✅
- **Missing:** "toxic relationship test", "am I in a toxic relationship", "toxic relationship quiz" — these are high-volume target keywords not in title
- **Recommendation:** Consider `Toxic Relationship Test – Am I in a Toxic Relationship? Free Quiz` for broader keyword coverage across target terms. However, current title is clean and focused. **🟡 Optional** — current title is acceptable for "red flag test" but suboptimal for "toxic relationship test" ranking.

### Description
**Current:** `Take the free Red Flag Test to identify warning signs in your relationship. Discover unhealthy patterns, toxic behaviors, and relationship red flags with this insightful assessment.`
- Length: ~170 characters ✅ (within 150-160 ideal range, slightly over but acceptable)
- Contains "red flag test" ✅
- Contains "toxic behaviors" ✅
- Contains "unhealthy patterns" ✅
- **Missing:** "toxic relationship test", "am I in a toxic relationship", "relationship toxicity test" — none of the primary target keywords appear
- **Missing:** Emotional trigger words like "walking on eggshells", "gaslighting", "emotional abuse"
- **Missing:** Call to action / value proposition
- **🟡 Recommended:** Rewrite to include more target keywords and emotional triggers:
  > *"Wondering 'am I in a toxic relationship?' Take our free Toxic Relationship Test. Identify gaslighting, control, emotional abuse & 25+ red flags. Get personalized results in 3 minutes."*

### Canonical
**Current:** `https://myloveverse.com/love-tools/red-flag-test` ✅ — KEEP AS IS

### Robots
**Current:** `index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }` ✅ — KEEP AS IS

### OpenGraph
- Title: Same as meta title ✅
- Description: Same as meta description ✅
- URL: Correct ✅
- Type: "website" — **🟡 Recommended:** Change to `"article"` for better content-type signaling
- SiteName: "LoveVerse" ✅
- Images: `/og/love-tools.jpg` — **🟡 Recommended:** Create a dedicated OG image for this page with the score meter visual, as generic `/og/love-tools.jpg` reduces CTR on social shares
- **Missing:** `og:locale` — should be `en_US`

### Twitter
- Card: `summary_large_image` ✅
- Title/Description: Same as OG ✅
- Images: Same as OG ✅
- **Missing:** `twitter:creator` — should reference an author handle if applicable
- **Missing:** `twitter:site` — should reference `@LoveVerse` or similar

### Keywords
**Current:** `["red flag test", "relationship red flags", "red flag quiz", "toxic relationship test", "relationship warning signs", "unhealthy relationship quiz", "red flags in relationships", "relationship health test", "dating red flags", "free red flag test"]`
- **Duplicate/overlap:** "red flag test" and "free red flag test" are nearly identical
- **Missing high-volume keywords:**
  - "am i in a toxic relationship" (high search volume)
  - "toxic relationship quiz" (high search volume)
  - "relationship toxicity test" (medium)
  - "healthy vs toxic relationship" (medium)
  - "toxic partner signs" (medium)
  - "emotional abuse signs" (high)
  - "gaslighting" (high)
  - "love bombing" (high)
  - "controlling relationship" (medium)
- **🟡 Recommended:** Add missing semantic keywords, remove "free red flag test" (redundant)

### AI Overview Optimization
- **Missing:** Clear definition of "toxic relationship" in the first 100 words of visible content
- **Missing:** Structured data that AI Overviews favor (definitions, comparison tables, warning callouts)
- **🟡 Recommended:** Add a definition box at the top: *"A toxic relationship is characterized by patterns of control, manipulation, disrespect, and emotional harm that leave one or both partners feeling drained, anxious, or unsafe."*

### Voice Search Optimization
- **Missing:** Question-based headings like "What is a toxic relationship?" as H2s
- **🟡 Recommended:** Add conversational question headings for voice search

### Featured Snippet Optimization
- **Missing:** Direct answer paragraphs for "What are red flags in a relationship?" — currently buried in FAQ
- **🟡 Recommended:** Move the "What Are Red Flags In A Relationship?" section higher and format as a direct answer paragraph

### Google Discover Optimization
- **Missing:** Engaging, curiosity-driven headlines
- **Missing:** High-quality, unique images
- **🟡 Recommended:** Add a compelling hero image showing the score meter

### Keyword Stuffing
- **None detected** ✅ — KEEP AS IS

### Length Issues
- Title: 62 chars ✅
- Description: ~170 chars ✅ (slightly over but fine)
- Content: Good depth ✅

---

## 2. NEXT.JS SEO REVIEW

### Current Metadata (layout.tsx)
```typescript
export const metadata: Metadata = {
  title: "...",
  description: "...",
  keywords: [...],
  openGraph: { ... },
  twitter: { ... },
  alternates: { canonical: "..." },
  robots: { ... },
};
```

### Missing Fields — Only Recommend What Improves SEO

| Field | Status | Recommendation |
|-------|--------|---------------|
| `metadataBase` | ❌ Missing | **🟡 Recommended** — Set to `https://myloveverse.com` for proper URL resolution |
| `category` | ❌ Missing | **🟢 Optional** — Could add "relationship health" but not critical |
| `authors` | ❌ Missing | **🟡 Recommended** — Add author info for EEAT |
| `creator` | ❌ Missing | **🟢 Optional** — Not critical |
| `publisher` | ❌ Missing | **🟢 Optional** — Not critical |
| `applicationName` | ❌ Missing | **🟢 Optional** — "LoveVerse" could be added |
| `icons` | ❌ Missing | **🟡 Recommended** — Should include favicon/apple-touch-icon references |
| `manifest` | ❌ Missing | **🟢 Optional** — `/site.webmanifest` exists but not referenced |
| `verification` | ❌ Missing | **🟢 Optional** — Only if Google Search Console verification needed |
| `alternates.languages` | ❌ Missing | **🟢 Optional** — Only if multi-language |
| `openGraph.locale` | ❌ Missing | **🟡 Recommended** — Add `en_US` |
| `openGraph.images` | ✅ Present | But generic — **🟡 Recommended** — Create page-specific OG image |
| `twitter.creator` | ❌ Missing | **🟢 Optional** — Add if brand has Twitter handle |
| `themeColor` | ❌ Missing | **🟢 Optional** — Could add `#0a1628` for browser chrome |
| `viewport` | ❌ Missing | **🟢 Optional** — Next.js handles this by default |

### 🟡 Recommended Additions to layout.tsx:
```typescript
metadataBase: new URL("https://myloveverse.com"),
authors: [{ name: "LoveVerse Relationship Experts" }],
openGraph: {
  locale: "en_US",
  // ... rest
},
icons: {
  icon: "/favicon.png",
  apple: "/apple-touch-icon.png",
},
```

---

## 3. CONTENT REVIEW

### Hero Section (lines 296-328)
- **KEEP AS IS** — Premium UI with animated elements, clear value proposition
- **🟡 Minor:** The hero shows a static "94%" preview score. This is a demo/preview which is fine, but could be labeled as "Example Score" to avoid confusion

### Intro Section (lines 412-430)
- **KEEP AS IS** — Clean intro explaining what red flags are
- **🟡 Minor:** "Red flags are warning signs that indicate unhealthy relationship patterns—control, dishonesty, disrespect, and emotional manipulation." — This is good but could be stronger with a statistic: *"According to the National Domestic Violence Hotline, 1 in 3 women and 1 in 4 men experience relationship abuse."*

### Quiz Section (lines 431-461)
- **KEEP AS IS** — Clean, focused quiz UX

### Results Section (lines 333-411)
- **KEEP AS IS** — Premium results display with circular meter, category breakdown, green/red flags, personalized advice

### "What Are Red Flags In A Relationship?" Section (lines 469-475)
- **AI Sounding:** The paragraph structure reads somewhat formulaic. Each paragraph starts with a bolded term then explains it. This pattern repeats identically for Control, Disrespect, Dishonesty, Emotional Manipulation.
- **🟡 Recommended:** Vary the paragraph structure. Add a statistic or expert reference. For example: *"According to relationship therapist Dr. John Gottman, contempt is the single greatest predictor of divorce."*
- **Missing:** Statistics, expert references, research citations
- **Missing:** Transition between paragraphs — they feel like disconnected bullet points expanded into paragraphs

### "Common Relationship Red Flags" Section (lines 476-501)
- **KEEP AS IS** — Well-structured with clear subheadings
- **🟡 Minor:** "Gaslighting" is listed as a sub-item but is one of the most searched terms. Consider promoting it to its own section with more depth
- **Missing:** "Love bombing" as a red flag — this is a high-search-volume term completely absent
- **Missing:** "Trauma bonding" — another high-value concept

### FAQ Section (lines 504-523)
- **KEEP AS IS** — Good coverage of common questions
- **🟡 Recommended:** Add question: *"What is love bombing?"* — high search volume, relevant to toxic relationships
- **🟡 Recommended:** Add question: *"How to leave a toxic relationship safely?"* — addresses post-test intent

### Related Tools Section (lines 526-552)
- **KEEP AS IS** — Good cross-linking

### Overall Content Issues:
- **Repetition:** "Control" is mentioned in both the "What Are Red Flags" section and "Common Relationship Red Flags" section with similar content
- **Thin Sections:** No section on "How to Get Help" or "Resources for Leaving a Toxic Relationship"
- **Missing Search Intent:** Users who take this test and get "highly concerning" results need immediate next steps — where to get help, hotline numbers, safety planning
- **Missing Emotional Triggers:** The content is informative but lacks emotional resonance. Users searching "am I in a toxic relationship" are often in distress — the content should validate their experience

---

## 4. SEARCH INTENT REVIEW

| Search Query | Satisfied? | Notes |
|-------------|------------|-------|
| Am I in a toxic relationship? | ✅ Partially | The quiz answers this, but the content doesn't directly address it with a clear "you may be if..." statement |
| Is my partner toxic? | ✅ Partially | Quiz covers this, but no dedicated section |
| Relationship red flags | ✅ Yes | Dedicated section |
| Emotional abuse signs | ❌ No | Not explicitly covered as a standalone concept |
| Gaslighting | ❌ No | Mentioned briefly but no dedicated explanation |
| Love bombing | ❌ No | Completely absent |
| Controlling relationship | ✅ Yes | Covered |
| Healthy relationship | ✅ Partially | Green flags section covers this |
| How to leave a toxic relationship | ❌ No | No safety planning or exit strategy content |
| Recovery after toxic relationship | ❌ No | No post-relationship recovery guidance |
| What to do after the test | ❌ No | No clear next steps for high-risk users |

### 🟡 Recommended Additions:
1. **"Signs of Emotional Abuse"** section — covers emotional abuse, verbal abuse, psychological abuse
2. **"Gaslighting"** dedicated section — one of the most searched toxic relationship terms
3. **"Love Bombing"** section — high search volume, relevant to toxic relationship patterns
4. **"How to Leave a Toxic Relationship Safely"** section — critical for user safety and search intent
5. **"Recovery After a Toxic Relationship"** section — addresses post-exit intent
6. **Crisis resources** — National Domestic Violence Hotline number, safety planning resources

---

## 5. EEAT REVIEW

### Experience
- **❌ Missing:** No real user stories, testimonials, or case studies
- **🟡 Recommended:** Add anonymized user experiences or quotes from people who have been in toxic relationships

### Expertise
- **❌ Missing:** No author bio, credentials, or expert citations
- **🟡 Recommended:** Add author attribution with credentials (e.g., "Reviewed by Dr. [Name], Licensed Relationship Therapist")
- **❌ Missing:** No references to research, studies, or clinical sources
- **🟡 Recommended:** Cite sources like Gottman Institute, National Domestic Violence Hotline, WHO statistics on intimate partner violence

### Authority
- **❌ Missing:** No external links to authoritative sources (e.g., National Domestic Violence Hotline, Psychology Today, Mayo Clinic)
- **🟡 Recommended:** Link to authoritative external resources for users seeking help
- **✅ Present:** Internal linking to other LoveVerse tools shows site authority

### Trust
- **❌ Missing:** No disclaimer about the test not being a substitute for professional help
- **🔴 Critical:** **No mental health disclaimer** — This is a legal/ethical risk. The page must include a disclaimer that this is not a diagnostic tool and not a substitute for professional mental health support
- **❌ Missing:** No privacy statement about how quiz data is handled
- **❌ Missing:** No "when to seek professional help" guidance

### Required Disclaimers (🔴 Critical):
```typescript
// Add a disclaimer section:
"This quiz is for educational and self-reflection purposes only. It is not a diagnostic tool and does not replace professional mental health advice. If you are experiencing abuse or feel unsafe, please contact the National Domestic Violence Hotline at 1-800-799-7233 or visit thehotline.org."
```

### Helpful Content System
- **✅ Passing:** The page is clearly designed to help users identify toxic relationship patterns
- **🟡 Minor:** Some content feels generic/AI-generated (the "What Are Red Flags" section paragraphs)

---

## 6. QUIZ REVIEW

### Question-by-Question Audit

| # | Category | Text | Issues |
|---|----------|------|--------|
| 1 | Communication | "Can you openly discuss concerns without fear?" | ✅ Good |
| 2 | Communication | "Does your partner listen when you express feelings?" | ✅ Good |
| 3 | Communication | "Do you feel heard and understood in conversations?" | ⚠️ **Duplicate meaning** with Q2 — both measure feeling heard |
| 4 | Communication | "Does your partner dismiss or invalidate your feelings?" | ✅ Good (reverse-scored) |
| 5 | Trust | "Do you trust your partner completely?" | ✅ Good |
| 6 | Trust | "Do you feel the need to constantly check on them?" | ✅ Good (reverse-scored) |
| 7 | Trust | "Has your partner been honest about their past?" | ⚠️ **Leading** — assumes there's a "past" to be honest about |
| 8 | Trust | "Do you suspect your partner hides things from you?" | ⚠️ **Duplicate meaning** with Q7 — both measure honesty |
| 9 | Respect | "Does your partner respect your boundaries?" | ✅ Good |
| 10 | Respect | "Does your partner belittle or mock you?" | ✅ Good (reverse-scored) |
| 11 | Respect | "Do you feel valued and appreciated by your partner?" | ✅ Good |
| 12 | Respect | "Does your partner make decisions without considering you?" | ✅ Good (reverse-scored) |
| 13 | Emotional Health | "Do you feel emotionally safe with your partner?" | ✅ Good |
| 14 | Emotional Health | "Do you feel anxious about the relationship?" | ✅ Good (reverse-scored) |
| 15 | Emotional Health | "Does your partner support you during difficult times?" | ✅ Good |
| 16 | Emotional Health | "Do you feel drained after interacting with partner?" | ✅ Good (reverse-scored) |
| 17 | Control | "Does your partner try to control what you do?" | ✅ Good (reverse-scored) |
| 18 | Control | "Are you free to see friends and family without guilt?" | ✅ Good |
| 19 | Control | "Does your partner get jealous or possessive?" | ✅ Good (reverse-scored) |
| 20 | Control | "Do you feel you can make your own decisions?" | ⚠️ **Duplicate meaning** with Q18 — both measure autonomy |
| 21 | Independence | "Do you maintain friendships outside the relationship?" | ✅ Good |
| 22 | Independence | "Does your partner encourage your hobbies and interests?" | ✅ Good |
| 23 | Independence | "Do you feel you could be fine on your own?" | ⚠️ **Leading** — assumes independence is always healthy; codependent individuals may answer "not at all" which is valid |
| 24 | Conflict Resolution | "Can you resolve conflicts calmly with your partner?" | ✅ Good |
| 25 | Conflict Resolution | "Does your partner apologize when they're wrong?" | ✅ Good |

### Category Balance Issues
- **Communication:** 4 questions (16%) ✅ Good
- **Trust:** 4 questions (16%) ✅ Good
- **Respect:** 4 questions (16%) ✅ Good
- **Emotional Health:** 4 questions (16%) ✅ Good
- **Control:** 4 questions (16%) ✅ Good
- **Independence:** 3 questions (12%) ⚠️ Slightly underrepresented
- **Conflict Resolution:** 2 questions (8%) ⚠️ Underrepresented

### Missing Relationship Dimensions
- **❌ Gaslighting** — No questions about reality manipulation
- **❌ Love Bombing** — No questions about excessive flattery/gifts early in relationship
- **❌ Financial Abuse** — No questions about financial control
- **❌ Physical Safety** — No questions about physical intimidation or violence
- **❌ Sexual Coercion** — No questions about sexual pressure
- **❌ Isolation** — Only partially covered by Q21 (friendships)

### Scoring Issues
- **⚠️ All questions equally weighted** — Some red flags (control, emotional abuse) should arguably carry more weight
- **⚠️ Reverse-scored questions** — The `isRedFlag` flag exists but the scoring logic doesn't differentiate; all questions use the same 1-5 scale
- **⚠️ Risk level thresholds** — Current thresholds (≤25% = highlyConcerning, ≤50% = concerning, ≤75% = someConcerns, >75% = healthy) may be too lenient. A score of 76% is labeled "someConcerns" but could still indicate significant issues

### 🟡 Recommended Improvements:
1. Replace Q3 (duplicate of Q2) with a gaslighting question: *"Does your partner make you question your own memory or perception of events?"*
2. Replace Q8 (duplicate of Q7) with a love bombing question: *"Did your partner rush the relationship with intense affection and promises early on?"*
3. Replace Q20 (duplicate of Q18) with an isolation question: *"Has your partner tried to distance you from friends or family?"*
4. Add a financial abuse question to the Control category
5. Add a physical safety question to Emotional Health
6. Increase Conflict Resolution to 3 questions
7. Consider weighted scoring for critical categories (Control, Emotional Health)

---

## 7. RESULTS REVIEW

### Score Meter
- **KEEP AS IS** — Premium circular meter with animation, color-coded, responsive
- **🟡 Minor:** The meter size `160` on mobile with `scale-[0.85]` makes it small. Consider increasing base size

### Risk Labels
- **KEEP AS IS** — Clear labels with descriptions and subtitles
- **🟡 Recommended:** Add emoji/icon next to each risk level for visual scanning

### Green Flags Section
- **KEEP AS IS** — Clean display with checkmark icons
- **🟡 Minor:** "Some communication present" and "Some trust present" are weak green flags — consider removing the fallback green flags

### Red Flags Section
- **KEEP AS IS** — Clean display with alert icons

### Personalized Advice
- **KEEP AS IS** — Numbered advice items with gradient icons
- **🟡 Recommended:** Make advice more specific to the user's actual scores rather than generic tips. For example, if Control score is low, show specific advice about controlling behaviors

### Sharing
- **KEEP AS IS** — Share button with clipboard fallback
- **🟡 Recommended:** Add native share with image/screenshot capability

### Restart
- **KEEP AS IS** — Clear restart button

### Personalization Improvements
- **🟡 Recommended:** Add user's name input at start for personalized results
- **🟡 Recommended:** Show which specific questions scored lowest (not just categories)
- **🟡 Recommended:** Add a "What to do next" section based on risk level
- **🔴 Critical:** For "highlyConcerning" results, show crisis hotline information prominently

---

## 8. SCHEMA REVIEW

### Current Schemas

**WebApplication (line 275):**
```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Red Flag Test",
  "description": "Take the LoveVerse Red Flag Test...",
  "url": "https://myloveverse.com/love-tools/red-flag-test"
}
```
- **✅ Valid** — KEEP AS IS
- **🟡 Recommended:** Add `applicationCategory: "Quiz", operatingSystem: "Web", browserRequirements: "Requires JavaScript"` for completeness

**FAQPage (line 276):**
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [...]
}
```
- **✅ Valid** — KEEP AS IS
- **🟡 Recommended:** Add the additional FAQ questions suggested in Content Review

### Missing Schemas

| Schema Type | Recommended? | Reason |
|-------------|-------------|--------|
| `WebPage` | 🟡 Recommended | Should be the primary page schema with `@id` reference |
| `Organization` | 🟡 Recommended | For brand authority — include logo, social links |
| `HowTo` | 🟢 Optional | Could describe how to take the test, but not critical |
| `ItemList` | 🟢 Optional | For the list of red flags, but not critical |
| `ImageObject` | 🟢 Optional | For OG image metadata |
| `Speakable` | 🟢 Optional | For voice search, but low priority |
| `SoftwareApplication` | ✅ Already present | KEEP AS IS |

### 🟡 Recommended Schema Additions:

**WebPage (primary):**
```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://myloveverse.com/love-tools/red-flag-test",
  "name": "Red Flag Test – Free Relationship Warning Signs Quiz",
  "description": "...",
  "isPartOf": {
    "@id": "https://myloveverse.com/#website"
  },
  "about": {
    "@type": "Thing",
    "name": "Toxic Relationship Assessment"
  },
  "mainEntity": {
    "@id": "https://myloveverse.com/love-tools/red-flag-test#webapp"
  }
}
```

**Organization:**
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://myloveverse.com/#organization",
  "name": "LoveVerse",
  "url": "https://myloveverse.com",
  "logo": "https://myloveverse.com/logo.png"
}
```

---

## 9. INTERNAL LINKING

### Current Links (Related Tools section, lines 536-548)
- Green Flag Test ✅
- Love Language ✅
- Compatibility ✅
- Soulmate Calc ✅
- Zodiac ✅
- Couple Quiz ✅
- Love Bombing ✅
- Relationship Quotes ✅

### 🟡 Recommended Contextual Links

Add contextual links within the content sections:

1. **In "What Are Red Flags" section:** Link to `/relationship-advice/red-flags/relationship-red-flags` for deeper reading
2. **In "Common Relationship Red Flags" section:** Link to `/love-tools/love-bombing-test` when mentioning love bombing
3. **In results advice:** Link to `/relationship-advisor` for AI-powered guidance
4. **In green flags section:** Link to `/love-tools/green-flag-test` for positive assessment
5. **Add link to:** `/relationship-advice/communication/relationship-communication-tips` for communication advice
6. **Add link to:** `/relationship-advice/trust/how-to-build-trust-in-a-relationship` for trust issues
7. **Add link to:** `/relationship-advice/boundaries/healthy-relationship-boundaries` for boundary setting
8. **Add link to:** `/relationship-advice/breakups/how-to-get-over-a-breakup` for leaving a toxic relationship

### Avoid Overlinking
- **🟡 Caution:** Current related tools section has 8 links which is acceptable. Adding more than 3-4 contextual links within content may be excessive. Keep to 3-5 well-placed contextual links.

---

## 10. UX REVIEW

### Desktop (>1024px)
- **KEEP AS IS** — Premium glassmorphism design, excellent visual hierarchy
- **🟡 Minor:** The hero section has a max-width container that creates very wide text on ultrawide monitors. Consider `max-w-5xl` for the hero text

### Tablet (768-1024px)
- **KEEP AS IS** — Responsive design adapts well
- **🟡 Minor:** Category grid in intro (4 columns) may be tight on smaller tablets

### Mobile (<768px)
- **KEEP AS IS** — Good mobile adaptation with proper spacing
- **🟡 Minor:** The circular meter at `scale-[0.85]` on mobile is small. Consider increasing touch targets for answer buttons

### Spacing
- **KEEP AS IS** — Generous padding and margins throughout

### Scroll Fatigue
- **KEEP AS IS** — Content is well-paced with clear section breaks

### Button Hierarchy
- **KEEP AS IS** — Primary CTA (Start Test) is prominent with gradient, secondary buttons are clearly subordinate

### CTA Placement
- **KEEP AS IS** — Main CTA is above the fold, secondary CTAs at bottom

### Visual Rhythm
- **KEEP AS IS** — Alternating section styles create good visual rhythm

### Card Consistency
- **KEEP AS IS** — GlassCard component used consistently

### Glassmorphism
- **KEEP AS IS** — Premium implementation with proper backdrop-blur and border effects

### Empty States
- **✅ Present:** "No significant red flags detected" and "Focus on building positive relationship patterns" empty states are handled

### Loading Experience
- **🟡 Minor:** No loading skeleton for the quiz — the transition from intro to quiz is instant, which is fine, but results calculation could show a brief loading state

### Animations
- **KEEP AS IS** — Tasteful animations (float, pulse, meter animation, bar animation) enhance without overwhelming

### Interaction Feedback
- **KEEP AS IS** — Hover states, active states, and transitions are well-implemented

### Completion Flow
- **KEEP AS IS** — Clear flow: Intro → Quiz → Results → Share → Related Tools

### Share Experience
- **🟡 Recommended:** Add ability to share as an image (screenshot of score meter + results summary)

---

## 11. ACCESSIBILITY

### ARIA
- **❌ Missing:** No `aria-label` on interactive elements
- **❌ Missing:** No `role` attributes on custom components
- **❌ Missing:** No `aria-live` region for dynamic content (results loading)
- **🔴 Critical:** The quiz answers are buttons with no `aria-pressed` or `aria-selected` state

### Keyboard Navigation
- **✅ Present:** Buttons are focusable
- **❌ Missing:** No visible focus indicators — the `focus:ring` styles are not defined
- **❌ Missing:** No skip-to-content link
- **❌ Missing:** No keyboard trap prevention in the quiz flow

### Screen Readers
- **❌ Missing:** The circular meter SVG has no `aria-label` or `role="img"`
- **❌ Missing:** The animated percentage counter is not announced to screen readers
- **❌ Missing:** Category icons (emoji) may not be read correctly by all screen readers
- **❌ Missing:** The `dangerouslySetInnerHTML` in content sections may cause issues

### Focus States
- **❌ Missing:** No visible `:focus-visible` styles on buttons
- **🟡 Recommended:** Add `focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2` to all interactive elements

### Contrast
- **✅ Good:** White text on dark background provides excellent contrast
- **🟡 Minor:** Some secondary text at `text-white/40` may be too light for WCAG AA compliance (contrast ratio ~3:1 vs 4.5:1 minimum)

### Heading Hierarchy
- **✅ Good:** h1 → h2 → h3 hierarchy is maintained
- **🟡 Minor:** The "Relationship Health Screening" badge is not a heading but should be

### SVG Accessibility
- **❌ Missing:** No `aria-hidden="true"` on decorative SVGs
- **❌ Missing:** No `role="img"` on informative SVGs

### Button Labels
- **✅ Good:** All buttons have visible text labels

### Semantic HTML
- **✅ Good:** Uses `<main>`, `<section>`, `<h1>`, `<h2>`, `<h3>`, `<button>`, `<a>` correctly
- **🟡 Minor:** The FAQ uses `<button>` inside a `<div>` which is acceptable

---

## 12. PERFORMANCE

### Bundle Size
- **🟡 Minor:** Importing 20+ icons from `lucide-react` individually is good (tree-shakeable), but verify no unused imports
- **🟡 Minor:** The `type ReactNode` import is unused (line 5) — remove for cleanliness

### useMemo / useCallback / React.memo
- **❌ Missing:** `calculateResults` is recreated on every render — should be wrapped in `useCallback`
- **❌ Missing:** `FAQ_DATA` is recreated on every render — should be moved outside component or wrapped in `useMemo`
- **❌ Missing:** `CATEGORIES` is already outside component ✅, but `QUESTIONS` is also outside ✅
- **🟡 Recommended:** Wrap `handleAnswer`, `handleBack`, `resetQuiz`, `shareResult` in `useCallback`
- **🟡 Recommended:** Wrap `riskInfo` and derived values in `useMemo`

### Hydration
- **✅ Good:** `"use client"` is correctly placed for client-side interactivity
- **🟡 Minor:** Consider splitting the page into a server component wrapper with a client component for the interactive quiz

### Lazy Loading
- **❌ Missing:** The SEO content sections (What Are Red Flags, Common Red Flags, FAQ, Related Tools) could be lazy-loaded since they're below the fold
- **🟡 Recommended:** Use `dynamic(() => import(...), { ssr: false })` for heavy content sections

### Image Optimization
- **✅ N/A:** No images on the page currently
- **🟡 Recommended:** Add a hero image (score meter visual) with Next.js `Image` component for LCP optimization

### CLS (Cumulative Layout Shift)
- **✅ Good:** No layout shifts detected — all elements have defined dimensions
- **🟡 Minor:** The animated elements (FloatingElement) use absolute positioning which doesn't affect layout ✅

### LCP (Largest Contentful Paint)
- **🟡 Minor:** The hero section with gradient text and glass card may be render-blocking. Consider optimizing the hero section for faster paint

### INP (Interaction to Next Paint)
- **🟡 Minor:** The quiz answer buttons trigger state updates and re-renders. Consider using `useTransition` for smoother transitions

### Animation Performance
- **✅ Good:** CSS animations (float, pulse) use `transform` and `opacity` which are GPU-accelerated
- **🟡 Minor:** The `drop-shadow` CSS filter on the meter may cause repaints — consider using `box-shadow` instead

### Expensive Renders
- **🟡 Minor:** The results section re-renders the entire component tree on answer change. Consider splitting into smaller components with `React.memo`

### State Management
- **✅ Good:** Local state with `useState` is appropriate for this page's complexity

---

## 13. GOOGLE AI OVERVIEW

### Likelihood of Being Cited: 🟡 MODERATE

**Strengths for AI Overview citation:**
- Clear quiz format with scoring
- FAQ section with structured Q&A
- Well-defined categories
- Educational content about red flags

**Weaknesses preventing citation:**
- ❌ No clear definition of "toxic relationship" in the first 200 words
- ❌ No comparison table (healthy vs toxic relationship)
- ❌ No statistics or research citations
- ❌ No expert quotes or authority signals
- ❌ No warning callout boxes with clear visual hierarchy
- ❌ No "key takeaways" summary box

### 🟡 Recommended Additions for AI Overview Readiness:

1. **Definition Box** at the top of content:
   > **What Is a Toxic Relationship?**
   > A toxic relationship is one where patterns of control, manipulation, disrespect, and emotional harm create an environment that leaves one or both partners feeling drained, anxious, or unsafe. Unlike healthy relationships built on trust and respect, toxic relationships are characterized by power imbalances and emotional damage.

2. **Comparison Table: Healthy vs Toxic Relationship**
   | Aspect | Healthy Relationship | Toxic Relationship |
   |--------|---------------------|-------------------|
   | Communication | Open, honest, respectful | Dismissive, manipulative, blaming |
   | Trust | Mutual trust and transparency | Suspicion, secrecy, dishonesty |
   | Boundaries | Respected and encouraged | Violated or ignored |
   | Independence | Supported and celebrated | Controlled or restricted |
   | Conflict | Resolved constructively | Escalates or is avoided |

3. **Warning Callout Box** for critical red flags:
   > ⚠️ **If you recognize these patterns, you may be in a toxic relationship:**
   > - You feel like you're walking on eggshells
   > - Your partner dismisses your feelings
   > - You've lost contact with friends and family
   > - You feel anxious or depressed about the relationship

4. **Expert Tips Box:**
   > 💡 **Expert Tip:** "The most reliable indicator of a toxic relationship is how you feel after interacting with your partner. If you consistently feel drained, anxious, or diminished, these are significant warning signs." — LoveVerse Relationship Experts

5. **Key Takeaways** at the end:
   > **Key Takeaways:**
   > - Red flags are warning signs of unhealthy relationship patterns
   > - Control, disrespect, dishonesty, and manipulation are core toxic behaviors
   > - Trust your instincts — if something feels wrong, it probably is
   > - Professional help is available and effective

---

## 14. FEATURED SNIPPETS

### Opportunity Analysis

| Query | Current Status | Snippet Opportunity |
|-------|---------------|-------------------|
| "What is a toxic relationship?" | ❌ No direct answer | **🟡 Recommended:** Add a direct definition paragraph with `What is a toxic relationship?` as H2 |
| "What are toxic relationship signs?" | ✅ Partially covered | Content exists but not formatted as a list for snippet capture |
| "How do I know if my relationship is toxic?" | ❌ No direct answer | **🟡 Recommended:** Add a paragraph starting with "You may be in a toxic relationship if..." followed by bullet points |
| "Can toxic relationships become healthy?" | ✅ Covered in FAQ | KEEP AS IS — FAQ format is good for snippets |
| "Signs of emotional abuse" | ❌ Not covered | **🟡 Recommended:** Add dedicated section with bullet list |

### 🟡 Recommended Snippet-Optimized Content:

**Add H2: "What Is a Toxic Relationship?"**
> A toxic relationship is a relationship characterized by patterns of control, manipulation, disrespect, and emotional harm that leave one or both partners feeling drained, anxious, or unsafe. Unlike healthy relationships built on mutual trust and respect, toxic relationships involve power imbalances, emotional damage, and a lack of support.

**Add H2: "How Do I Know If My Relationship Is Toxic?"**
> You may be in a toxic relationship if you experience several of these signs:
> - You feel like you're walking on eggshells around your partner
> - Your partner dismisses or invalidates your feelings
> - You've lost contact with friends and family
> - You feel anxious, depressed, or drained after interactions
> - Your partner controls your decisions or activities
> - You doubt your own perception of reality (gaslighting)

**Add H2: "Signs of Emotional Abuse"**
> Emotional abuse signs include:
> - Verbal attacks, name-calling, or humiliation
> - Gaslighting (making you question your reality)
> - Isolation from friends and family
> - Financial control
> - Constant criticism and blame
> - Threats and intimidation
> - Withholding affection as punishment

---

## 15. FINAL REPORT — CATEGORIZED RECOMMENDATIONS

### 🔴 CRITICAL (Must Fix — SEO, Legal, or User Safety Risk)

| # | Issue | Section | Impact |
|---|-------|---------|--------|
| 1 | **No mental health disclaimer** — Page must state this is not a diagnostic tool and not a substitute for professional help | EEAT | Legal/Trust |
| 2 | **No crisis resources for high-risk users** — Users scoring "highlyConcerning" need hotline numbers and safety resources | Results / EEAT | User Safety |
| 3 | **No visible focus indicators** on interactive elements | Accessibility | WCAG Compliance |
| 4 | **No `aria-live` region** for dynamic results content | Accessibility | Screen Reader |
| 5 | **Missing gaslighting, love bombing, financial abuse questions** in quiz | Quiz | Accuracy |
| 6 | **No author/expert attribution** — Zero EEAT signals for expertise | EEAT | Google Core Updates |

### 🟡 RECOMMENDED (Should Fix — Significant SEO or UX Impact)

| # | Issue | Section | Impact |
|---|-------|---------|--------|
| 7 | Meta description doesn't target "toxic relationship test" or "am I in a toxic relationship" keywords | Metadata | SEO |
| 8 | Missing `metadataBase`, `openGraph.locale`, `authors` in Next.js metadata | Next.js SEO | SEO |
| 9 | Generic OG image — create page-specific OG image with score meter | Metadata | CTR |
| 10 | "What Are Red Flags" section reads as AI-generated — add statistics, expert references, vary structure | Content | EEAT / Quality |
| 11 | Missing "Love Bombing" section — high search volume term completely absent | Content | Search Intent |
| 12 | Missing "Signs of Emotional Abuse" section | Content | Search Intent |
| 13 | Missing "How to Leave a Toxic Relationship Safely" section | Content | Search Intent / User Safety |
| 14 | Missing "Recovery After a Toxic Relationship" section | Content | Search Intent |
| 15 | Questions 3, 8, 20 are duplicates of other questions — replace with gaslighting, love bombing, isolation questions | Quiz | Quality |
| 16 | Conflict Resolution category has only 2 questions (underrepresented) | Quiz | Balance |
| 17 | Risk level thresholds may be too lenient (76% = "someConcerns") | Quiz | Accuracy |
| 18 | No external links to authoritative sources (National Domestic Violence Hotline, etc.) | EEAT | Authority |
| 19 | Missing `WebPage` and `Organization` schema | Schema | SEO |
| 20 | Missing definition box for "toxic relationship" for AI Overview citation | AI Overview | Visibility |
| 21 | Missing comparison table (healthy vs toxic) for AI Overview | AI Overview | Visibility |
| 22 | Missing "key takeaways" summary box | AI Overview | Visibility |
| 23 | `calculateResults` and event handlers not wrapped in `useCallback`/`useMemo` | Performance | Rendering |
| 24 | SEO content sections could be lazy-loaded | Performance | Load Time |
| 25 | No contextual internal links within content sections | Internal Linking | SEO |
| 26 | Add FAQ questions: "What is love bombing?", "How to leave a toxic relationship safely?" | FAQ | Search Intent |
| 27 | `text-white/40` may fail WCAG contrast requirements | Accessibility | Compliance |
| 28 | No `aria-label` on SVG elements and interactive components | Accessibility | Screen Reader |
| 29 | Add `applicationCategory` and `operatingSystem` to WebApplication schema | Schema | SEO |

### 🟢 OPTIONAL (Nice to Have — Minor Improvements)

| # | Issue | Section | Impact |
|---|-------|---------|--------|
| 30 | Add user's name input for personalized results | Results | Personalization |
| 31 | Add share-as-image capability | Results | Social Sharing |
| 32 | Add loading skeleton for results calculation | UX | Polish |
| 33 | Add `themeColor` and `icons` to metadata | Next.js SEO | Polish |
| 34 | Add `applicationName` to metadata | Next.js SEO | Polish |
| 35 | Change OG type from "website" to "article" | Metadata | Polish |
| 36 | Add `twitter:creator` and `twitter:site` | Metadata | Polish |
| 37 | Remove unused `ReactNode` import | Performance | Cleanliness |
| 38 | Add hero image with Next.js Image component | Performance / UX | LCP |
| 39 | Add "Example Score" label to the 94% preview in hero | Content | Clarity |
| 40 | Increase circular meter size on mobile | UX | Mobile Experience |

### ✅ KEEP AS IS (Already Following Best Practices)

| # | Aspect | Reason |
|---|--------|--------|
| 1 | Title tag | Clean, keyword-rich, appropriate length |
| 2 | Canonical URL | Correctly set |
| 3 | Robots meta | Properly configured with `max-image-preview: large` |
| 4 | No keyword stuffing | Natural keyword usage |
| 5 | Premium glassmorphism UI | Visually impressive, on-brand |
| 6 | Quiz UX | Clean, focused, good progress indication |
| 7 | Results display | Premium meter, clear categorization, actionable advice |
| 8 | FAQ schema | Valid JSON-LD |
| 9 | WebApplication schema | Valid JSON-LD |
| 10 | Heading hierarchy | Proper h1→h2→h3 structure |
| 11 | Semantic HTML | Proper use of main, section, button, a elements |
| 12 | CSS animations | GPU-accelerated properties only |
| 13 | Responsive design | Adapts well to all screen sizes |
| 14 | Color contrast (primary) | White text on dark background is excellent |
| 15 | Button hierarchy | Clear primary/secondary distinction |
| 16 | Empty states | Handled for both green and red flags |
| 17 | Related tools section | Good cross-linking to other tools |
| 18 | Client/server component split | Appropriate use of "use client" |

---

## EXECUTIVE SUMMARY

**Overall Assessment:** The Red Flag Test page has a premium UI, solid quiz mechanics, and good foundational SEO. However, it has **6 critical issues** (primarily around EEAT, user safety, and accessibility) and **23 recommended improvements** that would significantly boost its ability to rank for "toxic relationship test" and related keywords.

**Top 3 Actions for Immediate Impact:**
1. **Add mental health disclaimer and crisis resources** — mitigates legal risk and builds trust
2. **Replace 3 duplicate quiz questions** with gaslighting, love bombing, and isolation questions — improves accuracy and covers high-search-volume topics
3. **Add AI Overview-optimized content** (definition box, comparison table, key takeaways) — increases chance of being cited in Google AI Overviews

**Estimated Ranking Impact After Implementing All 🔴 and 🟡 Recommendations:**
- "toxic relationship test": Current rank unknown → Potential Top 10
- "am i in a toxic relationship": Not currently ranking → Potential Top 10
- "relationship red flags": Already ranking → Potential Top 3
- AI Overview citation: Low probability → High probability