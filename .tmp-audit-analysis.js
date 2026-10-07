/* Audit-only analysis: sitemap inventory + GSC 28d comparison. No site changes. */
const fs = require("fs");

const SITE = "https://www.myloveverse.com";
const SITEMAP = "audit-sitemap.xml";
const GSC_DIR = process.env.TEMP + "\\gsc-export";

// ---------- CSV parser ----------
function parseCSV(text) {
  const rows = [];
  let row = [], field = "", inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQ = false;
      } else field += c;
    } else if (c === '"') inQ = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c === "\r") { /* skip */ }
    else field += c;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.length && r.some((x) => x.trim() !== ""));
}

function num(s) {
  if (s == null) return null;
  s = String(s).trim();
  if (s === "") return null;
  if (s.endsWith("%")) return parseFloat(s);
  return parseFloat(s);
}

// ---------- Load sitemap ----------
const xml = fs.readFileSync(SITEMAP, "utf8");
const sitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const pathOf = (u) => u.replace(SITE, "").replace(/\/$/, "");


// ---------- Sections ----------
const STATIC_ROOTS = new Set([
  "", "about", "contact", "company", "editorial-policy", "affiliate-disclosure",
  "faq", "privacy-policy", "terms-and-conditions", "disclaimer", "sitemap",
  "share-your-story", "contact-us-surprise",
]);
const TOOL_ROOTS = new Set([
  "relationship-advisor", "gift-finder", "birthday-surprise", "anniversary-surprise",
  "proposal-surprise", "create-surprise-page", "love-letter-generator",
  "attachment-style-test",
]);

function sectionOf(path) {
  const seg = path.split("/").filter(Boolean);
  if (seg.length === 0) return "static/other";
  const s0 = seg[0];
  if (STATIC_ROOTS.has(s0)) return "static/other";
  if (TOOL_ROOTS.has(s0)) return "tools/surprise";
  if (s0.startsWith("would-you-rather")) return "would-you-rather";
  if (s0 === "attachment-style") return "attachment-style";
  return s0;
}

// ---------- Clusters ----------
const CITY_WORDS = new Set([
  "mumbai","bangalore","bengaluru","hyderabad","delhi","goa","kerala","visakhapatnam",
  "chennai","pune","kolkata","ooty","manali","shimla","udaipur","jaipur","kochi",
  "agra","lucknow","indore","ahmedabad","surat","nagpur","india","world",
]);

const LOVE_STORY_HUBS = new Set([
  "submit", "real-love-stories", "heartbreak-stories", "emotional-love-stories",
  "romantic-love-stories", "soulmate-stories", "college-love-stories",
  "proposal-stories", "long-distance-love-stories",
]);

const PI_HUBS = new Set([
  "beach-proposals", "adventure-proposals", "destination-proposals",
  "romantic-proposals", "surprise-proposals",
]);

function clusterOf(path) {
  const seg = path.split("/").filter(Boolean);
  if (seg.length === 0) return null;
  const s0 = seg[0], s1 = seg[1], s2 = seg[2];

  if (s0 === "proposal-ideas" && s1) {
    if (PI_HUBS.has(s1)) return { id: "pi-hub", name: "Proposal idea category hubs", risk: "medium" };
    if (s1 === "india" || s1.endsWith("-proposal-ideas"))
      return { id: "pi-city", name: "Proposal ideas city pages (city + template)", risk: "critical" };
    return { id: "pi-scenario", name: "Proposal single-scenario pages (object/place + template)", risk: "high" };
  }

  if (s0 === "date-ideas" && s1) {
    if (s1.endsWith("-anniversary"))
      return { id: "di-anniv", name: "Anniversary date scenario pages (scenario + template)", risk: "high" };
    if (s1.endsWith("-date-ideas") || s1 === "india" || s1 === "world")
      return { id: "di-hub", name: "Date idea category hubs", risk: "medium" };
    if (CITY_WORDS.has(s1))
      return { id: "di-city", name: "City date pages (city + template)", risk: "critical" };
    return { id: "di-other", name: "Date ideas other pages", risk: "medium" };
  }

  if (s0 === "travel") {
    if (!s1 || !s2) return { id: "travel-hub", name: "Travel hubs", risk: "low" };
    if (s1 === "honeymoon-destinations")
      return { id: "tr-honeymoon", name: "Honeymoon destination guides (place + template)", risk: "high" };
    if (s1 === "proposal-destinations")
      return { id: "tr-proposal", name: "Proposal destination guides (place + template)", risk: "high" };
    if (s1 === "romantic-destinations")
      return { id: "tr-romantic", name: "Romantic destination guides (place + template)", risk: "high" };
    return { id: "travel-other", name: "Travel other", risk: "medium" };
  }

  if (s0 === "love-stories" && s1) {
    if (LOVE_STORY_HUBS.has(s1)) return { id: "ls-hub", name: "Love story category hubs", risk: "medium" };
    return { id: "ls-story", name: "Individual story pages (story + template)", risk: "high" };
  }

  if (s0 === "relationship-advice" && s1) {
    if (!s2) return { id: "ra-hub", name: "Relationship advice category hubs", risk: "medium" };
    return { id: "ra-article", name: "Relationship advice articles", risk: "low" };
  }

  if (s0 === "quotes" && s1) return { id: "quotes-cat", name: "Quote category listicles", risk: "high" };
  if (s0 === "messages" && s1) return { id: "msg-cat", name: "Message category listicles", risk: "high" };
  if (s0 === "love-letters" && s1) return { id: "ll-cat", name: "Love letter category listicles", risk: "medium" };
  if (s0 === "proposal-speeches" && s1) return { id: "ps-cat", name: "Proposal speech category listicles", risk: "medium" };

  if (s0 === "gifts" && s1) {
    if (/^under-\d+$/.test(s1))
      return { id: "gifts-price", name: "Gift price-tier pages (budget + template)", risk: "critical" };
    return { id: "gifts-cat", name: "Gift category listicles", risk: "high" };
  }

  if (s0 === "compare" && s1) return { id: "compare", name: "Compare pages (X vs Y)", risk: "medium" };
  if (s0.startsWith("would-you-rather"))
    return { id: "wyr", name: "Would You Rather variants", risk: "high" };
  if (s0 === "attachment-style" && s1)
    return { id: "attach-arch", name: "Attachment style archetype pages", risk: "medium" };
  if (s0 === "love-tools" && s1) {
    if (s1 === "categories") return { id: "lt-hub", name: "Love tool category hubs", risk: "medium" };
    return { id: "lt-tool", name: "Love tools / calculators", risk: "low" };
  }
  if (s0 === "love-games" && s1) return { id: "lg", name: "Love games", risk: "low" };
  return null;
}

// ---------- GSC pages ----------
const pageRows = parseCSV(fs.readFileSync(GSC_DIR + "\\Pages.csv", "utf8"));
const gsc = {};
for (const r of pageRows.slice(1)) {
  const url = r[0].replace(/\/$/, "");
  gsc[url] = {
    clicks: num(r[1]), prevClicks: num(r[2]),
    impr: num(r[3]), prevImpr: num(r[4]),
    ctr: num(r[5]), prevCtr: num(r[6]),
    pos: num(r[7]), prevPos: num(r[8]),
  };
}

// ---------- Merged inventory ----------
const allPaths = new Set(sitemapUrls.map(pathOf));
const gscExtra = Object.keys(gsc)
  .map((u) => (u.startsWith(SITE) ? pathOf(u) : null))
  .filter((p) => p !== null && !allPaths.has(p));

const pages = [];
for (const u of sitemapUrls) {
  const path = pathOf(u);
  pages.push({
    url: u, path, section: sectionOf(path),
    cluster: clusterOf(path), inSitemap: true, gsc: gsc[u] || null,
  });
}
for (const p of gscExtra) {
  const full = SITE + p;
  pages.push({
    url: full, path: p, section: sectionOf(p),
    cluster: clusterOf(p), inSitemap: false, gsc: gsc[full],
  });
}

// ---------- Cannibalization groups (structural candidates) ----------
const CANNIB = [
  { primary: "/travel/honeymoon-destinations", similar: ["/travel/best-honeymoon-destinations"], intent: "best honeymoon destinations" },
  { primary: "/travel/proposal-destinations", similar: ["/travel/best-proposal-destinations"], intent: "best proposal destinations" },
  { primary: "/travel/romantic-destinations", similar: ["/travel/best-romantic-destinations"], intent: "best romantic destinations" },
  { primary: "/proposal-ideas", similar: ["/proposal-ideas/romantic-proposals", "/proposal-ideas/surprise-proposals"], intent: "romantic/surprise proposal ideas" },
  { primary: "/date-ideas", similar: ["/date-ideas/romantic-date-ideas", "/date-ideas/cute-date-ideas"], intent: "romantic date ideas" },
  { primary: "/attachment-style-test", similar: ["/relationship-advice/attachment-styles/attachment-styles-in-relationships", "/relationship-advice/attachment-styles"], intent: "attachment styles / test" },
  { primary: "/love-tools/love-percentage-calculator", similar: ["/love-games/love-calculator"], intent: "love percentage calculator" },
  { primary: "/messages/love-messages", similar: ["/messages/romantic-messages", "/messages/emotional-love-messages"], intent: "romantic love messages" },
  { primary: "/messages/good-morning-messages", similar: ["/messages/morning-texts-for-her", "/messages/morning-texts-for-him"], intent: "good morning texts" },
  { primary: "/messages/good-night-messages", similar: ["/messages/night-texts-for-her", "/messages/night-texts-for-him"], intent: "good night texts" },
  { primary: "/gifts/under-500", similar: ["/gifts/under-1000", "/gifts/under-2000", "/gifts/under-5000", "/gifts/under-10000"], intent: "gifts under budget" },
  { primary: "/would-you-rather-couples", similar: ["/would-you-rather-couples-funny", "/would-you-rather-couples-romantic", "/would-you-rather-couples-deep", "/would-you-rather-couples-spicy", "/would-you-rather-couples-long-distance", "/would-you-rather-couples-married", "/would-you-rather-new-couples"], intent: "would you rather questions for couples" },
  { primary: "/love-letters", similar: ["/love-letters/short-love-letters", "/love-letters/romantic-love-letters"], intent: "love letters examples" },
  { primary: "/quotes", similar: ["/quotes/romantic-love-quotes", "/quotes/short-love-quotes"], intent: "love quotes" },
  { primary: "/love-tools/relationship-compatibility-test", similar: ["/love-tools/marriage-compatibility-test", "/love-tools/crush-compatibility-test"], intent: "compatibility test" },
  { primary: "/relationship-advice/dating-tips/first-date-questions", similar: ["/date-ideas/first-date-ideas"], intent: "first date ideas/questions" },
];
const cannibMap = {};
for (const g of CANNIB) {
  cannibMap[g.primary] = { role: "primary", group: g };
  for (const s of g.similar) {
    if (!cannibMap[s] || cannibMap[s].role !== "primary")
      cannibMap[s] = { role: "similar", group: g };
  }
}


// ---------- Priority score (0-100, investigation priority only) ----------
function scorePage(p) {
  const g = p.gsc;
  const reasons = [];
  let score = 0;
  const clicks = g ? g.clicks : null;
  const impr = g ? g.impr : null;

  // 1. low/no clicks (0-20)
  if (clicks === null) { score += 18; reasons.push("no GSC row (no recorded impressions in 56d)"); }
  else if (clicks === 0) { score += 20; reasons.push("0 clicks"); }
  else if (clicks <= 2) { score += 15; reasons.push("very low clicks (" + clicks + ")"); }
  else if (clicks <= 5) { score += 10; reasons.push("low clicks (" + clicks + ")"); }
  else if (clicks <= 10) { score += 5; reasons.push("modest clicks (" + clicks + ")"); }

  // 2. very low impressions (0-15)
  if (impr === null) score += 15;
  else if (impr === 0) { score += 15; reasons.push("0 impressions"); }
  else if (impr < 50) { score += 12; reasons.push("very low impressions (" + impr + ")"); }
  else if (impr < 200) { score += 9; reasons.push("low impressions (" + impr + ")"); }
  else if (impr < 500) score += 5;
  else if (impr < 1000) score += 2;

  // 3. declining visibility (0-15)
  if (g && g.prevImpr != null && g.prevImpr >= 100 && g.impr != null) {
    const dImp = (g.impr - g.prevImpr) / g.prevImpr;
    if (dImp <= -0.5) { score += 10; reasons.push("impressions " + Math.round(dImp * 100) + "%"); }
    else if (dImp <= -0.3) { score += 7; reasons.push("impressions " + Math.round(dImp * 100) + "%"); }
  }
  if (g && g.prevClicks != null && g.prevClicks >= 10 && g.clicks != null) {
    const dCl = (g.clicks - g.prevClicks) / g.prevClicks;
    if (dCl <= -0.3) { score += 5; reasons.push("clicks " + Math.round(dCl * 100) + "%"); }
  }

  // 4. templated cluster (0-15)
  if (p.cluster) {
    const r = p.cluster.risk;
    if (r === "critical") { score += 15; reasons.push("highly templated cluster: " + p.cluster.name); }
    else if (r === "high") { score += 10; reasons.push("templated cluster: " + p.cluster.name); }
    else if (r === "medium") score += 5;
  }

  // 5. near-duplicate intent (0-10)
  const cann = cannibMap[p.path];
  if (cann && cann.role === "similar") { score += 10; reasons.push("possible cannibalization (similar page)"); }
  else if (cann && cann.role === "primary") score += 3;

  // 6. narrow programmatic variation (0-10)
  if (p.cluster && (p.cluster.id === "pi-city" || p.cluster.id === "di-city" || p.cluster.id === "gifts-price")) {
    score += 10; reasons.push("narrow programmatic variation (keyword + same template)");
  }

  // 7. weak standalone purpose (0-5)
  if (p.cluster && ["pi-scenario", "di-anniv", "ls-story"].indexOf(p.cluster.id) >= 0 &&
      (impr === null || impr < 100)) {
    score += 5; reasons.push("single-template page with near-zero visibility");
  }

  // protection adjustments (keep winners out of the critical band)
  if (clicks != null && clicks >= 25) score -= 15;
  else if (clicks != null && clicks >= 10) score -= 8;
  if (impr != null && impr >= 2000) score -= 8;
  else if (impr != null && impr >= 800) score -= 4;
  if (g && g.pos != null && g.pos <= 10 && impr != null && impr >= 300) score -= 5;

  score = Math.max(0, Math.min(100, Math.round(score)));
  return { score: score, reasons: reasons };
}

for (const p of pages) {
  const res = scorePage(p);
  p.score = res.score;
  p.reasons = res.reasons;
}

function band(s) {
  if (s >= 80) return "CRITICAL REVIEW";
  if (s >= 60) return "HIGH PRIORITY";
  if (s >= 40) return "MEDIUM PRIORITY";
  if (s >= 20) return "LOW PRIORITY";
  return "PROBABLY HEALTHY";
}


// ---------- Groups A-E ----------
const groupA = pages
  .filter((p) => (p.gsc && p.gsc.clicks === 0 && (p.gsc.impr == null || p.gsc.impr < 50)) || (!p.gsc && p.inSitemap))
  .sort((a, b) => ((a.gsc && a.gsc.impr) || -1) - ((b.gsc && b.gsc.impr) || -1));

const groupB = pages
  .filter((p) => p.gsc && p.gsc.impr != null && p.gsc.impr > 0 && p.gsc.impr < 200)
  .sort((a, b) => a.gsc.impr - b.gsc.impr);

const groupC = pages
  .filter((p) => p.gsc && p.gsc.impr != null && p.gsc.impr >= 200 && p.gsc.clicks === 0)
  .sort((a, b) => b.gsc.impr - a.gsc.impr);

const groupD = pages
  .filter((p) => p.gsc && p.gsc.impr != null && p.gsc.impr >= 300 && p.gsc.ctr != null && p.gsc.ctr <= 0.5)
  .sort((a, b) => b.gsc.impr - a.gsc.impr);

const groupE = pages
  .filter((p) => {
    if (!p.gsc) return false;
    const g = p.gsc;
    const impDrop = g.prevImpr >= 100 && g.impr != null && (g.impr - g.prevImpr) / g.prevImpr <= -0.3;
    const clkDrop = g.prevClicks >= 10 && g.clicks != null && (g.clicks - g.prevClicks) / g.prevClicks <= -0.3;
    return impDrop || clkDrop;
  })
  .sort((a, b) => {
    const da = a.gsc.prevImpr ? (a.gsc.impr - a.gsc.prevImpr) / a.gsc.prevImpr : 0;
    const db = b.gsc.prevImpr ? (b.gsc.impr - b.gsc.prevImpr) / b.gsc.prevImpr : 0;
    return da - db;
  });

// ---------- Protected ----------
const protectedPages = pages
  .filter((p) => {
    if (!p.gsc) return false;
    const g = p.gsc;
    const strongClicks = g.clicks >= 20;
    const strongImpr = g.impr >= 1000;
    const strongPos = g.pos != null && g.pos <= 12 && g.impr >= 300;
    const improving = g.prevClicks != null && g.prevClicks > 0 && g.clicks >= g.prevClicks * 1.5 && g.clicks >= 10;
    return strongClicks || strongImpr || strongPos || improving;
  })
  .sort((a, b) => b.gsc.clicks - a.gsc.clicks);

// ---------- Cluster aggregation ----------
const clusterAgg = {};
for (const p of pages) {
  if (!p.cluster) continue;
  const c = (clusterAgg[p.cluster.id] = clusterAgg[p.cluster.id] || {
    id: p.cluster.id, name: p.cluster.name, risk: p.cluster.risk, pages: 0,
    withGsc: 0, clicks: 0, prevClicks: 0, impr: 0, prevImpr: 0, zeroClick: 0, paths: [],
  });
  c.pages++;
  c.paths.push(p.path);
  if (p.gsc) {
    c.withGsc++;
    c.clicks += p.gsc.clicks || 0;
    c.prevClicks += p.gsc.prevClicks || 0;
    c.impr += p.gsc.impr || 0;
    c.prevImpr += p.gsc.prevImpr || 0;
    if (p.gsc.clicks === 0) c.zeroClick++;
  } else c.zeroClick++;
}

// ---------- Section aggregation ----------
const secAgg = {};
for (const p of pages) {
  const s = (secAgg[p.section] = secAgg[p.section] || {
    section: p.section, urls: 0, clicks: 0, prevClicks: 0, impr: 0, prevImpr: 0,
    withGsc: 0, zeroOrNoData: 0,
  });
  s.urls++;
  if (p.gsc) {
    s.withGsc++;
    s.clicks += p.gsc.clicks || 0;
    s.prevClicks += p.gsc.prevClicks || 0;
    s.impr += p.gsc.impr || 0;
    s.prevImpr += p.gsc.prevImpr || 0;
  } else s.zeroOrNoData++;
}


// ---------- Output ----------
const investigated = [...pages].sort(
  (a, b) => b.score - a.score || (((b.gsc && b.gsc.impr) || -1) - ((a.gsc && a.gsc.impr) || -1))
);

const out = {
  inventory: {
    totalSitemap: sitemapUrls.length,
    gscRows: Object.keys(gsc).length,
    gscNotInSitemap: gscExtra.length,
    sections: Object.fromEntries(Object.entries(secAgg).map(([k, v]) => [k, v.urls])),
    clusters: Object.fromEntries(
      Object.entries(clusterAgg).map(([k, v]) => [k, { name: v.name, pages: v.pages }])
    ),
  },
  groupA: groupA.map((p) => ({ path: p.path, impr: p.gsc ? p.gsc.impr : null })),
  groupB: groupB.map((p) => ({ path: p.path, impr: p.gsc.impr, clicks: p.gsc.clicks })),
  groupC: groupC.map((p) => ({ path: p.path, impr: p.gsc.impr, ctr: p.gsc.ctr, pos: p.gsc.pos })),
  groupD: groupD.map((p) => ({ path: p.path, impr: p.gsc.impr, ctr: p.gsc.ctr, pos: p.gsc.pos })),
  groupE: groupE.map((p) => ({
    path: p.path, clicks: p.gsc.clicks, prevClicks: p.gsc.prevClicks,
    impr: p.gsc.impr, prevImpr: p.gsc.prevImpr, pos: p.gsc.pos, prevPos: p.gsc.prevPos,
  })),
  protected: protectedPages.map((p) => ({
    path: p.path, clicks: p.gsc.clicks, impr: p.gsc.impr, ctr: p.gsc.ctr, pos: p.gsc.pos,
  })),
  clusters: clusterAgg,
  sections: secAgg,
  cannib: CANNIB,
  top: investigated.slice(0, 60).map((p) => ({
    path: p.path, section: p.section, cluster: p.cluster ? p.cluster.name : null,
    clicks: p.gsc ? p.gsc.clicks : null, prevClicks: p.gsc ? p.gsc.prevClicks : null,
    impr: p.gsc ? p.gsc.impr : null, prevImpr: p.gsc ? p.gsc.prevImpr : null,
    ctr: p.gsc ? p.gsc.ctr : null, pos: p.gsc ? p.gsc.pos : null,
    prevPos: p.gsc ? p.gsc.prevPos : null,
    score: p.score, band: band(p.score), reasons: p.reasons, inSitemap: p.inSitemap,
  })),
};
fs.writeFileSync(".tmp-audit-result.json", JSON.stringify(out, null, 1));

console.log("Sitemap URLs:", sitemapUrls.length, "| GSC rows:", Object.keys(gsc).length, "| GSC not in sitemap:", gscExtra.length);
console.log("\nSections:", JSON.stringify(out.inventory.sections));
console.log("\nClusters:", JSON.stringify(out.inventory.clusters, null, 0));
console.log("\nTop 60 investigation candidates:");
for (const t of out.top) {
  console.log(
    String(t.score).padStart(3), band(t.score).padEnd(17),
    t.path.padEnd(72),
    "cl:", String(t.clicks == null ? "-" : t.clicks).padStart(4), "/", String(t.prevClicks == null ? "-" : t.prevClicks).padStart(4),
    "impr:", String(t.impr == null ? "-" : t.impr).padStart(5), "/", String(t.prevImpr == null ? "-" : t.prevImpr).padStart(5),
    "ctr:", String(t.ctr == null ? "-" : t.ctr).padStart(5),
    "pos:", String(t.pos == null ? "-" : t.pos).padStart(6),
    "|", t.reasons.slice(0, 2).join("; ")
  );
}
console.log("\nGroupA:", groupA.length, "GroupB:", groupB.length, "GroupC:", groupC.length,
  "GroupD:", groupD.length, "GroupE:", groupE.length, "Protected:", protectedPages.length);

