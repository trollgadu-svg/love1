// Phase 5 post-build validation: HTTP, canonicals, schema, redirect, sitemap, links, word counts.
const BASE = "http://127.0.0.1:3007";
const SITE = "https://www.myloveverse.com";
const OLD =
  "/relationship-advice/attachment-styles/attachment-styles-in-relationships";
const CLUSTER = [
  "/attachment-style",
  "/attachment-style/secure",
  "/attachment-style/anxious",
  "/attachment-style/avoidant",
  "/attachment-style/fearful-avoidant",
  "/attachment-style-test",
];
const CLUSTER_SCHEMA_PAGES = CLUSTER.slice(0, 5);

const out = { pages: {}, redirect: {}, sitemap: {}, links: {}, words: {} };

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
    .replace(/&nbsp;/gi, " ")
    .replace(/&rarr;|&rarrw;/gi, "->");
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

async function get(path, opts) {
  const res = await fetch(BASE + path, opts);
  return res;
}

(async () => {
  // 1) Page statuses, canonicals, JSON-LD
  const pageHtml = {};
  for (const p of CLUSTER) {
    const res = await get(p);
    const html = await res.text();
    pageHtml[p] = html;
    const can = (html.match(
      /<link rel="canonical" href="([^"]+)"/
    ) || [])[1];
    const ld = [...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
    )].map((m) => {
      const collect = (o) => {
        if (Array.isArray(o)) return o.flatMap(collect);
        if (o && typeof o === "object") {
          const base = o["@type"] ? [].concat(o["@type"]) : [];
          return base.concat(o["@graph"] ? collect(o["@graph"]) : []);
        }
        return ["UNKNOWN"];
      };
      try {
        const j = JSON.parse(m[1]);
        return { types: collect(j), ok: true };
      } catch (e) {
        return { types: ["PARSE_ERROR"], ok: false };
      }
    });
    const allTypes = ld.flatMap((x) => x.types);
    const main = (html.match(/<main[\s\S]*?<\/main>/) || [html])[0];
    out.pages[p] = {
      status: res.status,
      canonical: can,
      canonicalOk: can === SITE + p,
      jsonLdTypes: allTypes,
      jsonLdParseOk: ld.every((x) => x.ok),
      hasArticle: allTypes.includes("Article") || allTypes.includes("Quiz"),
      hasBreadcrumb: allTypes.includes("BreadcrumbList"),
      hasFaq: allTypes.includes("FAQPage"),
    };
    out.words[p] = wordCount(html);
    out.words[p + " [main only]"] = wordCount(main);
  }

  // 2) Old URL redirect (manual, no follow)
  const r = await get(OLD, { redirect: "manual" });
  out.redirect = {
    status: r.status,
    location: r.headers.get("location"),
    ok: [301, 307, 308].includes(r.status),
    targetOk: (r.headers.get("location") || "").endsWith("/attachment-style"),
  };

  // 3) Sitemap
  const sm = await (await get("/sitemap.xml")).text();
  out.sitemap = {
    hasHub: sm.includes(SITE + '/attachment-style"') || sm.includes(SITE + "/attachment-style<"),
    hasSecure: sm.includes(SITE + "/attachment-style/secure"),
    hasAnxious: sm.includes(SITE + "/attachment-style/anxious"),
    hasAvoidant: sm.includes(SITE + "/attachment-style/avoidant"),
    hasFearful: sm.includes(SITE + "/attachment-style/fearful-avoidant"),
    hasTest: sm.includes(SITE + "/attachment-style-test"),
    oldUrlAbsent: !sm.includes(OLD),
  };

  // 4) Internal links from cluster pages
  const hrefs = new Set();
  for (const p of CLUSTER) {
    for (const m of (pageHtml[p] || "").matchAll(/href="([^"]+)"/g)) {
      const href = m[1];
      if (!href.startsWith("/")) continue;
      if (/\.(jpg|jpeg|png|svg|webp|ico|xml|txt|json|css|js|map)([?#]|$)/i.test(href))
        continue;
      hrefs.add(href.split("#")[0].split("?")[0]);
    }
  }
  for (const href of [...hrefs].sort()) {
    const res = await get(href, { redirect: "manual" });
    out.links[href] = res.status;
  }

  console.log(JSON.stringify(out, null, 2));
})();
