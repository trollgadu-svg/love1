// Stage 2 — content inspection audit (READ ONLY). Builds .tmp-stage2-result.json
const fs = require("fs");
const path = require("path");
const ROOT = "c:/Users/saiww/loveverse-frontend";

const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const out = (o) => JSON.stringify(o, null, 1);

// ---------- generic string-literal + junk filter ----------
function strings(text) {
  const res = [];
  const re = /'((?:\\.|[^'\\])*)'|"((?:\\.|[^"\\])*)"|`((?:\\.|[^`\\])*)`/g;
  let m;
  while ((m = re.exec(text))) {
    let s = m[1] ?? m[2] ?? m[3] ?? "";
    if (s.includes("${")) continue;
    s = s.replace(/\\n/g, " ").replace(/\s+/g, " ").trim();
    res.push(s);
  }
  return res;
}
const JUNK =
  /(className|hover:|focus:|active:|sm:|md:|lg:|xl:|2xl:|group-open|aria-|data-|\b(bg|text|font|flex|grid|gap|px|py|pt|pb|pl|pr|mt|mb|ml|mr|w|h|rounded|transition|border|shadow|absolute|relative|inline|items|justify|shrink|truncate|uppercase|lowercase|tracking|leading|space|divide|max|min|aspect|object|backdrop|duration|animate|ring|col|row|self|prose|cursor|whitespace|select|appearance|underline|sticky|fixed|overflow|opacity|inset|translate|scale|rotate|blur|mix|order|basis|grow|place|isolate|z)-)/;
function isContent(s) {
  if (s.length < 20) return false;
  if (/^(\/|https?:|#|@|\d+$|\.\.)/.test(s)) return false;
  if (/\.(ts|tsx|js|jsx|jpg|jpeg|png|webp|svg|css|woff2?|ico|json|md)\b/.test(s)) return false;
  if (JUNK.test(s)) return false;
  const w = s.split(/\s+/);
  if (w.length < 4) return false;
  if (!/[a-zA-Z]{4}/.test(s)) return false;
  return true;
}
const content = (text) => strings(text).filter(isContent);
const words = (text) => content(text).join(" ").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);

function shingles(w, k = 5) {
  const s = new Set();
  for (let i = 0; i + k <= w.length; i++) s.add(w.slice(i, i + k).join(" "));
  return s;
}
function jac(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

// heading texts in JSX
function headings(text) {
  const out = [];
  const re = /<h[1-4][^>]*>([\s\S]{0,300}?)<\/h[1-4]>/g;
  let m;
  while ((m = re.exec(text))) {
    let t = m[1].replace(/<[^>]+>/g, " ").replace(/\{[^}]*\}/g, " ").replace(/\s+/g, " ").trim();
    if (t && /[a-z]{3}/i.test(t) && t.length < 120) out.push(t);
  }
  return out;
}

// metrics for a text chunk (a page)
function metrics(text) {
  const c = content(text);
  const w = words(text);
  const h = headings(text);
  const faqQ = (text.match(/\bquestion:\s*["'`]/g) || []).length + (text.match(/\bq:\s*["'`](What|How|Can|Is|Do|Does|When|Where|Why|Which|Are)\b/g) || []).length + (text.match(/["'`](What|How|Can|Is|Do|Does|When|Where|Why|Which|Are)\s[^"'`]{10,90}\?["'`]/g) || []).length;
  return {
    words: w.length,
    headings: h.length,
    hTexts: h,
    sections: (text.match(/<section\b/g) || []).length || (text.match(/^\s{2}[a-zA-Z]+:\s*\[/gm) || []).length,
    faqQ,
    intLinks: (text.match(/href=["'`]\/(?!\/)/g) || []).length,
    extLinks: (text.match(/href=["'`]https?:\/\/(?!www\.myloveverse|myloveverse)/g) || []).length,
    ldjson: (text.match(/application\/ld\+json/g) || []).length,
    author: /getAuthor\(|author:|factChecked|Editorial Team|Medically reviewed|written by/i.test(text),
    _sh: shingles(w),
    _c: c,
  };
}

// ---------- split a data file into per-slug entries ----------
function splitBySlug(text) {
  const marks = [];
  const re = /\bslug:\s*["'`]([^"'`]+)["'`]/g;
  let m;
  while ((m = re.exec(text))) { if (!m[1].includes("${")) marks.push({ slug: m[1], idx: m.index }); }
  const entries = [];
  for (let i = 0; i < marks.length; i++) {
    const start = marks[i].idx;
    const end = i + 1 < marks.length ? marks[i + 1].idx : text.length;
    entries.push({ slug: marks[i].slug, text: text.slice(start, end) });
  }
  return entries;
}

// pairwise similarity stats over an array of {id, m}
function simStats(items) {
  let sum = 0, n = 0, max = { a: "", b: "", v: 0 }, pairsHigh = [];
  for (let i = 0; i < items.length; i++)
    for (let j = i + 1; j < items.length; j++) {
      const v = jac(items[i].m._sh, items[j].m._sh);
      sum += v; n++;
      if (v > max.v) max = { a: items[i].id, b: items[j].id, v };
      if (v >= 0.25) pairsHigh.push({ a: items[i].id, b: items[j].id, v: +v.toFixed(3) });
    }
  pairsHigh.sort((x, y) => y.v - x.v);
  return { avg: +(sum / (n || 1)).toFixed(3), max: { ...max, v: +max.v.toFixed(3) }, pairsOver25: pairsHigh.slice(0, 15), pairCount: n };
}

// duplicate content strings across pages (length>=60, appears >=2 pages)
function dupStrings(items) {
  const map = new Map();
  for (const it of items)
    for (const s of it.m._c) {
      if (s.length < 60) continue;
      const k = s.toLowerCase();
      if (!map.has(k)) map.set(k, { s, pages: new Set() });
      map.get(k).pages.add(it.id);
    }
  const dups = [];
  for (const { s, pages } of map.values())
    if (pages.size >= 2) dups.push({ len: s.length, pages: [...pages], s: s.slice(0, 140) });
  dups.sort((a, b) => b.pages.length - a.pages.length || b.len - a.len);
  return dups;
}

// repeated headings across pages of a cluster
function repeatedHeadings(items) {
  const map = new Map();
  for (const it of items)
    for (const h of it.m.hTexts) {
      const k = h.toLowerCase();
      if (!map.has(k)) map.set(k, { h, pages: new Set() });
      map.get(k).pages.add(it.id);
    }
  return [...map.values()].filter((x) => x.pages.size >= Math.max(2, Math.ceil(items.length * 0.3)))
    .map((x) => ({ h: x.h, n: x.pages.size })).sort((a, b) => b.n - a.n);
}

function summarize(clusterName, items) {
  const W = items.map((i) => i.m.words);
  const noAuthor = items.filter((i) => !i.m.author).length;
  // per-item average similarity to all others
  const avgSim = items.map((it) => {
    let s = 0;
    for (const o of items) if (o !== it) s += jac(it.m._sh, o.m._sh);
    return { id: it.id, avgSim: +(s / Math.max(1, items.length - 1)).toFixed(3) };
  }).sort((a, b) => b.avgSim - a.avgSim);
  return {
    cluster: clusterName,
    pages: items.length,
    words: { min: Math.min(...W), max: Math.max(...W), avg: Math.round(W.reduce((a, b) => a + b, 0) / W.length) },
    headingsAvg: +(items.reduce((a, i) => a + i.m.headings, 0) / items.length).toFixed(1),
    sectionsAvg: +(items.reduce((a, i) => a + i.m.sections, 0) / items.length).toFixed(1),
    faqAvg: +(items.reduce((a, i) => a + i.m.faqQ, 0) / items.length).toFixed(1),
    intLinksAvg: +(items.reduce((a, i) => a + i.m.intLinks, 0) / items.length).toFixed(1),
    extLinksAvg: +(items.reduce((a, i) => a + i.m.extLinks, 0) / items.length).toFixed(1),
    ldjsonAvg: +(items.reduce((a, i) => a + i.m.ldjson, 0) / items.length).toFixed(1),
    authorMarked: items.length - noAuthor,
    similarity: simStats(items),
    avgSimTop: avgSim.slice(0, 10),
    avgSimBottom: avgSim.slice(-5),
    topDupStrings: dupStrings(items).slice(0, 8),
    repeatedHeadings: repeatedHeadings(items).slice(0, 20),
  };
}

function fieldCount(text, fields) {
  const o = {};
  for (const f of fields) o[f] = (text.match(new RegExp("\\b" + f + ":", "g")) || []).length;
  return o;
}

// ================= CLUSTERS =================
const result = { generatedAt: new Date().toISOString() };

// ---- 1. TRAVEL (42 destination guides) ----
{
  const files = {
    honeymoon: "src/data/travel/honeymoonDestinations.ts",
    proposal: "src/data/travel/proposalDestinations.ts",
    romantic: "src/data/travel/romanticDestinations.ts",
  };
  const items = [];
  for (const [kind, f] of Object.entries(files)) {
    const text = read(f);
    for (const e of splitBySlug(text)) {
      const m = metrics(e.text);
      items.push({ id: `${kind}:${e.slug}`, m, fields: fieldCount(e.text, ["highlights", "experiences", "hotels", "tips", "faqs", "richContent", "storyIntro", "gallery", "budgetGuide", "proposalIdeas", "quote", "bestTime", "budget"]) });
    }
  }
  const chromeFiles = [
    "src/components/travel/DestinationQuote.tsx",
    "src/components/travel/DestinationCTA.tsx",
    "src/components/travel/RelatedDestinations.tsx",
    "src/components/travel/DestinationHero.tsx",
    "src/components/travel/DestinationOverview.tsx",
  ];
  const chrome = chromeFiles.map((f) => ({ f, words: metrics(read(f)).words }));
  result.travel = { summary: summarize("travel-destinations", items), chrome, pages: items.map((i) => ({ id: i.id, ...i.m && { words: i.m.words, headings: i.m.headings, sections: i.m.sections, faqs: i.m.faqQ, intLinks: i.m.intLinks, extLinks: i.m.extLinks, ldjson: i.m.ldjson }, fields: i.fields, avgSim: result.travel ? undefined : undefined })) };
}

// ---- 2. LOVE STORIES (49 individual stories) ----
{
  const dir = "src/app/love-stories/data";
  const files = fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith(".ts") && f !== "index.ts");
  const items = [];
  for (const f of files) {
    const text = read(path.join(dir, f));
    for (const e of splitBySlug(text)) {
      const m = metrics(e.text);
      items.push({ id: e.slug, m, fields: fieldCount(e.text, ["storyIntroduction", "sections", "editorialNote", "favoriteQuote", "engagementQuestion", "readingPlaylist", "themes", "longStory", "moral"]) });
    }
  }
  const chrome = [{ f: "src/app/love-stories/[slug]/page.tsx", words: metrics(read("src/app/love-stories/[slug]/page.tsx")).words }];
  result.loveStories = { summary: summarize("love-stories", items), chrome, pages: items.map((i) => ({ id: i.id, words: i.m.words, headings: i.m.headings, sections: i.m.sections, fields: i.fields })) };
}

// ---- 3. RELATIONSHIP ADVICE (article content files) ----
{
  const dir = "src/modules/relationship/data/content";
  const files = [];
  (function walk(d) {
    for (const f of fs.readdirSync(path.join(ROOT, d))) {
      const p = d + "/" + f;
      if (fs.statSync(path.join(ROOT, p)).isDirectory()) walk(p);
      else if (f.endsWith(".ts")) files.push(p);
    }
  })(dir);
  const items = [];
  for (const f of files) {
    const text = read(f);
    const entries = splitBySlug(text);
    if (entries.length > 1) {
      for (const e of entries) items.push({ id: e.slug, m: metrics(e.text), fields: fieldCount(e.text, ["quickAnswer", "keyTakeaways", "sections", "faq", "faqs", "checklist", "doDont", "expertTip", "caseStudy", "statistics", "citations", "sources", "table", "comparison"]) });
    } else {
      const slug = (f.split("/").pop()).replace(/\.ts$/, "");
      items.push({ id: slug, m: metrics(text), fields: fieldCount(text, ["quickAnswer", "keyTakeaways", "sections", "faq", "faqs", "checklist", "doDont", "expertTip", "caseStudy", "statistics", "citations", "sources", "table", "comparison"]) });
    }
  }
  const chrome = ["src/modules/relationship/components/ContentRenderer/ContentRenderer.tsx", "src/modules/relationship/components/ArticleSection/ArticleSection.tsx"].map((f) => ({ f, words: metrics(read(f)).words }));
  result.relationshipAdvice = { summary: summarize("relationship-advice-articles", items), chrome, pages: items.map((i) => ({ id: i.id, words: i.m.words, headings: i.m.headings, sections: i.m.sections, faqs: i.m.faqQ, extLinks: i.m.extLinks, author: i.m.author, fields: i.fields })) };
}

// ---- 4. PROPOSAL IDEAS single-scenario pages ----
{
  const text = read("src/data/proposalIdeas.ts");
  const entries = splitBySlug(text);
  const items = entries.map((e) => ({ id: e.slug, m: metrics(e.text), fields: fieldCount(e.text, ["longStory", "setupIdeas", "tips", "timeline", "faqExtended", "faqs", "planningGuide", "destinationGuide", "costGuide", "photographyGuide", "decorationGuide", "mistakesToAvoidGuide", "afterProposalGuide", "realLoveStory", "seoContent", "proposalChecklist", "budgetBreakdown", "quickFacts", "locationGuide", "weatherGuide", "ringGuide", "luxuryUpgrades", "commonMistakes"]) }));
  const tpl = read("src/app/proposal-ideas/[slug]/page.tsx");
  const chrome = [{ f: "src/app/proposal-ideas/[slug]/page.tsx", words: metrics(tpl).words, headings: metrics(tpl).headings }];
  // which fields are populated cluster-wide
  const fieldCoverage = {};
  for (const k of Object.keys(items[0].fields)) fieldCoverage[k] = items.filter((i) => i.fields[k] > 0).length;
  result.proposalIdeas = { summary: summarize("proposal-ideas-scenarios", items), chrome, fieldCoverage, pages: items.map((i) => ({ id: i.id, words: i.m.words, headings: i.m.headings, sections: i.m.sections, faqs: i.m.faqQ, fields: i.fields })) };
}

// ---- 5. GIFTS UNDER-* (5 pages incl. imported data + section components) ----
{
  const extras = {
    "under-500": [],
    "under-1000": ["src/app/gifts/under-1000/_lazy-sections.tsx"],
    "under-2000": [],
    "under-5000": ["src/data/under-5000/giftData.ts", "src/components/gifts/under-5000/EEATSection.tsx", "src/components/gifts/under-5000/HowToChooseSection.tsx", "src/components/gifts/under-5000/RetailerSection.tsx"],
    "under-10000": ["src/data/under-10000/giftData.ts", "src/components/gifts/under-10000/EEATSection.tsx", "src/components/gifts/under-10000/HowToChooseSection.tsx", "src/components/gifts/under-10000/RetailerSection.tsx"],
  };
  const items = Object.keys(extras).map((p) => {
    const texts = [read(`src/app/gifts/${p}/page.tsx`), ...extras[p].map(read)];
    const text = texts.join("\n");
    const m = metrics(text);
    const titles = [];
    const re = /\[\s*['"]([A-Za-z][^'"]{3,70})['"]\s*,\s*\d+/g;
    let mm;
    while ((mm = re.exec(text))) titles.push(mm[1]);
    for (const mm of text.matchAll(/\b(?:title|name):\s*['"]([A-Za-z][^'"]{3,70})['"]/g)) titles.push(mm[1]);
    return { id: `/gifts/${p}`, m, titles: [...new Set(titles)] };
  });
  // cross-page item title overlap
  const overlap = [];
  for (let i = 0; i < items.length; i++)
    for (let j = i + 1; j < items.length; j++) {
      const a = new Set(items[i].titles.map((t) => t.toLowerCase()));
      const b = new Set(items[j].titles.map((t) => t.toLowerCase()));
      const shared = [...b].filter((t) => a.has(t));
      overlap.push({ a: items[i].id, b: items[j].id, shared: shared.length, ofA: a.size, ofB: b.size, examples: shared.slice(0, 8) });
    }
  result.gifts = { summary: summarize("gifts-price-tiers", items), itemTitles: Object.fromEntries(items.map((i) => [i.id, { count: i.titles.length, sample: i.titles.slice(0, 5) }])), overlap, pages: items.map((i) => ({ id: i.id, words: i.m.words, headings: i.m.headings, hTexts: i.m.hTexts, sections: i.m.sections, faqs: i.m.faqQ, intLinks: i.m.intLinks, extLinks: i.m.extLinks, ldjson: i.m.ldjson })) };
}

// ---- 6. ATTACHMENT STYLE (4 archetype pages) ----
{
  const paths = ["secure", "anxious", "avoidant", "fearful-avoidant"];
  const items = paths.map((p) => ({ id: `/attachment-style/${p}`, m: metrics(read(`src/app/attachment-style/${p}/page.tsx`)) }));
  result.attachmentStyle = { summary: summarize("attachment-style", items), pages: items.map((i) => ({ id: i.id, words: i.m.words, headings: i.m.headings, hTexts: i.m.hTexts, sections: i.m.sections, faqs: i.m.faqQ, intLinks: i.m.intLinks, extLinks: i.m.extLinks, ldjson: i.m.ldjson, author: i.m.author })) };
}

fs.writeFileSync(path.join(ROOT, ".tmp-stage2-result.json"), out(result));
console.log("done");
for (const k of Object.keys(result)) {
  if (k === "generatedAt") continue;
  const s = result[k].summary;
  console.log(`${k}: pages=${s.pages} words(min/avg/max)=${s.words.min}/${s.words.avg}/${s.words.max} headingsAvg=${s.headingsAvg} faqAvg=${s.faqAvg} intLinks=${s.intLinksAvg} extLinks=${s.extLinksAvg} ldjson=${s.ldjsonAvg} author=${s.authorMarked} simAvg=${s.similarity.avg} simMax=${s.similarity.max.v} (${s.similarity.max.a} ~ ${s.similarity.max.b})`);
}
