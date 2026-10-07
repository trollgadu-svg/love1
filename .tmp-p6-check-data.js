const fs = require("fs");
const src = fs.readFileSync("src/data/proposalIdeas.ts", "utf8");

console.log("Rs leftovers:", (src.match(/\bRs \d/g) || []).length);

const slugs = [
  "airport-surprise-proposal", "memory-lane-proposal", "rain-proposal-idea",
  "photo-gallery-proposal", "surprise-ring-box-proposal", "boat-lake-proposal",
  "aquarium-proposal", "campfire-proposal", "library-proposal", "helicopter-proposal",
  "mountain-view-proposal", "starry-night-proposal", "private-island-proposal",
  "snowfall-proposal", "cinema-hall-proposal",
];

function block(slug) {
  const n = `slug: "${slug}"`;
  const sp = src.indexOf(n);
  const s = src.lastIndexOf("{", sp);
  for (let p = s + 1; p < src.length - 1; p++) {
    if (src[p] === "}" && src[p - 1] === "\n" && (src[p + 1] === "," || src[p + 1] === "\n" || src[p + 1] === "]")) {
      return src.slice(s, p + 1);
    }
  }
  throw new Error("no block " + slug);
}

// FAQ uniqueness
let allQ = [];
const counts = {};
for (const s of slugs) {
  const qs = [...block(s).matchAll(/question: "([^"]*)"/g)].map((m) => m[1]);
  counts[s] = qs.length;
  allQ.push(...qs);
}
const dupes = allQ.filter((q, i) => allQ.indexOf(q) !== i);
console.log("FAQ counts:", JSON.stringify(counts));
console.log("total FAQs:", allQ.length, "duplicate questions:", dupes.length, dupes.slice(0, 5));

// shared-default fingerprints must not appear in any target entry
const fps = [
  "Breathtaking natural or architectural backdrop", "Budget Friendly", "Mid Range",
  "Planning Week", "Book Location", "Sunset Arrival", "Checklist item for this step",
  "How early should I plan this proposal?", "Private musician", "Start with the moment you first knew",
  "How To Plan A", "Confirm the venue and access", "Arrival and anticipation",
  "Forgetting a weather backup", "This proposal is perfect for couples who value",
];
let hits = 0;
for (const s of slugs) {
  const b = block(s);
  const h = fps.filter((f) => b.includes(f));
  if (h.length) { console.log("FINGERPRINT HIT", s, h); hits++; }
}
console.log("fingerprint scan done, pages with hits:", hits);

// required fields present in every entry
const req = [
  "quickFacts:", "prosCons:", "comparisonRows:", "planningGuide:", "proposalChecklist:",
  "timeline:", "budgetBreakdown:", "budgetHighlights:", "costGuide:", "photographyGuide:",
  "photographyIdeas:", "decorationGuide:", "commonMistakes:", "comparisonIdeas:",
  "destinationLinks:", "luxuryUpgrades:", "proposalSpeech:", "faqs:",
];
let missing = 0;
for (const s of slugs) {
  const b = block(s);
  const m = req.filter((f) => !b.includes(f));
  if (m.length) { console.log("MISSING", s, m); missing++; }
}
console.log("field presence check done, pages with missing fields:", missing);

// protected entries untouched check: they must NOT have prosCons (gate stays off)
const protectedSlugs = [
  "beach-sunset-proposal", "luxury-hotel-room-proposal", "rooftop-candlelight-proposal",
  "proposal-during-vacation", "hot-air-balloon-proposal",
];
for (const s of protectedSlugs) {
  const b = block(s);
  console.log("protected", s, "hasProsCons:", b.includes("prosCons:"), "words:", b.trim().split(/\s+/).length);
}
