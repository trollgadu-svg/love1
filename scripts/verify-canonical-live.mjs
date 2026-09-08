/**
 * Temporary validation script — LoveVerse Phase 3.2 Canonical Domain Audit.
 * v3: uses global fetch with redirect:manual. Extracts the canonical tag and
 * re-requests the canonical URL to verify it resolves directly with HTTP 200.
 *
 * Usage:
 *   node scripts/verify-canonical-live.mjs [--base=http://localhost:3000] [--paths=/a,/b] [--out=file.json]
 */
const fs = await import("node:fs");

const WWW = "https://www.myloveverse.com";
const REQ_TIMEOUT_MS = 40000;

function argValue(name, dflt) {
  for (const a of process.argv) {
    if (a.startsWith(`--${name}=`)) return a.split("=", 2)[1];
  }
  return dflt;
}

const base = argValue("base", WWW).replace(/\/+$/, "");

const defaultPaths = [
  "/",
  "/messages/paragraphs-for-girlfriend/2",
  "/quotes/friendship-love-quotes/3",
  "/quotes/quotes-for-wife/6",
  "/messages/paragraphs-for-wife/2",
  "/messages/love-messages/2",
  "/quotes/romantic-love-quotes/2",
  "/quotes/quotes-for-husband/4",
  "/relationship-advice",
  "/quotes",
  "/quotes/anniversary-quotes",
  "/messages",
  "/messages/love-messages",
  "/travel",
  "/travel/romantic-destinations",
  "/proposal-ideas",
  "/love-letters",
  "/love-letter-generator",
  "/gifts",
  "/love-games/love-calculator",
  "/about",
  "/privacy-policy",
  "/sitemap",
];

const paths = argValue("paths", defaultPaths.join(","))
  .split(",")
  .map((p) => p.trim() || "/");

function extractCanonicals(html) {
  const out = [];
  const re = /<link[^>]*rel=["']canonical["'][^>]*>/gi;
  let m;
  while ((m = re.exec(html))) {
    const href = m[0].match(/href=["']([^"']+)["']/i);
    if (href) out.push(href[1]);
  }
  return out;
}

class AbortControllerSafe {
  constructor(ms) {
    this.controller = new AbortController();
    this.timer = setTimeout(() => this.controller.abort(), ms);
  }
  get signal() {
    return this.controller.signal;
  }
  clear() {
    clearTimeout(this.timer);
  }
}

async function fetchStatus(url) {
  const ctrl = new AbortControllerSafe(REQ_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      redirect: "manual",
      headers: {
        "user-agent":
          "LoveVerse-Canonical-Audit/3.2 (canonical domain validation)",
        accept: "text/html,application/xhtml+xml,application/xml,*/*",
        "accept-encoding": "identity",
      },
      signal: ctrl.signal,
    });
    const body = await res.text();
    return {
      status: res.status,
      location: res.headers.location || null,
      body,
    };
  } finally {
    ctrl.clear();
  }
}

let passed = 0;
let erroneous = 0;
const results = [];

for (const p of paths) {
  const clean = p.startsWith("/") ? p : `/${p}`;
  const url = `${base}${clean}`;
  try {
    const page = await fetchStatus(url);
    const canonicals = extractCanonicals(page.body);
    const canonical = canonicals.length === 1 ? canonicals[0] : null;
    const isWww = canonical?.startsWith(WWW + "/") || canonical === WWW;
    const isBare = /^https:\/\/myloveverse\.com/.test(canonical || "");
    const isHttp = /^http:\/\//.test(canonical || "");
    const isPreview =
      /https:\/\/[a-z0-9-]+(-git-)?[a-z0-9-]*\.(now\.sh|vercel\.app)/i.test(
        canonical || ""
      );

    let canonicalInfo = { status: -1, location: null };
    if (canonical) {
      const r = await fetchStatus(canonical);
      canonicalInfo = { status: r.status, location: r.location };
    }

    const ok =
      page.status === 200 &&
      isWww &&
      !isBare &&
      !isHttp &&
      !isPreview &&
      canonicalInfo.status === 200 &&
      canonicalInfo.location === null &&
      canonicals.length === 1;

    if (ok) passed++;

    results.push({
      url,
      page_status: page.status,
      page_location: page.location,
      canonicalsOnPage: canonicals.length,
      canonical,
      canonical_uses_www: Boolean(isWww),
      canonical_is_bare: Boolean(isBare),
      canonical_is_http: Boolean(isHttp),
      canonical_is_preview: Boolean(isPreview),
      canonical_final_status: canonicalInfo.status,
      canonical_location: canonicalInfo.location,
      PASS: ok,
    });

    console.log(
      `${ok ? "PASS" : "FAIL"} | page=${page.status}${page.location ? ` -> ${page.location}` : ""} | canonical=${canonical || "NONE"} | canonicalStatus=${canonicalInfo.status}${canonicalInfo.location ? ` -> ${canonicalInfo.location}` : ""}`
    );
  } catch (e) {
    erroneous++;
    results.push({ url, error: String(e), PASS: false });
    console.log(`ERROR | ${url} | ${String(e).slice(0, 160)}`);
  }
}

const redirectCount = results.filter((r) => r.page_location !== null).length;
const incorrectCount = results.filter((r) => !r.PASS && !r.error).length;

console.log("\n=== CANONICAL VERIFICATION SUMMARY ===");
console.log(`Base tested: ${base}`);
console.log(`Pages tested: ${paths.length}`);
console.log(`Correct (www, self, direct 200): ${passed}`);
console.log(`Pages that redirect (not direct 200): ${redirectCount}`);
console.log(`Pages with incorrect/redirecting canonical: ${incorrectCount}`);
console.log(`Errors: ${erroneous}`);

fs.writeFileSync(
  argValue("out", "canonical-audit-live-results.json"),
  JSON.stringify(results, null, 2)
);
process.exit(passed === paths.length ? 0 : 1);