#!/usr/bin/env node
/**
 * PRODUCTION SEO CRAWLER v2 — Phase 30
 *
 * RULES (NON-NEGOTIABLE):
 * 1. NEVER parse source files (.tsx, .ts, metadata objects, generateMetadata, layouts)
 * 2. ONLY inspect the rendered DOM via Playwright after JavaScript hydration
 * 3. The sitemap is the source of truth for URLs to crawl
 * 4. Before reporting a missing tag, re-read the DOM to confirm it's truly absent
 *
 * Reports generated:
 *   - seo-report.json       (full per-page data + summary)
 *   - critical-issues.json  (only real issues after confidence validation)
 *   - duplicates.json       (duplicate titles, descriptions, H1s)
 *   - performance-report.json (response times, page sizes, slow pages)
 *   - summary.md            (Markdown summary with score)
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const http = require('http');
const { execSync, spawn } = require('child_process');

// ============================================================
// Configuration
// ============================================================
const BASE_URL = 'http://localhost:3000';
const PRODUCTION_URL = 'https://myloveverse.com';
const PORT = 3000;
const OUTPUT_DIR = __dirname;
const CONCURRENCY = 3; // conservative for accurate measurements
const NAV_TIMEOUT = 30000;
const DEBUG_SAMPLE_SIZE = 20;

const DEBUG_DIR = path.join(OUTPUT_DIR, 'seo-debug-snapshots');

const EXCLUDED_PATTERNS = [
  '/admin', '/login', '/register', '/dashboard', '/my-proposals', '/p/',
  '/api/', '/_next/', '/robots.txt', '/favicon',
];

// ============================================================
// Helpers
// ============================================================

function shouldCrawl(url) {
  try {
    const pathname = new URL(url).pathname;
    return !EXCLUDED_PATTERNS.some(p => pathname.startsWith(p) || pathname.includes(p));
  } catch { return false; }
}

function categorizeLink(href, baseUrl) {
  try {
    const url = new URL(href, baseUrl);
    const fullUrl = url.href;
    if (fullUrl.startsWith(PRODUCTION_URL) || fullUrl.startsWith(BASE_URL) ||
        (url.hostname === 'localhost' && !fullUrl.startsWith(BASE_URL))) {
      if (url.hash) return 'internal_anchor';
      return 'internal';
    }
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') return 'internal';
      return 'external';
    }
    if (href.startsWith('/') || href.startsWith('.')) return 'internal';
    if (href.startsWith('#')) return 'anchor';
    if (href.startsWith('mailto:')) return 'email';
    if (href.startsWith('tel:')) return 'phone';
    return 'other';
  } catch { return 'unknown'; }
}

function extractDomain(url) {
  try { return new URL(url).hostname; } catch { return ''; }
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ============================================================
// 1. Build & Start
// ============================================================

function runBuild() {
  console.log('🏗️  Running next build...\n');
  execSync('npx next build', { cwd: __dirname, stdio: 'inherit' });
  console.log('\n✅ Build complete\n');
}

function startServer() {
  return new Promise((resolve, reject) => {
    const server = spawn('npx', ['next', 'start', '-p', String(PORT)], {
      cwd: __dirname,
      stdio: ['ignore', 'pipe', 'pipe'],
      shell: true,
    });

    let started = false;

    server.stdout.on('data', (data) => {
      const msg = data.toString();
      process.stdout.write(msg);
      if (!started && (msg.toLowerCase().includes('started') || msg.toLowerCase().includes('ready') || msg.toLowerCase().includes('listening'))) {
        started = true;
        resolve(server);
      }
    });

    server.stderr.on('data', (data) => {
      const msg = data.toString();
      process.stderr.write(msg);
    });

    server.on('error', reject);

    setTimeout(() => {
      if (!started) { started = true; resolve(server); }
    }, 30000);
  });
}

function waitForServer(url, maxRetries = 30) {
  return new Promise((resolve, reject) => {
    let attempts = 0;
    const check = () => {
      attempts++;
      http.get(url, () => resolve(true)).on('error', () => {
        if (attempts >= maxRetries) reject(new Error(`Server not ready after ${maxRetries}s`));
        else setTimeout(check, 1000);
      });
    };
    check();
  });
}

// ============================================================
// 2. Fetch sitemap.xml
// ============================================================

async function fetchSitemapUrls() {
  console.log('\n📄 Fetching sitemap.xml...\n');
  let xml = '';
  for (const pathname of ['/sitemap.xml', '/sitemap', '/sitemap/index.xml']) {
    try {
      const resp = await new Promise((resolve, reject) => {
        http.get(`${BASE_URL}${pathname}`, (res) => {
          let data = '';
          res.on('data', (chunk) => data += chunk);
          res.on('end', () => resolve({ status: res.statusCode, data }));
        }).on('error', reject);
      });
      if (resp.status === 200 && (resp.data.includes('<urlset') || resp.data.includes('<sitemapindex'))) {
        xml = resp.data;
        console.log(`  Fetched from ${pathname} (${resp.data.length} bytes)`);
        break;
      }
    } catch (e) { /* try next */ }
  }

  if (!xml) {
    console.error('❌ Could not fetch sitemap.xml from the server');
    return [];
  }

  const urls = [];

  // Check if it's a sitemap index
  if (xml.includes('<sitemapindex')) {
    const indexMatches = xml.match(/<loc>([^<]+)<\/loc>/g);
    if (indexMatches) {
      for (const match of indexMatches) {
        const loc = match.replace(/<loc>/, '').replace(/<\/loc>/, '').trim();
        try {
          const resp = await new Promise((resolve, reject) => {
            http.get(loc, (res) => {
              let data = '';
              res.on('data', (chunk) => data += chunk);
              res.on('end', () => resolve({ data }));
            }).on('error', reject);
          });
          const nestedMatches = resp.data.match(/<loc>([^<]+)<\/loc>/g);
          if (nestedMatches) {
            for (const m of nestedMatches) {
              urls.push(m.replace(/<loc>/, '').replace(/<\/loc>/, ''));
            }
          }
        } catch (e) { /* skip */ }
      }
    }
  } else {
    // Direct sitemap
    const urlMatches = xml.match(/<loc>([^<]+)<\/loc>/g);
    if (urlMatches) {
      for (const match of urlMatches) {
        urls.push(match.replace(/<loc>/, '').replace(/<\/loc>/, '').trim());
      }
    }
  }

  // Deduplicate and normalize — strip trailing slash for consistency
  const normalized = [...new Set(urls)].map(u => u.replace(/\/$/, '')).sort();
  console.log(`  Found ${normalized.length} unique URLs in sitemap\n`);
  return normalized;
}

// ============================================================
// 3. Crawl a single page — DOM ONLY
// ============================================================

async function crawlPage(browser, pageUrl, isDebug = false) {
  const context = await browser.newContext({
    userAgent: 'LoveVerse-SEO-Crawler/2.0',
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  const result = {
    url: pageUrl,
    path: new URL(pageUrl).pathname,
    status: null,
    finalUrl: null,
    redirectChain: [],
    responseTime: null,
    pageSize: null,
    title: null,
    metaDescription: null,
    canonical: null,
    robots: null,
    h1s: [],
    h2s: [],
    ogTitle: null,
    ogDescription: null,
    ogImage: null,
    ogUrl: null,
    twitterCard: null,
    twitterTitle: null,
    twitterImage: null,
    twitterDescription: null,
    jsonld: [],
    images: [],
    internalLinks: [],
    externalLinks: [],
    brokenImages: [],
    brokenLinks: [],
    hasHreflang: false,
    hreflangs: [],
    hasViewport: false,
    hasCharset: false,
    language: null,
    errors: [],
    warnings: [],
  };

  const startTime = Date.now();

  try {
    // Track redirects by listening to requests
    const redirectChain = [];
    page.on('response', (response) => {
      const status = response.status();
      if (status >= 300 && status < 400) {
        const req = response.request();
        const location = response.headers()['location'] || '';
        redirectChain.push({
          from: req.url(),
          status,
          location,
        });
      }
    });

    const response = await page.goto(pageUrl, {
      waitUntil: 'networkidle',
      timeout: NAV_TIMEOUT,
    });

    result.responseTime = Date.now() - startTime;
    result.redirectChain = redirectChain;

    if (response) {
      result.status = response.status();
      result.finalUrl = page.url();

      // Page size from response headers
      const contentLength = response.headers()['content-length'];
      if (contentLength) {
        result.pageSize = parseInt(contentLength, 10);
      }
    }

    // If no Content-Length header, estimate via JS
    if (!result.pageSize) {
      result.pageSize = await page.evaluate(() => document.documentElement.outerHTML.length);
    }

    // Check for redirect
    if (result.finalUrl !== pageUrl) {
      result.warnings.push({
        type: 'redirect',
        message: `Redirected from ${pageUrl} to ${result.finalUrl}`,
      });
    }

    // --- Extract ALL data from rendered DOM ---

    // Title
    result.title = await page.title();

    // Meta description
    const metaDesc = await page.$('meta[name="description"]');
    if (metaDesc) result.metaDescription = await metaDesc.getAttribute('content');

    // Charset
    const charset = await page.$('meta[charset]');
    result.hasCharset = !!charset;

    // Viewport
    const viewport = await page.$('meta[name="viewport"]');
    result.hasViewport = !!viewport;

    // Language
    const htmlEl = await page.$('html');
    if (htmlEl) {
      const lang = await htmlEl.getAttribute('lang');
      if (lang) result.language = lang;
    }

    // Canonical
    const canon = await page.$('link[rel="canonical"]');
    if (canon) result.canonical = await canon.getAttribute('href');

    // Robots meta
    const robotsMeta = await page.$('meta[name="robots"]');
    if (robotsMeta) result.robots = await robotsMeta.getAttribute('content');

    // Hreflangs
    const hreflangs = await page.$$('link[rel="alternate"][hreflang]');
    if (hreflangs.length > 0) {
      result.hasHreflang = true;
      for (const hl of hreflangs) {
        const hreflang = await hl.getAttribute('hreflang');
        const href = await hl.getAttribute('href');
        if (hreflang && href) result.hreflangs.push({ hreflang, href });
      }
    }

    // H1s
    const h1Elements = await page.$$('h1');
    for (const h1 of h1Elements) {
      const text = (await h1.textContent() || '').trim();
      if (text) result.h1s.push(text);
    }

    // H2s
    const h2Elements = await page.$$('h2');
    for (const h2 of h2Elements) {
      const text = (await h2.textContent() || '').trim();
      if (text) result.h2s.push(text);
    }

    // Open Graph
    const ogTitle = await page.$('meta[property="og:title"]');
    if (ogTitle) result.ogTitle = await ogTitle.getAttribute('content');
    const ogDesc = await page.$('meta[property="og:description"]');
    if (ogDesc) result.ogDescription = await ogDesc.getAttribute('content');
    const ogImage = await page.$('meta[property="og:image"]');
    if (ogImage) result.ogImage = await ogImage.getAttribute('content');
    const ogUrl = await page.$('meta[property="og:url"]');
    if (ogUrl) result.ogUrl = await ogUrl.getAttribute('content');

    // Twitter Card
    const twCard = await page.$('meta[name="twitter:card"]');
    if (twCard) result.twitterCard = await twCard.getAttribute('content');
    const twTitle = await page.$('meta[name="twitter:title"]');
    if (twTitle) result.twitterTitle = await twTitle.getAttribute('content');
    const twImage = await page.$('meta[name="twitter:image"]');
    if (twImage) result.twitterImage = await twImage.getAttribute('content');
    const twDesc = await page.$('meta[name="twitter:description"]');
    if (twDesc) result.twitterDescription = await twDesc.getAttribute('content');

    // JSON-LD
    const jsonldScripts = await page.$$('script[type="application/ld+json"]');
    for (const script of jsonldScripts) {
      try {
        const text = await script.textContent();
        if (text) {
          const parsed = JSON.parse(text);
          result.jsonld.push(parsed);
        }
      } catch (e) { /* invalid JSON-LD — skip */ }
    }

    // Images
    const imgElements = await page.$$('img');
    for (const img of imgElements) {
      const src = await img.getAttribute('src');
      const alt = await img.getAttribute('alt');
      const loading = await img.getAttribute('loading');
      result.images.push({
        src: src || '',
        alt: alt !== null ? alt : null,
        loading: loading || null,
        hasAlt: alt !== null,
        isEmptyAlt: alt === '',
      });
    }

    // Links
    const linkElements = await page.$$('a[href]');
    for (const link of linkElements) {
      const href = await link.getAttribute('href');
      if (!href) continue;
      const text = (await link.textContent() || '').trim().substring(0, 100);
      const category = categorizeLink(href, page.url());
      if (category === 'internal') {
        result.internalLinks.push({ href, text });
      } else if (category === 'external') {
        result.externalLinks.push({ href, text, domain: extractDomain(href) });
      }
    }

    // --- Verify images are not broken (sample HTTP check) ---
    const brokenImages = [];
    const imageSample = result.images.filter(i => i.src && !i.src.startsWith('data:')).slice(0, 30);
    for (const img of imageSample) {
      try {
        const imgUrl = new URL(img.src, page.url()).href;
        const imgStatus = await httpCheck(imgUrl);
        if (imgStatus >= 400) {
          brokenImages.push({ src: img.src, status: imgStatus });
        }
      } catch (e) { /* skip uncheckable images */ }
    }
    result.brokenImages = brokenImages;

    // --- Verify internal links (sample HTTP check) ---
    const brokenLinks = [];
    const linkSample = result.internalLinks.slice(0, 50);
    for (const link of linkSample) {
      try {
        const linkUrl = new URL(link.href, page.url()).href;
        // Skip anchors and mailto
        if (linkUrl.includes('#') || linkUrl.startsWith('mailto:')) continue;
        // Don't re-crawl external domains
        if (!linkUrl.startsWith(BASE_URL) && !linkUrl.startsWith(PRODUCTION_URL)) continue;
        const linkStatus = await httpCheck(linkUrl);
        if (linkStatus >= 400) {
          brokenLinks.push({ href: link.href, status: linkStatus });
        }
      } catch (e) { /* skip */ }
    }
    result.brokenLinks = brokenLinks;

  } catch (err) {
    result.errors.push({
      type: 'crawl_error',
      message: err.message.substring(0, 200),
    });
    result.status = 0;
  }

  // === STEP 10: CONFIDENCE VALIDATION ===
  // Before reporting any missing tag, re-check the DOM
  if (result.errors.length === 0) {
    // If title appears missing, double-check
    if (!result.title || result.title.trim() === '') {
      try {
        const recheckTitle = await page.evaluate(() => document.title);
        if (recheckTitle && recheckTitle.trim()) {
          result.title = recheckTitle.trim();
          result.warnings.push({
            type: 'confidence_validation',
            message: `Title was initially reported missing but found on re-check: "${recheckTitle}"`,
          });
        }
      } catch (e) {}
    }

    // If H1 appears missing, double-check
    if (result.h1s.length === 0) {
      try {
        const recheckH1s = await page.evaluate(() => {
          return Array.from(document.querySelectorAll('h1')).map(h => h.textContent.trim()).filter(Boolean);
        });
        if (recheckH1s.length > 0) {
          result.h1s = recheckH1s;
          result.warnings.push({
            type: 'confidence_validation',
            message: `${recheckH1s.length} H1(s) found on re-check`,
          });
        }
      } catch (e) {}
    }

    // If canonical appears missing, double-check
    if (!result.canonical) {
      try {
        const recheckCanon = await page.evaluate(() => {
          const link = document.querySelector('link[rel="canonical"]');
          return link ? link.getAttribute('href') : null;
        });
        if (recheckCanon) {
          result.canonical = recheckCanon;
          result.warnings.push({
            type: 'confidence_validation',
            message: `Canonical found on re-check: ${recheckCanon}`,
          });
        }
      } catch (e) {}
    }

    // If description appears missing, double-check
    if (!result.metaDescription) {
      try {
        const recheckDesc = await page.evaluate(() => {
          const meta = document.querySelector('meta[name="description"]');
          return meta ? meta.getAttribute('content') : null;
        });
        if (recheckDesc) {
          result.metaDescription = recheckDesc;
          result.warnings.push({
            type: 'confidence_validation',
            message: 'Meta description found on re-check',
          });
        }
      } catch (e) {}
    }

    // If OG appears missing, double-check
    if (!result.ogTitle && !result.ogDescription && !result.ogImage) {
      try {
        const ogRecheck = await page.evaluate(() => {
          const ogTitle = document.querySelector('meta[property="og:title"]');
          const ogDesc = document.querySelector('meta[property="og:description"]');
          const ogImg = document.querySelector('meta[property="og:image"]');
          return {
            title: ogTitle ? ogTitle.getAttribute('content') : null,
            description: ogDesc ? ogDesc.getAttribute('content') : null,
            image: ogImg ? ogImg.getAttribute('content') : null,
          };
        });
        if (ogRecheck.title) result.ogTitle = ogRecheck.title;
        if (ogRecheck.description) result.ogDescription = ogRecheck.description;
        if (ogRecheck.image) result.ogImage = ogRecheck.image;
        if (ogRecheck.title || ogRecheck.description || ogRecheck.image) {
          result.warnings.push({
            type: 'confidence_validation',
            message: `Open Graph tags found on re-check (title: ${!!ogRecheck.title}, desc: ${!!ogRecheck.description}, img: ${!!ogRecheck.image})`,
          });
        }
      } catch (e) {}
    }

    // If Twitter appears missing, double-check
    if (!result.twitterCard && !result.twitterTitle) {
      try {
        const twRecheck = await page.evaluate(() => {
          const card = document.querySelector('meta[name="twitter:card"]');
          const title = document.querySelector('meta[name="twitter:title"]');
          const img = document.querySelector('meta[name="twitter:image"]');
          return {
            card: card ? card.getAttribute('content') : null,
            title: title ? title.getAttribute('content') : null,
            image: img ? img.getAttribute('content') : null,
          };
        });
        if (twRecheck.card) result.twitterCard = twRecheck.card;
        if (twRecheck.title) result.twitterTitle = twRecheck.title;
        if (twRecheck.image) result.twitterImage = twRecheck.image;
        if (twRecheck.card || twRecheck.title) {
          result.warnings.push({
            type: 'confidence_validation',
            message: 'Twitter Card tags found on re-check',
          });
        }
      } catch (e) {}
    }

    // If JSON-LD appears missing, double-check
    if (result.jsonld.length === 0) {
      try {
        const ldRecheck = await page.evaluate(() => {
          const scripts = document.querySelectorAll('script[type="application/ld+json"]');
          return Array.from(scripts).map(s => {
            try { return JSON.parse(s.textContent || '{}'); } catch { return null; }
          }).filter(Boolean);
        });
        if (ldRecheck.length > 0) {
          result.jsonld = ldRecheck;
          result.warnings.push({
            type: 'confidence_validation',
            message: `${ldRecheck.length} JSON-LD script(s) found on re-check`,
          });
        }
      } catch (e) {}
    }
  }

  await context.close();
  return result;
}

// ============================================================
// HTTP check helper (for image & link validation)
// ============================================================

function httpCheck(url, timeout = 8000) {
  return new Promise((resolve) => {
    const parsed = new URL(url);
    const httpModule = parsed.protocol === 'https:' ? require('https') : require('http');
    const req = httpModule.get(url, { timeout, headers: { 'User-Agent': 'LoveVerse-Checker/1.0' } }, (res) => {
      // Consume data to free memory
      res.resume();
      resolve(res.statusCode);
    });
    req.on('error', () => resolve(0));
    req.on('timeout', () => { req.destroy(); resolve(0); });
  });
}

// ============================================================
// 4. Analysis & Validation
// ============================================================

function analyzeResults(results) {
  const analysis = {
    totalPages: results.length,
    pagesByStatus: {},
    pagesWithIssues: [],
    titleAnalysis: {
      missing: [],
      duplicate: [],
      tooShort: [],
      tooLong: [],
    },
    descriptionAnalysis: {
      missing: [],
      duplicate: [],
      tooShort: [],
      tooLong: [],
    },
    h1Analysis: {
      missing: [],
      multiple: [],
      duplicate: [],
    },
    canonicalAnalysis: {
      missing: [],
      mismatched: [],
    },
    ogAnalysis: {
      missing: [],
      missingTitle: [],
      missingDescription: [],
      missingImage: [],
    },
    twitterAnalysis: {
      missing: [],
      missingCard: [],
      missingTitle: [],
      missingImage: [],
    },
    jsonldAnalysis: {
      missing: [],
      types: {},
    },
    linkAnalysis: {
      totalInternal: 0,
      totalExternal: 0,
      pagesWithNoInternalLinks: [],
      pagesWithNoExternalLinks: [],
      totalBrokenLinks: 0,
      brokenLinksByPage: [],
    },
    imageAnalysis: {
      totalImages: 0,
      missingAlt: [],
      brokenImages: [],
      lazyLoaded: 0,
    },
    redirectChains: [],
    slowPages: [],
    httpErrors: [],
    performanceAnalysis: {
      averageResponseTime: 0,
      maxResponseTime: 0,
      minResponseTime: 0,
      averagePageSize: 0,
      maxPageSize: 0,
      minPageSize: 0,
    },
    confidenceValidation: {
      recoveredTitles: 0,
      recoveredH1s: 0,
      recoveredCanonicals: 0,
      recoveredDescriptions: 0,
      recoveredOG: 0,
      recoveredTwitter: 0,
      recoveredJsonld: 0,
    },
    falsePositivesEliminated: 0,
  };

  const titleMap = {};
  const descMap = {};
  const h1Map = {};
  let totalResponseTime = 0;
  let totalPageSize = 0;

  for (const r of results) {
    // Count confidence recovery
    const hasRecoveryWarnings = r.warnings?.filter(w => w.type === 'confidence_validation') || [];
    for (const w of hasRecoveryWarnings) {
      if (w.message.includes('Title')) analysis.confidenceValidation.recoveredTitles++;
      if (w.message.includes('H1')) analysis.confidenceValidation.recoveredH1s++;
      if (w.message.includes('Canonical')) analysis.confidenceValidation.recoveredCanonicals++;
      if (w.message.includes('description') || w.message.includes('Meta description')) analysis.confidenceValidation.recoveredDescriptions++;
      if (w.message.includes('Open Graph')) analysis.confidenceValidation.recoveredOG++;
      if (w.message.includes('Twitter')) analysis.confidenceValidation.recoveredTwitter++;
      if (w.message.includes('JSON-LD')) analysis.confidenceValidation.recoveredJsonld++;
    }
    analysis.falsePositivesEliminated += hasRecoveryWarnings.length;

    // Status distribution
    const statusKey = r.status || 'error';
    analysis.pagesByStatus[statusKey] = (analysis.pagesByStatus[statusKey] || 0) + 1;

    // HTTP errors
    if (r.status >= 400) {
      analysis.httpErrors.push({ url: r.url, status: r.status });
    }

    // Slow pages (>3s)
    if (r.responseTime > 3000) {
      analysis.slowPages.push({ url: r.url, time: r.responseTime });
    }

    // Response time
    totalResponseTime += r.responseTime || 0;

    // Page size
    totalPageSize += r.pageSize || 0;

    // Redirect chains
    if (r.redirectChain && r.redirectChain.length > 0) {
      analysis.redirectChains.push({
        url: r.url,
        chain: r.redirectChain,
      });
    }

    // === Title Analysis ===
    if (!r.title || r.title.trim() === '') {
      analysis.titleAnalysis.missing.push(r.url);
    } else {
      const t = r.title.trim();
      titleMap[t] = titleMap[t] || [];
      titleMap[t].push(r.url);
      if (t.length < 30) analysis.titleAnalysis.tooShort.push({ url: r.url, title: t, length: t.length });
      if (t.length > 60) analysis.titleAnalysis.tooLong.push({ url: r.url, title: t, length: t.length });
    }

    // === Description Analysis ===
    if (!r.metaDescription || r.metaDescription.trim() === '') {
      analysis.descriptionAnalysis.missing.push(r.url);
    } else {
      const d = r.metaDescription.trim();
      descMap[d] = descMap[d] || [];
      descMap[d].push(r.url);
      if (d.length < 120) analysis.descriptionAnalysis.tooShort.push({ url: r.url, length: d.length });
      if (d.length > 160) analysis.descriptionAnalysis.tooLong.push({ url: r.url, length: d.length });
    }

    // === H1 Analysis ===
    if (r.h1s.length === 0) {
      analysis.h1Analysis.missing.push(r.url);
    }
    if (r.h1s.length > 1) {
      analysis.h1Analysis.multiple.push({ url: r.url, count: r.h1s.length, texts: r.h1s });
    }
    if (r.h1s.length === 1) {
      const h1Text = r.h1s[0];
      h1Map[h1Text] = h1Map[h1Text] || [];
      h1Map[h1Text].push(r.url);
    }

    // === Canonical Analysis ===
    if (!r.canonical) {
      analysis.canonicalAnalysis.missing.push(r.url);
    } else {
      const expectedCanon = `${PRODUCTION_URL}${r.path}`;
      if (r.canonical !== expectedCanon && !r.canonical.includes(r.path)) {
        analysis.canonicalAnalysis.mismatched.push({
          url: r.url,
          canonical: r.canonical,
          expected: expectedCanon,
        });
      }
    }

    // === OG Analysis ===
    if (!r.ogTitle && !r.ogDescription && !r.ogImage) {
      analysis.ogAnalysis.missing.push(r.url);
    } else {
      if (!r.ogTitle) analysis.ogAnalysis.missingTitle.push(r.url);
      if (!r.ogDescription) analysis.ogAnalysis.missingDescription.push(r.url);
      if (!r.ogImage) analysis.ogAnalysis.missingImage.push(r.url);
    }

    // === Twitter Analysis ===
    if (!r.twitterCard && !r.twitterTitle) {
      analysis.twitterAnalysis.missing.push(r.url);
    } else {
      if (!r.twitterCard) analysis.twitterAnalysis.missingCard.push(r.url);
      if (!r.twitterTitle) analysis.twitterAnalysis.missingTitle.push(r.url);
      if (!r.twitterImage) analysis.twitterAnalysis.missingImage.push(r.url);
    }

    // === JSON-LD Analysis ===
    if (!r.jsonld || r.jsonld.length === 0) {
      analysis.jsonldAnalysis.missing.push(r.url);
    } else {
      for (const j of r.jsonld) {
        if (j && typeof j === 'object' && j['@type']) {
          const type = String(j['@type']);
          analysis.jsonldAnalysis.types[type] = (analysis.jsonldAnalysis.types[type] || 0) + 1;
        }
      }
    }

    // === Link Analysis ===
    analysis.linkAnalysis.totalInternal += r.internalLinks.length;
    analysis.linkAnalysis.totalExternal += r.externalLinks.length;
    if (r.internalLinks.length === 0) analysis.linkAnalysis.pagesWithNoInternalLinks.push(r.url);
    if (r.externalLinks.length === 0) analysis.linkAnalysis.pagesWithNoExternalLinks.push(r.url);
    if (r.brokenLinks && r.brokenLinks.length > 0) {
      analysis.linkAnalysis.totalBrokenLinks += r.brokenLinks.length;
      analysis.linkAnalysis.brokenLinksByPage.push({
        url: r.url,
        brokenLinks: r.brokenLinks,
      });
    }

    // === Image Analysis ===
    for (const img of r.images) {
      analysis.imageAnalysis.totalImages++;
      if (img.hasAlt === false || img.isEmptyAlt) {
        analysis.imageAnalysis.missingAlt.push({ url: r.url, src: img.src });
      }
      if (img.loading === 'lazy') analysis.imageAnalysis.lazyLoaded++;
    }
    if (r.brokenImages && r.brokenImages.length > 0) {
      analysis.imageAnalysis.brokenImages.push({
        url: r.url,
        brokenImages: r.brokenImages,
      });
    }

    // Track warnings/errors
    if (r.warnings && r.warnings.length > 0) {
      analysis.pagesWithIssues.push({ url: r.url, warnings: r.warnings });
    }
    if (r.errors && r.errors.length > 0) {
      analysis.pagesWithIssues.push({ url: r.url, errors: r.errors });
    }
  }

  // Duplicate titles
  for (const [title, urls] of Object.entries(titleMap)) {
    if (urls.length > 1) {
      analysis.titleAnalysis.duplicate.push({ title, urls, count: urls.length });
    }
  }

  // Duplicate descriptions
  for (const [desc, urls] of Object.entries(descMap)) {
    if (urls.length > 1) {
      analysis.descriptionAnalysis.duplicate.push({
        description: desc.substring(0, 100) + '...',
        urls, count: urls.length,
      });
    }
  }

  // Duplicate H1s
  for (const [h1, urls] of Object.entries(h1Map)) {
    if (urls.length > 1) {
      analysis.h1Analysis.duplicate.push({ h1, urls, count: urls.length });
    }
  }

  // Performance
  const times = results.map(r => r.responseTime || 0).filter(t => t > 0);
  const sizes = results.map(r => r.pageSize || 0).filter(s => s > 0);
  analysis.performanceAnalysis.averageResponseTime = Math.round(times.reduce((a, b) => a + b, 0) / (times.length || 1));
  analysis.performanceAnalysis.maxResponseTime = Math.max(...times, 0);
  analysis.performanceAnalysis.minResponseTime = Math.min(...times, 0);
  analysis.performanceAnalysis.averagePageSize = Math.round(sizes.reduce((a, b) => a + b, 0) / (sizes.length || 1));
  analysis.performanceAnalysis.maxPageSize = Math.max(...sizes, 0);
  analysis.performanceAnalysis.minPageSize = Math.min(...sizes, 0);

  return analysis;
}

// ============================================================
// 5. Generate Reports
// ============================================================

function generateSeoReport(results, analysis) {
  const report = {
    generatedAt: new Date().toISOString(),
    project: 'LoveVerse Frontend',
    productionUrl: PRODUCTION_URL,
    serverUrl: BASE_URL,
    totalPagesCrawled: results.length,
    crawlDate: new Date().toISOString(),
    confidenceValidation: analysis.confidenceValidation,
    falsePositivesEliminated: analysis.falsePositivesEliminated,
    summary: {
      totalPages: results.length,
      pagesWithErrors: analysis.pagesByStatus['error'] || 0,
      pagesWithHttpErrors: analysis.httpErrors.length,
      httpErrorUrls: analysis.httpErrors.map(e => ({ url: e.url, status: e.status })),
      averageResponseTime: analysis.performanceAnalysis.averageResponseTime + 'ms',
      averagePageSize: (analysis.performanceAnalysis.averagePageSize / 1024).toFixed(1) + 'KB',
      slowPagesCount: analysis.slowPages.length,
      slowPages: analysis.slowPages.slice(0, 20),
      missingTitles: analysis.titleAnalysis.missing.length,
      duplicateTitles: analysis.titleAnalysis.duplicate.length,
      titlesTooShort: analysis.titleAnalysis.tooShort.length,
      titlesTooLong: analysis.titleAnalysis.tooLong.length,
      missingDescriptions: analysis.descriptionAnalysis.missing.length,
      duplicateDescriptions: analysis.descriptionAnalysis.duplicate.length,
      descriptionsTooShort: analysis.descriptionAnalysis.tooShort.length,
      descriptionsTooLong: analysis.descriptionAnalysis.tooLong.length,
      missingH1: analysis.h1Analysis.missing.length,
      multipleH1: analysis.h1Analysis.multiple.length,
      duplicateH1: analysis.h1Analysis.duplicate.length,
      missingCanonical: analysis.canonicalAnalysis.missing.length,
      mismatchedCanonical: analysis.canonicalAnalysis.mismatched.length,
      missingOG: analysis.ogAnalysis.missing.length,
      missingOGTitle: analysis.ogAnalysis.missingTitle.length,
      missingOGDescription: analysis.ogAnalysis.missingDescription.length,
      missingOGImage: analysis.ogAnalysis.missingImage.length,
      missingTwitter: analysis.twitterAnalysis.missing.length,
      missingTwitterCard: analysis.twitterAnalysis.missingCard.length,
      missingTwitterImage: analysis.twitterAnalysis.missingImage.length,
      missingJsonld: analysis.jsonldAnalysis.missing.length,
      totalImages: analysis.imageAnalysis.totalImages,
      imagesMissingAlt: analysis.imageAnalysis.missingAlt.length,
      imagesBroken: analysis.imageAnalysis.brokenImages.reduce((a, b) => a + b.brokenImages.length, 0),
      totalInternalLinks: analysis.linkAnalysis.totalInternal,
      totalExternalLinks: analysis.linkAnalysis.totalExternal,
      totalBrokenLinks: analysis.linkAnalysis.totalBrokenLinks,
      pagesWithNoInternalLinks: analysis.linkAnalysis.pagesWithNoInternalLinks.length,
    },
    statusDistribution: analysis.pagesByStatus,
    results: results.map(r => ({
      url: r.url,
      path: r.path,
      status: r.status,
      finalUrl: r.finalUrl,
      redirectChain: r.redirectChain,
      responseTime: r.responseTime,
      pageSize: r.pageSize,
      hasTitle: !!r.title,
      titleLength: r.title ? r.title.length : 0,
      title: r.title,
      hasDescription: !!r.metaDescription,
      descriptionLength: r.metaDescription ? r.metaDescription.length : 0,
      description: r.metaDescription ? r.metaDescription.substring(0, 200) : null,
      hasCanonical: !!r.canonical,
      canonical: r.canonical,
      hasRobots: !!r.robots,
      robots: r.robots,
      h1Count: r.h1s.length,
      h1s: r.h1s,
      h2Count: r.h2s.length,
      h2s: r.h2s.slice(0, 10),
      hasOG: !!r.ogTitle || !!r.ogImage,
      ogTitle: r.ogTitle,
      ogDescription: r.ogDescription ? r.ogDescription.substring(0, 200) : null,
      ogImage: r.ogImage,
      hasTwitter: !!r.twitterCard,
      twitterCard: r.twitterCard,
      twitterTitle: r.twitterTitle,
      jsonldCount: r.jsonld.length,
      jsonldTypes: [...new Set((r.jsonld || []).filter(j => j && typeof j === 'object').map(j => j['@type']).filter(Boolean))],
      imageCount: r.images.length,
      imagesMissingAlt: r.images.filter(i => i.hasAlt === false || i.isEmptyAlt).length,
      brokenImageCount: (r.brokenImages || []).length,
      brokenLinkCount: (r.brokenLinks || []).length,
      internalLinkCount: r.internalLinks.length,
      externalLinkCount: r.externalLinks.length,
      hasViewport: r.hasViewport,
      hasCharset: r.hasCharset,
      hasHreflang: r.hasHreflang,
      hreflangs: r.hreflangs,
      language: r.language,
      warnings: r.warnings,
      errors: r.errors,
    })),
  };

  fs.writeFileSync(path.join(OUTPUT_DIR, 'seo-report.json'), JSON.stringify(report, null, 2));
  console.log('  ✅ seo-report.json');
}

function generateCriticalIssues(analysis) {
  const critical = {};

  if (analysis.httpErrors.length > 0) {
    critical.httpErrors = { severity: 'critical', count: analysis.httpErrors.length, description: 'Pages returning HTTP errors (4xx/5xx)', items: analysis.httpErrors };
  }
  if (analysis.titleAnalysis.missing.length > 0) {
    critical.missingTitles = { severity: 'critical', count: analysis.titleAnalysis.missing.length, description: 'Pages missing <title> tag', items: analysis.titleAnalysis.missing.map(u => ({ url: u })) };
  }
  if (analysis.descriptionAnalysis.missing.length > 0) {
    critical.missingDescriptions = { severity: 'critical', count: analysis.descriptionAnalysis.missing.length, description: 'Pages missing meta description', items: analysis.descriptionAnalysis.missing.map(u => ({ url: u })) };
  }
  if (analysis.h1Analysis.missing.length > 0) {
    critical.missingH1 = { severity: 'critical', count: analysis.h1Analysis.missing.length, description: 'Pages without H1 tag', items: analysis.h1Analysis.missing.map(u => ({ url: u })) };
  }
  if (analysis.h1Analysis.multiple.length > 0) {
    critical.multipleH1 = { severity: 'warning', count: analysis.h1Analysis.multiple.length, description: 'Pages with multiple H1 tags', items: analysis.h1Analysis.multiple };
  }
  if (analysis.canonicalAnalysis.missing.length > 0) {
    critical.missingCanonical = { severity: 'warning', count: analysis.canonicalAnalysis.missing.length, description: 'Pages missing canonical URL', items: analysis.canonicalAnalysis.missing.map(u => ({ url: u })) };
  }
  if (analysis.canonicalAnalysis.mismatched.length > 0) {
    critical.mismatchedCanonical = { severity: 'warning', count: analysis.canonicalAnalysis.mismatched.length, description: 'Pages with mismatched canonical URL', items: analysis.canonicalAnalysis.mismatched };
  }
  if (analysis.ogAnalysis.missing.length > 0) {
    critical.missingOG = { severity: 'warning', count: analysis.ogAnalysis.missing.length, description: 'Pages missing all Open Graph tags', items: analysis.ogAnalysis.missing.map(u => ({ url: u })) };
  }
  if (analysis.twitterAnalysis.missing.length > 0) {
    critical.missingTwitter = { severity: 'warning', count: analysis.twitterAnalysis.missing.length, description: 'Pages missing all Twitter Card tags', items: analysis.twitterAnalysis.missing.map(u => ({ url: u })) };
  }
  if (analysis.jsonldAnalysis.missing.length > 0) {
    critical.missingJsonld = { severity: 'info', count: analysis.jsonldAnalysis.missing.length, description: 'Pages without JSON-LD structured data', items: analysis.jsonldAnalysis.missing.map(u => ({ url: u })) };
  }
  if (analysis.linkAnalysis.totalBrokenLinks > 0) {
    critical.brokenLinks = { severity: 'critical', count: analysis.linkAnalysis.totalBrokenLinks, description: 'Broken internal links found', items: analysis.linkAnalysis.brokenLinksByPage };
  }
  if (analysis.imageAnalysis.brokenImages.length > 0) {
    const totalBroken = analysis.imageAnalysis.brokenImages.reduce((a, b) => a + b.brokenImages.length, 0);
    critical.brokenImages = { severity: 'warning', count: totalBroken, description: 'Broken images found', items: analysis.imageAnalysis.brokenImages };
  }
  const errorPages = analysis.pagesWithIssues.filter(p => p.errors?.length > 0);
  if (errorPages.length > 0) {
    critical.crawlErrors = { severity: 'critical', count: errorPages.length, description: 'Pages that failed to crawl', items: errorPages.map(p => ({ url: p.url, errors: p.errors })) };
  }
  const verySlow = analysis.slowPages.filter(s => s.time > 5000);
  if (verySlow.length > 0) {
    critical.slowPages = { severity: 'warning', count: verySlow.length, description: 'Very slow pages (>5s)', items: verySlow };
  }

  const output = {
    generatedAt: new Date().toISOString(),
    totalCriticalIssues: Object.keys(critical).length,
    note: 'All issues have been validated against the rendered DOM. Confidence validation was applied.',
    falsePositivesEliminated: analysis.falsePositivesEliminated,
    issues: critical,
  };

  fs.writeFileSync(path.join(OUTPUT_DIR, 'critical-issues.json'), JSON.stringify(output, null, 2));
  console.log('  ✅ critical-issues.json');
}

function generateDuplicates(analysis) {
  const duplicates = {
    generatedAt: new Date().toISOString(),
    duplicateTitles: analysis.titleAnalysis.duplicate,
    duplicateDescriptions: analysis.descriptionAnalysis.duplicate,
    duplicateH1: analysis.h1Analysis.duplicate,
    summary: {
      duplicateTitlesCount: analysis.titleAnalysis.duplicate.reduce((a, d) => a + d.count, 0),
      uniqueDuplicateTitles: analysis.titleAnalysis.duplicate.length,
      duplicateDescriptionsCount: analysis.descriptionAnalysis.duplicate.reduce((a, d) => a + d.count, 0),
      uniqueDuplicateDescriptions: analysis.descriptionAnalysis.duplicate.length,
      duplicateH1Count: analysis.h1Analysis.duplicate.reduce((a, d) => a + d.count, 0),
      uniqueDuplicateH1: analysis.h1Analysis.duplicate.length,
    },
  };
  fs.writeFileSync(path.join(OUTPUT_DIR, 'duplicates.json'), JSON.stringify(duplicates, null, 2));
  console.log('  ✅ duplicates.json');
}

function generatePerformanceReport(analysis, results) {
  const report = {
    generatedAt: new Date().toISOString(),
    summary: {
      totalPages: results.length,
      averageResponseTime: analysis.performanceAnalysis.averageResponseTime + 'ms',
      maxResponseTime: analysis.performanceAnalysis.maxResponseTime + 'ms',
      minResponseTime: analysis.performanceAnalysis.minResponseTime + 'ms',
      averagePageSize: (analysis.performanceAnalysis.averagePageSize / 1024).toFixed(1) + 'KB',
      maxPageSize: (analysis.performanceAnalysis.maxPageSize / 1024).toFixed(1) + 'KB',
      minPageSize: (analysis.performanceAnalysis.minPageSize / 1024).toFixed(1) + 'KB',
      redirectChains: analysis.redirectChains.length,
      slowPagesCount: analysis.slowPages.length,
      statusDistribution: analysis.pagesByStatus,
    },
    slowPages: analysis.slowPages.sort((a, b) => b.time - a.time).slice(0, 50),
    redirectChains: analysis.redirectChains.slice(0, 50),
    pageSizeRanking: results
      .filter(r => r.pageSize)
      .sort((a, b) => (b.pageSize || 0) - (a.pageSize || 0))
      .slice(0, 20)
      .map(r => ({ url: r.url, sizeKB: ((r.pageSize || 0) / 1024).toFixed(1) })),
    responseTimeDistribution: {
      under1s: results.filter(r => r.responseTime && r.responseTime < 1000).length,
      under2s: results.filter(r => r.responseTime && r.responseTime >= 1000 && r.responseTime < 2000).length,
      under3s: results.filter(r => r.responseTime && r.responseTime >= 2000 && r.responseTime < 3000).length,
      under5s: results.filter(r => r.responseTime && r.responseTime >= 3000 && r.responseTime < 5000).length,
      over5s: results.filter(r => r.responseTime && r.responseTime >= 5000).length,
    },
  };

  fs.writeFileSync(path.join(OUTPUT_DIR, 'performance-report.json'), JSON.stringify(report, null, 2));
  console.log('  ✅ performance-report.json');
}

function generateSummaryMd(analysis) {
  const total = analysis.totalPages || 1;
  const grade = (score) => {
    if (score >= 95) return 'A+'; if (score >= 90) return 'A'; if (score >= 85) return 'A-';
    if (score >= 80) return 'B+'; if (score >= 75) return 'B'; if (score >= 70) return 'B-';
    if (score >= 65) return 'C+'; if (score >= 60) return 'C'; if (score >= 55) return 'C-';
    if (score >= 50) return 'D+'; if (score >= 45) return 'D'; if (score >= 40) return 'D-'; return 'F';
  };

  const pct = (num) => `${num}/${total} (${Math.round(num / total * 100)}%)`;

  const titleScore = Math.max(0, 100 - (analysis.titleAnalysis.missing.length * 20) - (analysis.titleAnalysis.duplicate.length * 15) - (analysis.titleAnalysis.tooShort.length * 5) - (analysis.titleAnalysis.tooLong.length * 5));
  const descScore = Math.max(0, 100 - (analysis.descriptionAnalysis.missing.length * 20) - (analysis.descriptionAnalysis.duplicate.length * 15));
  const h1Score = Math.max(0, 100 - (analysis.h1Analysis.missing.length * 20) - (analysis.h1Analysis.multiple.length * 10) - (analysis.h1Analysis.duplicate.length * 10));
  const canonicalScore = Math.max(0, 100 - (analysis.canonicalAnalysis.missing.length * 10) - (analysis.canonicalAnalysis.mismatched.length * 15));
  const ogScore = Math.max(0, 100 - (analysis.ogAnalysis.missing.length * 8));
  const twitterScore = Math.max(0, 100 - (analysis.twitterAnalysis.missing.length * 5));
  const jsonldScore = Math.max(0, 100 - (analysis.jsonldAnalysis.missing.length * 5));
  const imageScore = Math.max(0, 100 - (analysis.imageAnalysis.missingAlt.length * 2) - (analysis.imageAnalysis.brokenImages.reduce((a, b) => a + b.brokenImages.length, 0) * 5));
  const httpScore = Math.max(0, 100 - (analysis.httpErrors.length * 25));
  const perfScore = Math.max(0, 100 - (analysis.slowPages.length * 5) + Math.max(0, 10 - (analysis.linkAnalysis.totalBrokenLinks * 2)));
  const brokenLinkScore = Math.max(0, 100 - (analysis.linkAnalysis.totalBrokenLinks * 10));

  const overallScore = Math.round(
    (titleScore * 0.18 + descScore * 0.13 + h1Score * 0.10 + canonicalScore * 0.10 +
     ogScore * 0.08 + twitterScore * 0.05 + jsonldScore * 0.05 + imageScore * 0.05 +
     httpScore * 0.10 + perfScore * 0.08 + brokenLinkScore * 0.08)
  );

  const totalBrokenImages = analysis.imageAnalysis.brokenImages.reduce((a, b) => a + b.brokenImages.length, 0);

  const md = `# 🚀 LoveVerse Production SEO Crawl Audit — Phase 30

**Generated:** ${new Date().toISOString()}
**Total Pages Crawled:** ${total}
**Overall Score:** ${overallScore}/100 — **Grade: ${grade(overallScore)}**
**Server:** ${BASE_URL} → ${PRODUCTION_URL}

---

## 📊 Overview

| Metric | Value |
|--------|-------|
| Pages Crawled | ${total} |
| Successful (200) | ${analysis.pagesByStatus[200] || 0} |
| HTTP Errors (4xx/5xx) | ${analysis.httpErrors.length} |
| ⚡ Avg Response Time | ${analysis.performanceAnalysis.averageResponseTime}ms |
| 📦 Avg Page Size | ${(analysis.performanceAnalysis.averagePageSize / 1024).toFixed(1)}KB |
| 🐌 Slow Pages (>3s) | ${analysis.slowPages.length} |
| 🔄 Redirect Chains | ${analysis.redirectChains.length} |
| ✅ False Positives Eliminated | ${analysis.falsePositivesEliminated} |

## 📋 On-Page SEO

| Element | Missing | Duplicate | Issues |
|---------|---------|-----------|--------|
| **<title>** | ${analysis.titleAnalysis.missing.length} | ${analysis.titleAnalysis.duplicate.length} groups | ${analysis.titleAnalysis.tooShort.length} too short, ${analysis.titleAnalysis.tooLong.length} too long |
| **Meta Description** | ${analysis.descriptionAnalysis.missing.length} | ${analysis.descriptionAnalysis.duplicate.length} groups | ${analysis.descriptionAnalysis.tooShort.length} too short, ${analysis.descriptionAnalysis.tooLong.length} too long |
| **H1** | ${analysis.h1Analysis.missing.length} | ${analysis.h1Analysis.duplicate.length} groups | ${analysis.h1Analysis.multiple.length} pages have >1 H1 |
| **Canonical** | ${analysis.canonicalAnalysis.missing.length} | — | ${analysis.canonicalAnalysis.mismatched.length} mismatched |
| **Open Graph** | ${analysis.ogAnalysis.missing.length} | — | Missing title: ${analysis.ogAnalysis.missingTitle.length}, desc: ${analysis.ogAnalysis.missingDescription.length}, img: ${analysis.ogAnalysis.missingImage.length} |
| **Twitter Card** | ${analysis.twitterAnalysis.missing.length} | — | Missing card: ${analysis.twitterAnalysis.missingCard.length}, title: ${analysis.twitterAnalysis.missingTitle.length}, img: ${analysis.twitterAnalysis.missingImage.length} |
| **JSON-LD** | ${analysis.jsonldAnalysis.missing.length} | — | Types found: ${Object.keys(analysis.jsonldAnalysis.types).join(', ') || 'none'} |

## 🖼️ Images

| Metric | Count |
|--------|-------|
| Total Images | ${analysis.imageAnalysis.totalImages} |
| Missing Alt Text | ${analysis.imageAnalysis.missingAlt.length} |
| 🚫 Broken Images | ${totalBrokenImages} |
| Lazy Loaded | ${analysis.imageAnalysis.lazyLoaded} |

## 🔗 Links

| Metric | Count |
|--------|-------|
| Total Internal Links | ${analysis.linkAnalysis.totalInternal} |
| Total External Links | ${analysis.linkAnalysis.totalExternal} |
| 🚫 Broken Links | ${analysis.linkAnalysis.totalBrokenLinks} |
| Pages with No Internal Links | ${analysis.linkAnalysis.pagesWithNoInternalLinks.length} |
| Pages with No External Links | ${analysis.linkAnalysis.pagesWithNoExternalLinks.length} |

## 🌐 Status Distribution

\`\`\`
${Object.entries(analysis.pagesByStatus).sort((a, b) => b[1] - a[1]).map(([status, count]) => `${status}: ${'█'.repeat(Math.round(count / total * 40))} ${count} (${Math.round(count / total * 100)}%)`).join('\n')}
\`\`\`

## ✅ Confidence Validation

| Recovery Type | Count |
|---------------|-------|
| Titles recovered after re-check | ${analysis.confidenceValidation.recoveredTitles} |
| H1s recovered after re-check | ${analysis.confidenceValidation.recoveredH1s} |
| Canonicals recovered after re-check | ${analysis.confidenceValidation.recoveredCanonicals} |
| Descriptions recovered after re-check | ${analysis.confidenceValidation.recoveredDescriptions} |
| OG tags recovered after re-check | ${analysis.confidenceValidation.recoveredOG} |
| Twitter tags recovered after re-check | ${analysis.confidenceValidation.recoveredTwitter} |
| JSON-LD recovered after re-check | ${analysis.confidenceValidation.recoveredJsonld} |
| **Total false positives eliminated** | **${analysis.falsePositivesEliminated}** |

## ⚠️ Key Recommendations

1. **Fix HTTP errors** — ${analysis.httpErrors.length} page(s) returning errors
2. **Add missing titles** — ${analysis.titleAnalysis.missing.length} page(s) need <title>
3. **Fix duplicate titles** — ${analysis.titleAnalysis.duplicate.length} title group(s) used across pages
4. **Add missing meta descriptions** — ${analysis.descriptionAnalysis.missing.length} page(s) missing
5. **Fix broken links** — ${analysis.linkAnalysis.totalBrokenLinks} broken link(s) found
6. **Fix broken images** — ${totalBrokenImages} broken image(s) found
7. **Add missing H1 tags** — ${analysis.h1Analysis.missing.length} page(s) without H1
8. **Add missing canonical URLs** — ${analysis.canonicalAnalysis.missing.length} page(s)
9. **Improve slow pages** — ${analysis.slowPages.length} page(s) over 3s

## 🏆 Top 10 Slowest Pages

${analysis.slowPages.sort((a, b) => b.time - a.time).slice(0, 10).map((s, i) => `${i + 1}. ${s.url} — ${s.time}ms`).join('\n') || '  (none)'}

---

*Generated by LoveVerse Production SEO Crawler v2 — Phase 30*
*Only the rendered DOM was inspected. No source files were parsed.*
`;

  fs.writeFileSync(path.join(OUTPUT_DIR, 'summary.md'), md);
  console.log('  ✅ summary.md');
}

// ============================================================
// 6. Debug Verification — Step 8
// ============================================================

async function captureDebugSnapshots(browser, results) {
  console.log('\n📸 Capturing debug verification for 20 random URLs...\n');

  // Pick 20 random results that were successfully crawled
  const successful = results.filter(r => r.status === 200 && r.errors.length === 0);
  const sample = successful.sort(() => Math.random() - 0.5).slice(0, DEBUG_SAMPLE_SIZE);

  if (!fs.existsSync(DEBUG_DIR)) {
    fs.mkdirSync(DEBUG_DIR, { recursive: true });
  }

  const snapshots = [];

  for (let i = 0; i < sample.length; i++) {
    const r = sample[i];
    const index = String(i + 1).padStart(2, '0');
    const safeName = r.path.replace(/[/?&=]/g, '_').substring(0, 60) || 'home';

    console.log(`  📷 [${index}/${sample.length}] ${r.path}`);

    try {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        userAgent: 'LoveVerse-Debug-Crawler/2.0',
      });
      const page = await context.newPage();

      await page.goto(r.url, { waitUntil: 'networkidle', timeout: NAV_TIMEOUT });

      // Wait for hydration to complete (wait for body to have content)
      await page.waitForTimeout(1000);

      // Save rendered HTML
      const html = await page.content();
      fs.writeFileSync(path.join(DEBUG_DIR, `${index}_${safeName}.html`), html);

      // Save screenshot (full page)
      await page.screenshot({
        path: path.join(DEBUG_DIR, `${index}_${safeName}.png`),
        fullPage: true,
      });

      // Extract metadata directly from DOM for verification
      const debugMetadata = await page.evaluate(() => {
        const getMeta = (name) => {
          const el = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`);
          return el ? el.getAttribute('content') : null;
        };
        return {
          title: document.title,
          metaDescription: getMeta('description'),
          canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || null,
          robots: getMeta('robots'),
          ogTitle: getMeta('og:title'),
          ogDescription: getMeta('og:description'),
          ogImage: getMeta('og:image'),
          twitterCard: getMeta('twitter:card'),
          twitterTitle: getMeta('twitter:title'),
          h1s: Array.from(document.querySelectorAll('h1')).map(h => h.textContent.trim()),
          h2s: Array.from(document.querySelectorAll('h2')).map(h => h.textContent.trim()).slice(0, 5),
          jsonldCount: document.querySelectorAll('script[type="application/ld+json"]').length,
          imageCount: document.querySelectorAll('img').length,
          missingAltImages: Array.from(document.querySelectorAll('img')).filter(i => !i.hasAttribute('alt') || i.getAttribute('alt') === '').length,
          language: document.documentElement.lang || null,
        };
      });

      const snapshotRecord = {
        index: i + 1,
        url: r.url,
        path: r.path,
        htmlFile: `${index}_${safeName}.html`,
        screenshotFile: `${index}_${safeName}.png`,
        extractedMetadata: debugMetadata,
        issues: {
          missingTitle: !debugMetadata.title,
          missingDescription: !debugMetadata.metaDescription,
          missingCanonical: !debugMetadata.canonical,
          missingH1: debugMetadata.h1s.length === 0,
          multipleH1: debugMetadata.h1s.length > 1,
          missingOG: !debugMetadata.ogTitle && !debugMetadata.ogImage,
          missingTwitter: !debugMetadata.twitterCard,
          missingJsonld: debugMetadata.jsonldCount === 0,
        },
      };

      snapshots.push(snapshotRecord);

      await context.close();
    } catch (err) {
      console.log(`  ❌ Failed to capture ${r.path}: ${err.message.substring(0, 100)}`);
      snapshots.push({
        index: i + 1,
        url: r.url,
        path: r.path,
        error: err.message.substring(0, 200),
      });
    }
  }

  // Save debug manifest
  const manifest = {
    generatedAt: new Date().toISOString(),
    totalSnapshots: snapshots.length,
    note: 'These snapshots prove the crawler reads rendered HTML, not source code.',
    snapshots,
  };

  fs.writeFileSync(path.join(DEBUG_DIR, 'debug-manifest.json'), JSON.stringify(manifest, null, 2));
  console.log(`  ✅ Debug snapshots saved to ${DEBUG_DIR}/`);
  console.log(`     ${snapshots.length} HTML + screenshot pairs captured`);
}

// ============================================================
// 7. Main
// ============================================================

async function main() {
  console.log('🚀 LOVEVERSE PRODUCTION SEO CRAWLER v2');
  console.log('   Phase 30 — Google-Accurate Rendered HTML Audit');
  console.log('   ONLY the rendered DOM is inspected. No source files are parsed.');
  console.log('========================================================\n');

  // Step 1: Build
  console.log('STEP 1: Build Production\n');
  runBuild();

  // Step 2: Start server
  console.log('STEP 2: Start Production Server\n');
  console.log('🚀 Starting production server...\n');
  const serverProcess = await startServer();
  await waitForServer(`http://localhost:${PORT}`);
  console.log('✅ Production server is ready\n');

  let browser;
  try {
    // Step 3: Fetch URLs from sitemap
    console.log('STEP 3: Read Sitemap\n');
    const sitemapUrls = await fetchSitemapUrls();
    if (sitemapUrls.length === 0) {
      console.error('❌ No URLs found in sitemap. Aborting.');
      return;
    }

    const urlsToCrawl = sitemapUrls.filter(shouldCrawl);
    console.log(`STEP 4: Crawl ${urlsToCrawl.length} pages (${sitemapUrls.length} total in sitemap, ${sitemapUrls.length - urlsToCrawl.length} excluded)...\n`);

    // Step 4: Launch browser
    browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    // Step 5: Crawl with concurrency
    console.log('STEP 5: Extract FROM RENDERED PAGE\n');
    const results = [];
    const batches = Math.ceil(urlsToCrawl.length / CONCURRENCY);

    for (let batch = 0; batch < batches; batch++) {
      const start = batch * CONCURRENCY;
      const end = Math.min(start + CONCURRENCY, urlsToCrawl.length);
      const batchUrls = urlsToCrawl.slice(start, end);

      const batchResults = await Promise.all(
        batchUrls.map(url => crawlPage(browser, url))
      );

      for (const r of batchResults) {
        results.push(r);
        const icon = r.status === 200 ? '✅' : r.status >= 400 ? '❌' : r.status === 0 ? '💀' : '⚠️';
        const perf = r.responseTime ? `${r.responseTime}ms` : 'ERR';
        const sizeKB = r.pageSize ? `(${(r.pageSize / 1024).toFixed(0)}KB)` : '';
        const issues = [];
        if (!r.title) issues.push('no title');
        if (!r.metaDescription) issues.push('no desc');
        if (r.h1s.length === 0) issues.push('no H1');
        if (r.h1s.length > 1) issues.push('multi H1');
        if (!r.canonical) issues.push('no canon');
        if (!r.ogTitle && !r.ogImage) issues.push('no OG');
        if (!r.twitterCard) issues.push('no TW');
        if (r.brokenLinks && r.brokenLinks.length > 0) issues.push(`${r.brokenLinks.length} broken link(s)`);
        if (r.brokenImages && r.brokenImages.length > 0) issues.push(`${r.brokenImages.length} broken img(s)`);
        console.log(`  ${icon} ${r.path} (${r.status}, ${perf} ${sizeKB})${issues.length ? ' ⚠️ ' + issues.join(', ') : ''}`);
      }
    }

    console.log(`\n✅ Crawled ${results.length} pages\n`);

    // Step 6: Analyze
    console.log('STEP 6: Validate\n');
    console.log('📊 Analyzing results...\n');
    const analysis = analyzeResults(results);

    // Step 8: Debug verification (after crawl but before final reports)
    console.log('STEP 8: Debug Verification\n');
    await captureDebugSnapshots(browser, results);

    // Step 9: Generate reports
    console.log('\nSTEP 9: Reports\n');
    console.log('📄 Generating reports...\n');
    generateSeoReport(results, analysis);
    generateCriticalIssues(analysis);
    generateDuplicates(analysis);
    generatePerformanceReport(analysis, results);
    generateSummaryMd(analysis);

    // Step 11: Output
    console.log('\n========================================');
    console.log('✅ STEP 11 — FINAL OUTPUT');
    console.log('========================================');
    console.log(`   Total URLs crawled:       ${results.length}`);
    console.log(`   Total successful (200):   ${analysis.pagesByStatus[200] || 0}`);
    console.log(`   Total failed:             ${analysis.httpErrors.length + (analysis.pagesByStatus['error'] || 0)}`);
    console.log(`   Average response time:    ${analysis.performanceAnalysis.averageResponseTime}ms`);
    console.log(`   Average page size:        ${(analysis.performanceAnalysis.averagePageSize / 1024).toFixed(1)}KB`);

    const totalIssues =
      analysis.titleAnalysis.missing.length +
      analysis.descriptionAnalysis.missing.length +
      analysis.h1Analysis.missing.length +
      analysis.canonicalAnalysis.missing.length +
      analysis.canonicalAnalysis.mismatched.length +
      analysis.ogAnalysis.missing.length +
      analysis.twitterAnalysis.missing.length +
      analysis.jsonldAnalysis.missing.length +
      analysis.httpErrors.length +
      analysis.linkAnalysis.totalBrokenLinks +
      analysis.imageAnalysis.brokenImages.reduce((a, b) => a + b.brokenImages.length, 0);

    console.log(`   Number of real SEO issues: ${totalIssues}`);
    console.log(`   False positives eliminated: ${analysis.falsePositivesEliminated}`);
    console.log(`   Screenshots captured:      ${Math.min(results.length, DEBUG_SAMPLE_SIZE)}`);
    console.log(`   HTML snapshots saved:       ${Math.min(results.length, DEBUG_SAMPLE_SIZE)}`);
    console.log('========================================\n');

    console.log('   📁 Reports generated:');
    console.log('      - seo-report.json');
    console.log('      - critical-issues.json');
    console.log('      - duplicates.json');
    console.log('      - performance-report.json');
    console.log('      - summary.md');
    console.log(`      - ${DEBUG_DIR}/ (debug snapshots)`);

  } catch (err) {
    console.error('❌ Fatal error:', err);
  } finally {
    if (browser) await browser.close();
    if (serverProcess) {
      console.log('\n🛑 Stopping server...');
      serverProcess.kill();
    }
  }
}

main().catch(console.error);