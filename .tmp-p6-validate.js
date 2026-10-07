// Phase 6 post-build validation: 15 rewritten proposal pages + 5 protected pages.
const BASE = "http://127.0.0.1:3008";
const SITE = "https://www.myloveverse.com";

const TARGETS = [
  "airport-surprise-proposal",
  "memory-lane-proposal",
  "rain-proposal-idea",
  "photo-gallery-proposal",
  "surprise-ring-box-proposal",
  "boat-lake-proposal",
  "aquarium-proposal",
  "campfire-proposal",
  "library-proposal",
  "helicopter-proposal",
  "mountain-view-proposal",
  "starry-night-proposal",
  "private-island-proposal",
  "snowfall-proposal",
  "cinema-hall-proposal",
];
const PROTECTED = [
  "beach-sunset-proposal",
  "luxury-hotel-room-proposal",
  "rooftop-candlelight-proposal",
  "proposal-during-vacation",
  "hot-air-balloon-proposal",
];
const PATHS = [...TARGETS, ...PROTECTED].map((s) => "/proposal-ideas/" + s);

// Shared DEFAULT_* sentences that must NOT be the body source on the 15 rewritten pages
const FINGERPRINTS = [
  "Breathtaking natural or architectural backdrop",
  "Start with the moment you first knew",
  "Checklist item for this step",
  "How To Plan A",
  "This proposal is perfect for couples who value",
  "Private musician, or a curated playlist",
  "Confirm the venue and access",
  "Forgetting a weather backup",
  "Arrival and anticipation",
];

const out = { pages: {}, sitemap: {}, links: {}, faq: {} };

function decode(t) {
  return t
    .replace(/&#x27;|&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&ldquo;|&rdquo;/gi, '"')
    .replace(/&lsquo;|&rsquo;/gi, "'")
    .replace(/&mdash;|&ndash;/gi, "-")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&nbsp;/gi, " ");
}

function wordCount(html) {
  let h = html
    .replace(/<header[\s\S]*?<\/header>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");
  h = decode(h.replace(/<[^>]*>/g, " "));
  const words = h.match(/[A-Za-z0-9][A-Za-z0-9'’\-’.%/]*\w/g) || [];
  return words.length;
}

const get = (path, opts) => fetch(BASE + path, opts);

(async () => {
  const pageHtml = {};
  const allFaqQuestions = [];

  for (const p of PATHS) {
    const res = await get(p);
    const html = await res.text();
    pageHtml[p] = html;
    const can = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    const ld = [...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
    )].map((m) => {
      try {
        return { json: JSON.parse(m[1]), ok: true };
      } catch (e) {
        return { json: null, ok: false };
      }
    });
    const collect = (o) => {
      if (Array.isArray(o)) return o.flatMap(collect);
      if (o && typeof o === "object") {
        const base = o["@type"] ? [].concat(o["@type"]) : [];
        return base.concat(o["@graph"] ? collect(o["@graph"]) : []);
      }
      return ["UNKNOWN"];
    };
    const allTypes = ld.flatMap((x) => collect(x.json));
    // FAQ questions from FAQPage schema
    const faqQuestions = [];
    const findFaq = (o) => {
      if (Array.isArray(o)) return o.forEach(findFaq);
      if (o && typeof o === "object") {
        if (o["@type"] === "FAQPage" && Array.isArray(o.mainEntity)) {
          for (const q of o.mainEntity) if (q && q.name) faqQuestions.push(q.name);
        }
        Object.values(o).forEach(findFaq);
      }
    };
    ld.forEach((x) => x.json && findFaq(x.json));
    if (faqQuestions.length) {
      out.faq[p] = faqQuestions.length;
      allFaqQuestions.push(...faqQuestions.map((q) => [p, q]));
    }
    const main = (html.match(/<main[\s\S]*?<\/main>/) || [html])[0];
    const isTarget = TARGETS.some((s) => p.endsWith(s));
    const fpHits = isTarget ? FINGERPRINTS.filter((f) => main.includes(f)) : [];
    out.pages[p] = {
      status: res.status,
      canonical: can,
      canonicalOk: can === SITE + p,
      jsonLdParseOk: ld.length > 0 && ld.every((x) => x.ok),
      jsonLdTypes: allTypes,
      hasArticle: allTypes.includes("Article"),
      hasBreadcrumb: allTypes.includes("BreadcrumbList"),
      hasFaq: allTypes.includes("FAQPage"),
      faqCount: faqQuestions.length,
      defaultFingerprintHits: fpHits,
      mainWords: wordCount(main),
      totalWords: wordCount(html),
    };
  }

  // FAQ cross-page uniqueness
  const seen = new Map();
  const dupes = [];
  for (const [p, q] of allFaqQuestions) {
    if (seen.has(q)) dupes.push({ question: q, pages: [seen.get(q), p] });
    else seen.set(q, p);
  }
  out.faq.totalQuestions = allFaqQuestions.length;
  out.faq.duplicates = dupes;

  // Sitemap
  const sm = await (await get("/sitemap.xml")).text();
  out.sitemap.present = sm.length > 0;
  out.sitemap.missingTargets = TARGETS.filter(
    (s) => !sm.includes(SITE + "/proposal-ideas/" + s)
  );
  out.sitemap.missingProtected = PROTECTED.filter(
    (s) => !sm.includes(SITE + "/proposal-ideas/" + s)
  );

  // Internal links from all 20 pages
  const hrefs = new Set();
  for (const p of PATHS) {
    for (const m of (pageHtml[p] || "").matchAll(/href="([^"]+)"/g)) {
      const href = m[1];
      if (!href.startsWith("/")) continue;
      if (/\.(jpg|jpeg|png|svg|webp|ico|xml|txt|json|css|js|map)([?#]|$)/i.test(href)) continue;
      hrefs.add(href.split("#")[0].split("?")[0]);
    }
  }
  for (const href of [...hrefs].sort()) {
    try {
      const res = await get(href);
      out.links[href] = res.status;
    } catch (e) {
      out.links[href] = "ERROR:" + e.message;
    }
  }
  out.links.broken = Object.entries(out.links).filter(
    ([, s]) => s !== 200 && s !== 400 && !String(s).startsWith("4")
  );
  // note: record all non-200 explicitly
  out.links.non200 = Object.entries(out.links).filter(([h, s]) => h !== "broken" && h !== "non200" && s !== 200);

  console.log(JSON.stringify(out, null, 2));
})().catch((e) => {
  console.error("VALIDATION_ERROR", e);
  process.exit(1);
});
