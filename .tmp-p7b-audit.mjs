// Phase 7B audit — post-7A authored content quality scan (no fallback data).
import { readFileSync } from "node:fs";

const files = [
  ["romantic", "src/data/travel/romanticDestinations.ts", "romanticDestinations", "/travel/romantic-destinations"],
  ["honeymoon", "src/data/travel/honeymoonDestinations.ts", "honeymoonDestinations", "/travel/honeymoon-destinations"],
  ["proposal", "src/data/travel/proposalDestinations.ts", "proposalDestinations", "/travel/proposal-destinations"],
];

function load(path, exportName) {
  let src = readFileSync(path, "utf8");
  src = src.replace(/^\s*import[^;]*;\s*$/gm, "");
  src = src.replace(
    new RegExp(`export const ${exportName}: TravelDestination\\[\\] =`),
    `globalThis.${exportName} =`
  );
  const sandbox = {};
  new Function("globalThis", `${src}\n`)(sandbox);
  return sandbox[exportName];
}

const wc = (t) => (t || "").trim().split(/\s+/).filter(Boolean).length;

const rows = [];
const mainTexts = new Map(); // url -> lowercase main text for similarity
const paraOwner = new Map(); // paragraph -> [urls]

for (const [group, path, exportName, base] of files) {
  const arr = load(path, exportName);
  for (const d of arr) {
    const url = `${base}/${d.slug}`;
    const rc = d.richContent || [];
    const rcText = rc.map((s) => `${s.title}\n${s.content}`).join("\n");
    const tipsText = (d.tips || []).join("\n");
    const faqText = (d.faqs || []).map((f) => `${f.question}\n${f.answer}`).join("\n");
    const hlText = (d.highlights || []).map((h) => `${h.title} ${h.description}`).join("\n");
    const exText = (d.experiences || []).map((e) => `${e.title} ${e.description}`).join("\n");
    const hotelText = (d.hotels || []).map((h) => `${h.name} ${h.description}`).join("\n");
    const piText = (d.proposalIdeas || []).map((p) => `${p.title} ${p.description}`).join("\n");
    const mainText = [d.storyIntro, rcText, tipsText, faqText, hlText, exText, hotelText, piText]
      .filter(Boolean).join("\n");
    const authored = [
      d.excerpt, d.seoDescription, d.storyIntro, rcText, tipsText, faqText,
      hlText, exText, hotelText, piText, d.quote, d.bestTime, d.budget,
      JSON.stringify(d.budgetGuide || {}),
    ].filter(Boolean).join("\n");
    mainTexts.set(url, mainText.toLowerCase());

    const low = mainText.toLowerCase();
    const has = (re) => re.test(low);
    const itinerary = has(/\bitinerary\b|\bday\s*[1-9]\b|\bday (one|two|three|four|five|six|seven)\b|day-by-day/);
    const budget = wc(d.budget) > 0 || !!d.budgetGuide || has(/budget|cost|price|per night|\$|₹|usd|inr/);
    const season = wc(d.bestTime) > 0 && has(/season|weather|monsoon|rain|summer|winter|month|best time|temperature|humid/);
    const activities = (d.experiences || []).length > 0 || has(/things to do|activities|excursion|snorkel|hike|kayak|sunset cruise|spa/);
    const stays = (d.hotels || []).length > 0 || has(/where to stay|neighborhood|neighbourhood|district|resort|guesthouse|hotel/);
    const angle = (d.proposalIdeas || []).length > 0 || /proposal|propose|honeymoon|newlywed/.test(low);

    for (const p of mainText.split(/\n+/)) {
      const t = p.trim();
      if (t.length > 60) {
        if (!paraOwner.has(t)) paraOwner.set(t, []);
        if (!paraOwner.get(t).includes(url)) paraOwner.get(t).push(url);
      }
    }

    const rcWords = rc.reduce((s, x) => s + wc(x.title) + wc(x.content), 0);
    rows.push({
      group, url, slug: d.slug,
      authored: wc(authored),
      main: wc(mainText),
      sections: rc.length,
      rcWords,
      tips: (d.tips || []).length,
      faqs: (d.faqs || []).length,
      sources: (d.sources || []).length,
      hotels: (d.hotels || []).length,
      experiences: (d.experiences || []).length,
      highlights: (d.highlights || []).length,
      proposalIdeas: (d.proposalIdeas || []).length,
      hasStory: !!d.storyIntro,
      itinerary, budget, season, activities, stays, angle,
    });
  }
}

// cross-family similarity (Jaccard over word sets) for same-destination pages
function words(text) {
  return new Set(text.toLowerCase().match(/[a-z']{4,}/g) || []);
}
function jaccard(a, b) {
  const A = words(a), B = words(b);
  let inter = 0;
  for (const w of A) if (B.has(w)) inter++;
  const uni = A.size + B.size - inter;
  return uni ? inter / uni : 0;
}

const familyMap = new Map();
for (const r of rows) {
  const key = r.slug
    .replace(/-(honeymoon-guide|romance-guide|romantic-guide|proposal-guide|for-couples|couples)$/, "")
    .replace(/-guide$/, "");
  if (!familyMap.has(key)) familyMap.set(key, []);
  familyMap.get(key).push(r);
}

console.log("=== PER-PAGE AUDIT ===");
console.log("URL | authored | main | sec | itin | budget | season | activ | stays | angle | faq | src | hotels | exp | hl | pi | story");
for (const r of rows) {
  console.log(
    [r.url, r.authored, r.main, r.sections, r.itinerary ? "Y" : "-", r.budget ? "Y" : "-", r.season ? "Y" : "-",
     r.activities ? "Y" : "-", r.stays ? "Y" : "-", r.angle ? "Y" : "-", r.faqs, r.sources,
     r.hotels, r.experiences, r.highlights, r.proposalIdeas, r.hasStory ? "Y" : "-"].join(" | ")
  );
}

console.log("\n=== FAMILY OVERLAP (word Jaccard >= 0.28 = near-duplicate risk) ===");
for (const [key, members] of familyMap) {
  if (members.length < 2) continue;
  for (let i = 0; i < members.length; i++) {
    for (let j = i + 1; j < members.length; j++) {
      const sim = jaccard(mainTexts.get(members[i].url), mainTexts.get(members[j].url));
      console.log(`${key}: ${members[i].url} <-> ${members[j].url} = ${sim.toFixed(2)}`);
    }
  }
}

console.log("\n=== SHARED TEMPLATE PARAGRAPHS (same text on 2+ different URLs) ===");
let sharedCount = 0;
for (const [para, urls] of paraOwner) {
  if (urls.length > 1) {
    sharedCount++;
    console.log(`SHARED(${urls.length}): "${para.slice(0, 90)}..."`);
    console.log(`   -> ${urls.join(", ")}`);
  }
}
if (!sharedCount) console.log("none");

console.log("\n=== SUMMARY BY GROUP ===");
for (const g of ["romantic", "honeymoon", "proposal"]) {
  const rs = rows.filter((r) => r.group === g);
  const avg = (f) => Math.round(rs.reduce((s, r) => s + r[f], 0) / rs.length);
  console.log(`${g}: n=${rs.length} avgAuthored=${avg("authored")} avgMain=${avg("main")} avgSections=${avg("sections")} noFaq=${rs.filter(r=>!r.faqs).length} noSources=${rs.filter(r=>!r.sources).length} noStory=${rs.filter(r=>!r.hasStory).length}`);
}
console.log(`total pages: ${rows.length}`);

