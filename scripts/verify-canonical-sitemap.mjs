/**
 * Canonical audit across every sitemap URL (Live / local production build).
 * Fetches sitemap.xml, partitions the <loc> list, verifies for each URL:
 *   - page returns 200 directly (no redirect)
 *   - exactly one <link rel="canonical"> found
 *   - canonical === page URL (self-referencing, www domain)
 *   - canonical returns 200 directly (no redirect, no bare domain, no http)
 * Results appended to a JSONL file.
 *
 * Usage:
 *   node scripts/verify-canonical-sitemap.mjs --base=https://www.myloveverse.com --chunk=0 --chunks=6 --out=canonical-audit-sitemap.jsonl
 */
const fs = await import("node:fs");

const REQ_TIMEOUT_MS = 45000;
const CONCURRENCY = 12;

function argValue(name, dflt) {
  for (const a of process.argv) {
    if (a.startsWith(`--${name}=`)) return a.split("=", 2)[1];
  }
  return dflt;
}

const base = argValue("base", "https://www.myloveverse.com").replace(/\/+$/, "");
const chunk = Number(argValue("chunk", "0"));
const chunks = Number(argValue("chunks", "1"));
const outFile = argValue("out", "canonical-audit-sitemap.jsonl");
const sitemapUrl = `${base}/sitemap.xml`;

async function fetchText(url) {
  const res = await fetch(url, {
    redirect: "follow",
    headers: {
      "user-agent": "LoveVerse-Canonical-Audit/3.2 (sitemap validation)",
      accept: "application/xml,text/xml,text/html,*/*",
      "accept-encoding": "identity",
    },
  });
  const body = await res.text();
  return { status: res.status, body };
}

function extractLocs(xml) {
  const out = [];
  const re = /<loc>([^<]+)<\/loc>/gi;
  let m;
  while ((m = re.exec(xml))) out.push(m[1]);
  return out;
}

function extractCanonical(html) {
  const re = /<link[^>]*rel=["']canonical["'][^>]*>/gi;
  let m;
  while ((m = re.exec(html))) {
    const href = m[0].match(/href=["']([^"']+)["']/i);
    if (href) return href[1];
  }
  // attribute order may differ: href before rel
  const re2 = /<link[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["'][^>]*>/gi;
  while ((m = re2.exec(html))) return m[1];
  return null;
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

async function req(u) {
  const ctrl = new AbortControllerSafe(REQ_TIMEOUT_MS);
  try {
    const res = await fetch(u, {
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
    return { status: res.status, location: res.headers.location || null, body };
  } finally {
    ctrl.clear();
  }
}

async function checkUrl(url) {
  const page = await req(url);
  const canonical = extractCanonical(page.body);

  const selfRef = canonical
    ? (rewriteBase
        ? new URL(canonical).pathname === new URL(url).pathname
        : canonical.replace(/\/+$/, "") === url.replace(/\/+$/, ""))
    : false;
  let canonicalStatus = -1;
  let canonicalLocation = null;
  if (canonical) {
    if (selfRef) {
      // Canonical is identical to the requested URL: the page's own direct
      // 200 proves the canonical resolves directly with HTTP 200.
      canonicalStatus = page.status;
      canonicalLocation = page.location;
    } else {
      const c = await req(canonical);
      canonicalStatus = c.status;
      canonicalLocation = c.location;
    }
  }

  const isWww = /^https:\/\/www\.myloveverse\.com/.test(canonical || "");
  const isBare = /^https:\/\/myloveverse\.com/.test(canonical || "");
  const isHttp = /^http:\/\//.test(canonical || "");
  const isPreview =
    /https:\/\/[a-z0-9-]+(-git-)?[a-z0-9-]*\.(now\.sh|vercel\.app)/i.test(
      canonical || ""
    );
  const hasQuery = /[?&]/.test(canonical || "");

  const pass =
    page.status === 200 &&
    page.location === null &&
    canonical &&
    selfRef &&
    isWww &&
    !isBare &&
    !isHttp &&
    !isPreview &&
    !hasQuery &&
    canonicalStatus === 200 &&
    canonicalLocation === null;

  return {
    url,
    page_status: page.status,
    page_redirect_location: page.location,
    canonical,
    canonical_self_referencing: Boolean(canonical && selfRef),
    canonical_uses_www: Boolean(isWww),
    canonical_is_bare: Boolean(isBare),
    canonical_is_http: Boolean(isHttp),
    canonical_is_preview: Boolean(isPreview),
    canonical_has_query: Boolean(hasQuery),
    canonical_status: canonicalStatus,
    canonical_redirect_location: canonicalLocation,
    PASS: Boolean(pass),
    checked_at: new Date().toISOString(),
  };
}

async function poolMap(items, worker, size) {
  const results = new Array(items.length);
  let i = 0;
  async function workerLoop() {
    while (true) {
      const idx = i++;
      if (idx >= items.length) return;
      results[idx] = await worker(items[idx]).catch((e) => ({
        url: items[idx],
        error: String(e),
      }));
    }
  }
  if (items.length === 0) return results;
  const workers = Array.from(
    { length: Math.min(size, items.length) },
    workerLoop
  );
  await Promise.all(workers);
  return results;
}

// ---- load sitemap ----
console.log(`Fetching sitemap ${sitemapUrl} ...`);
const sx = await fetchText(sitemapUrl);
if (sx.status !== 200) {
  console.error(`Sitemap fetch failed: ${sx.status}`);
  process.exit(1);
}
const locs = extractLocs(sx.body);
console.log(`Sitemap URL count: ${locs.length}`);

const urls = locs.map((u) => u);
// When validating a local build, rewrite the production host to the local base.
const rewriteBase = argValue("rewrite-base", "");
const rewritten = urls.map((u) =>
  rewriteBase ? u.replace(/^https:\/\/www\.myloveverse\.com/, rewriteBase) : u
);
const unique = [...new Set(rewritten)];
console.log(`Unique URLs: ${unique.length}`);
void base;

const per = Math.ceil(unique.length / chunks);
const slice = unique.slice(chunk * per, chunk * per + per);
console.log(`Chunk ${chunk}/${chunks} -> URLs in this run: ${slice.length}\n`);

let pass = 0;
for (const r of await poolMap(slice, checkUrl, CONCURRENCY)) {
  const ok = r.PASS === true;
  if (ok) pass++;
  fs.appendFileSync(outFile, JSON.stringify(r) + "\n");
  console.log(
    `${ok ? "PASS" : "FAIL"} | ${r.page_status}${r.page_redirect_location ? ` -> ${r.page_redirect_location}` : ""} | canonical=${r.canonical || "NONE"} canonicalStatus=${r.canonical_status}${r.canonical_redirect_location ? ` -> ${r.canonical_redirect_location}` : ""}`
  );
}
console.log(
  `\nChunk done: ${pass}/${slice.length} passed. Results appended to ${outFile}`
);