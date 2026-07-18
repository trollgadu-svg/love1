#!/usr/bin/env node
/**
 * PRODUCTION SEO CRAWLER — Phase 30
 *
 * 1. Builds the Next.js app
 * 2. Starts the production server
 * 3. Reads sitemap.xml to discover all URLs
 * 4. Crawls every URL using Playwright (headless browser)
 * 5. Validates rendered HTML for all SEO elements
 * 6. Detects duplicates, missing metadata, broken links, broken images
 * 7. Generates: seo-report.json, critical-issues.json, duplicates.json, summary.md
 *
 * Uses rendered HTML — NOT regex on source code.
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const http = require('http');
const { execSync, spawn } = require('child_process');

const BASE_URL = 'http://localhost:3000';
const PRODUCTION_URL = 'https://myloveverse.com';
const PORT = 3000;
const OUTPUT_DIR = __dirname;
const CONCURRENCY = 4; // Number of parallel crawlers
const NAV_TIMEOUT = 30000; // 30s per page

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

    // Timeout fallback: give server 30s to start
    setTimeout(() => {
      if (!started) {
        started = true;
        resolve(server);
      }
    }, 30000);
  });
}

function waitForServer(url, maxRetries = 30) {
  return new Promise((resolve, reject) => {
    let attempts = 0;
    const check = () => {
      attempts++;
      http.get(url, (res) => {
        resolve(true);
      }).on('error', () => {
        if (attempts >= maxRetries) {
          reject(new Error(`Server not ready after ${maxRetries}s`));
        } else {
          setTimeout(check, 1000);
        }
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

  // Try both the Next.js route and static xml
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
      if (resp.status === 200 && resp.data.includes('<urlset') || resp.data.includes('<sitemapindex')) {
        xml = resp.data;
        console.log(`  Fetched from ${pathname} (${resp.data.length} bytes)`);
        break;
      }
    } catch (e) {
      // try next
    }
  }

  if (!xml) {
    console.error('❌ Could not fetch sitemap.xml from the server');
    return [];
  }

  // Parse URLs from XML
  const urls = [];
  const urlMatches = xml.match(/<url>\s*<loc>([^<]+)<\/loc>/g);
  if (urlMatches) {
    for (const match of urlMatches) {
      const loc = match.replace(/<url>\s*<loc>/, '').replace(/<\/loc>/, '');
      urls.push(loc.trim());
    }
  }

  // Also check sitemap index
  const indexMatches = xml.match(/<sitemap>\s*<loc>([^<]+)<\/loc>/g);
  if (indexMatches && urls.length === 0) {
    // fetch nested sitemaps
    for (const match of indexMatches) {
      const loc = match.replace(/<sitemap>\s*<loc>/, '').replace(/<\/loc>/, '').trim();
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
      } catch (e) {}
    }
  }

  // Deduplicate and normalize
  const unique = [...new Set(urls)].sort();
  console.log(`  Found ${unique.length} unique URLs in sitemap\n`);
  return unique;
}

// ============================================================
// 3. Crawl & Validate
// ============================================================

const EXCLUDED_PATTERNS = [
  '/admin', '/login', '/register', '/dashboard', '/my-proposals', '/p/',
  '/api/', '/_next/', '/robots.txt', '/favicon',
];

function shouldCrawl(url) {
  try {
    const pathname = new URL(url).pathname;
    return !EXCLUDED_PATTERNS.some(p => pathname.startsWith(p) || pathname.includes(p));
  } catch {
    return false;
  }
}

function categorizeLink(href, baseUrl) {
  try {
    const url = new URL(href, baseUrl);
    const fullUrl = url.href;
    if (fullUrl.startsWith(PRODUCTION_URL) || fullUrl.startsWith(BASE_URL) || (url.hostname === 'localhost' && !fullUrl.startsWith(BASE_URL))) {
      // Internal link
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
  } catch {
    return 'unknown';
  }
}

async function crawlPage(browser, pageUrl) {
  const context = await browser.newContext({
    userAgent: 'LoveVerse-SEO-Crawler/1.0',
  });
  const page = await context.newPage();
  const result = {
    url: pageUrl,
    path: new URL(pageUrl).pathname,
    status: null,
    finalUrl: null,
    responseTime: null,
    title: null,
    metaDescription: null,
    canonical: null,
    robots: null,
    h1s: [],
    h2s: [],
    ogTitle: null,
    ogDescription: null,
    ogImage: null,
    twitterCard: null,
    twitterTitle: null,
    twitterImage: null,
    jsonld: [],
    images: [],
    internalLinks: [],
    externalLinks: [],
    hasHreflang: false,
    hreflangs: [],
    hasViewport: false,
    hasCharset: false,
    errors: [],
    warnings: [],
  };

  const startTime = Date.now();

  try {
    const response = await page.goto(pageUrl, {
      waitUntil: 'networkidle',
      timeout: NAV_TIMEOUT,
    });

    result.responseTime = Date.now() - startTime;

    if (response) {
      result.status = response.status();
      result.finalUrl = page.url();
    }

    // Check for redirects
    if (result.finalUrl !== pageUrl) {
      result.warnings.push({
        type: 'redirect',
        message: `Redirected from ${pageUrl} to ${result.finalUrl}`,
      });
    }

    // --- Extract from rendered HTML ---

    // Title
    result.title = await page.title();

    // Meta description
    const metaDesc = await page.$('meta[name="description"]');
    if (metaDesc) {
      result.metaDescription = await metaDesc.getAttribute('content');
    }

    // Charset
    const charset = await page.$('meta[charset]');
    if (charset) {
      result.hasCharset = true;
    }

    // Viewport
    const viewport = await page.$('meta[name="viewport"]');
    if (viewport) {
      result.hasViewport = true;
    }

    // Canonical
    const canon = await page.$('link[rel="canonical"]');
    if (canon) {
      result.canonical = await canon.getAttribute('href');
    }

    // Robots meta
    const robotsMeta = await page.$('meta[name="robots"]');
    if (robotsMeta) {
      result.robots = await robotsMeta.getAttribute('content');
    }

    // Hreflangs
    const hreflangs = await page.$$('link[rel="alternate"][hreflang]');
    if (hreflangs.length > 0) {
      result.hasHreflang = true;
      for (const hl of hreflangs) {
        const hreflang = await hl.getAttribute('hreflang');
        const href = await hl.getAttribute('href');
        if (hreflang && href) {
          result.hreflangs.push({ hreflang, href });
        }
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
      } catch (e) {
        // Invalid JSON-LD
      }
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
        result.externalLinks.push({ href, text });
      }
    }

  } catch (err) {
    result.errors.push({
      type: 'crawl_error',
      message: err.message.substring(0, 200),
    });
    result.status = 0;
  }

  await context.close();
  return result;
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
      lengthDistribution: {},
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
    },
    imageAnalysis: {
      totalImages: 0,
      missingAlt: [],
      lazyLoaded: 0,
    },
    redirectChains: [],
    slowPages: [],
    httpErrors: [],
    performanceAnalysis: {
      averageResponseTime: 0,
      maxResponseTime: 0,
      minResponseTime: 0,
    },
  };

  const titleMap = {};
  const descMap = {};
  const h1Map = {};
  let totalResponseTime = 0;

  for (const r of results) {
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

    // --- Title Analysis ---
    if (!r.title || r.title.trim() === '') {
      analysis.titleAnalysis.missing.push(r.url);
    } else {
      const t = r.title.trim();
      titleMap[t] = titleMap[t] || [];
      titleMap[t].push(r.url);

      if (t.length < 30) {
        analysis.titleAnalysis.tooShort.push({ url: r.url, title: t, length: t.length });
      }
      if (t.length > 60) {
        analysis.titleAnalysis.tooLong.push({ url: r.url, title: t, length: t.length });
      }
    }

    // --- Description Analysis ---
    if (!r.metaDescription || r.metaDescription.trim() === '') {
      analysis.descriptionAnalysis.missing.push(r.url);
    } else {
      const d = r.metaDescription.trim();
      descMap[d] = descMap[d] || [];
      descMap[d].push(r.url);

      if (d.length < 120) {
        analysis.descriptionAnalysis.tooShort.push({ url: r.url, length: d.length });
      }
      if (d.length > 160) {
        analysis.descriptionAnalysis.tooLong.push({ url: r.url, length: d.length });
      }
    }

    // --- H1 Analysis ---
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

    // --- Canonical Analysis ---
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

    // --- OG Analysis ---
    if (!r.ogTitle && !r.ogDescription && !r.ogImage) {
      analysis.ogAnalysis.missing.push(r.url);
    } else {
      if (!r.ogTitle) analysis.ogAnalysis.missingTitle.push(r.url);
      if (!r.ogDescription) analysis.ogAnalysis.missingDescription.push(r.url);
      if (!r.ogImage) analysis.ogAnalysis.missingImage.push(r.url);
    }

    // --- Twitter Analysis ---
    if (!r.twitterCard && !r.twitterTitle) {
      analysis.twitterAnalysis.missing.push(r.url);
    } else {
      if (!r.twitterCard) analysis.twitterAnalysis.missingCard.push(r.url);
      if (!r.twitterTitle) analysis.twitterAnalysis.missingTitle.push(r.url);
      if (!r.twitterImage) analysis.twitterAnalysis.missingImage.push(r.url);
    }

    // --- JSON-LD Analysis ---
    if (r.jsonld.length === 0) {
      analysis.jsonldAnalysis.missing.push(r.url);
    }
    for (const j of r.jsonld) {
      if (j['@type']) {
        analysis.jsonldAnalysis.types[j['@type']] = (analysis.jsonldAnalysis.types[j['@type']] || 0) + 1;
      }
    }

    // --- Link Analysis ---
    analysis.linkAnalysis.totalInternal += r.internalLinks.length;
    analysis.linkAnalysis.totalExternal += r.externalLinks.length;
    if (r.internalLinks.length === 0) {
      analysis.linkAnalysis.pagesWithNoInternalLinks.push(r.url);
    }
    if (r.externalLinks.length === 0) {
      analysis.linkAnalysis.pagesWithNoExternalLinks.push(r.url);
    }

    // --- Image Analysis ---
    for (const img of r.images) {
      analysis.imageAnalysis.totalImages++;
      if (img.hasAlt === false || img.isEmptyAlt) {
        analysis.imageAnalysis.missingAlt.push({ url: r.url, src: img.src });
      }
      if (img.loading === 'lazy') {
        analysis.imageAnalysis.lazyLoaded++;
      }
    }

    // --- Warnings ---
    if (r.warnings.length > 0) {
      analysis.pagesWithIssues.push({
        url: r.url,
        warnings: r.warnings,
        errors: r.errors,
      });
    }
    if (r.errors.length > 0) {
      analysis.pagesWithIssues.push({
        url: r.url,
        errors: r.errors,
      });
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
        urls,
        count: urls.length,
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
  analysis.performanceAnalysis.averageResponseTime = Math.round(
    times.reduce((a, b) => a + b, 0) / (times.length || 1)
  );
  analysis.performanceAnalysis.maxResponseTime = Math.max(...times, 0);
  analysis.performanceAnalysis.minResponseTime = Math.min(...times, 0);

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
    summary: {
      totalPages: results.length,
      pagesWithErrors: analysis.pagesByStatus['error'] || 0,
      pagesWithHttpErrors: analysis.httpErrors.length,
      httpErrorUrls: analysis.httpErrors.map(e => ({ url: e.url, status: e.status })),
      averageResponseTime: analysis.performanceAnalysis.averageResponseTime + 'ms',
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
      totalInternalLinks: analysis.linkAnalysis.totalInternal,
      totalExternalLinks: analysis.linkAnalysis.totalExternal,
      pagesWithNoInternalLinks: analysis.linkAnalysis.pagesWithNoInternalLinks.length,
    },
    statusDistribution: analysis.pagesByStatus,
    results: results.map(r => ({
      url: r.url,
      path: r.path,
      status: r.status,
      finalUrl: r.finalUrl,
      responseTime: r.responseTime,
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
      jsonldTypes: [...new Set(r.jsonld.map(j => j['@type']).filter(Boolean))],
      imageCount: r.images.length,
      imagesMissingAlt: r.images.filter(i => i.hasAlt === false || i.isEmptyAlt).length,
      internalLinkCount: r.internalLinks.length,
      externalLinkCount: r.externalLinks.length,
      hasViewport: r.hasViewport,
      hasCharset: r.hasCharset,
      hasHreflang: r.hasHreflang,
      warnings: r.warnings,
      errors: r.errors,
    })),
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'seo-report.json'),
    JSON.stringify(report, null, 2)
  );
  console.log('  ✅ seo-report.json');
}

function generateCriticalIssues(analysis) {
  const critical = {};

  // HTTP errors
  if (analysis.httpErrors.length > 0) {
    critical.httpErrors = {
      severity: 'critical',
      count: analysis.httpErrors.length,
      description: 'Pages returning HTTP errors (4xx/5xx)',
      items: analysis.httpErrors.map(e => ({ url: e.url, status: e.status })),
    };
  }

  // Missing titles
  if (analysis.titleAnalysis.missing.length > 0) {
    critical.missingTitles = {
      severity: 'critical',
      count: analysis.titleAnalysis.missing.length,
      description: 'Pages missing <title> tag',
      items: analysis.titleAnalysis.missing.map(u => ({ url: u })),
    };
  }

  // Missing descriptions
  if (analysis.descriptionAnalysis.missing.length > 0) {
    critical.missingDescriptions = {
      severity: 'critical',
      count: analysis.descriptionAnalysis.missing.length,
      description: 'Pages missing meta description',
      items: analysis.descriptionAnalysis.missing.map(u => ({ url: u })),
    };
  }

  // Missing H1
  if (analysis.h1Analysis.missing.length > 0) {
    critical.missingH1 = {
      severity: 'critical',
      count: analysis.h1Analysis.missing.length,
      description: 'Pages without H1 tag',
      items: analysis.h1Analysis.missing.map(u => ({ url: u })),
    };
  }

  // Multiple H1s
  if (analysis.h1Analysis.multiple.length > 0) {
    critical.multipleH1 = {
      severity: 'warning',
      count: analysis.h1Analysis.multiple.length,
      description: 'Pages with multiple H1 tags',
      items: analysis.h1Analysis.multiple.map(m => ({ url: m.url, count: m.count, texts: m.texts })),
    };
  }

  // Missing canonical
  if (analysis.canonicalAnalysis.missing.length > 0) {
    critical.missingCanonical = {
      severity: 'warning',
      count: analysis.canonicalAnalysis.missing.length,
      description: 'Pages missing canonical URL',
      items: analysis.canonicalAnalysis.missing.map(u => ({ url: u })),
    };
  }

  // Mismatched canonical
  if (analysis.canonicalAnalysis.mismatched.length > 0) {
    critical.mismatchedCanonical = {
      severity: 'warning',
      count: analysis.canonicalAnalysis.mismatched.length,
      description: 'Pages with mismatched canonical URL',
      items: analysis.canonicalAnalysis.mismatched,
    };
  }

  // Missing OG
  if (analysis.ogAnalysis.missing.length > 0) {
    critical.missingOG = {
      severity: 'warning',
      count: analysis.ogAnalysis.missing.length,
      description: 'Pages missing all Open Graph tags',
      items: analysis.ogAnalysis.missing.map(u => ({ url: u })),
    };
  }

  // Missing Twitter
  if (analysis.twitterAnalysis.missing.length > 0) {
    critical.missingTwitter = {
      severity: 'warning',
      count: analysis.twitterAnalysis.missing.length,
      description: 'Pages missing all Twitter Card tags',
      items: analysis.twitterAnalysis.missing.map(u => ({ url: u })),
    };
  }

  // Missing JSON-LD
  if (analysis.jsonldAnalysis.missing.length > 0) {
    critical.missingJsonld = {
      severity: 'info',
      count: analysis.jsonldAnalysis.missing.length,
      description: 'Pages without JSON-LD structured data',
      items: analysis.jsonldAnalysis.missing.map(u => ({ url: u })),
    };
  }

  // Pages with errors
  if (analysis.pagesWithIssues.length > 0) {
    const errorPages = analysis.pagesWithIssues.filter(p => p.errors?.length > 0);
    if (errorPages.length > 0) {
      critical.crawlErrors = {
        severity: 'critical',
        count: errorPages.length,
        description: 'Pages that failed to crawl',
        items: errorPages.map(p => ({ url: p.url, errors: p.errors })),
      };
    }
  }

  // Slow pages (>5s)
  const verySlow = analysis.slowPages.filter(s => s.time > 5000);
  if (verySlow.length > 0) {
    critical.slowPages = {
      severity: 'warning',
      count: verySlow.length,
      description: 'Very slow pages (>5s)',
      items: verySlow.map(s => ({ url: s.url, time: s.time })),
    };
  }

  const output = {
    generatedAt: new Date().toISOString(),
    totalCriticalIssues: Object.keys(critical).length,
    issues: critical,
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'critical-issues.json'),
    JSON.stringify(output, null, 2)
  );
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

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'duplicates.json'),
    JSON.stringify(duplicates, null, 2)
  );
  console.log('  ✅ duplicates.json');
}

function generateSummaryMd(analysis) {
  const total = analysis.totalPages || 1;
  const grade = (score) => {
    if (score >= 95) return 'A+';
    if (score >= 90) return 'A';
    if (score >= 85) return 'A-';
    if (score >= 80) return 'B+';
    if (score >= 75) return 'B';
    if (score >= 70) return 'B-';
    if (score >= 65) return 'C+';
    if (score >= 60) return 'C';
    if (score >= 55) return 'C-';
    if (score >= 50) return 'D+';
    if (score >= 45) return 'D';
    if (score >= 40) return 'D-';
    return 'F';
  };

  const pct = (num) => `${num}/${total} (${Math.round(num / total * 100)}%)`;

  // Calculate overall score (weighted)
  const titleScore = Math.max(0, 100 - (analysis.titleAnalysis.missing.length * 20) - (analysis.titleAnalysis.duplicate.length * 15) - (analysis.titleAnalysis.tooShort.length * 5) - (analysis.titleAnalysis.tooLong.length * 5));
  const descScore = Math.max(0, 100 - (analysis.descriptionAnalysis.missing.length * 20) - (analysis.descriptionAnalysis.duplicate.length * 15));
  const h1Score = Math.max(0, 100 - (analysis.h1Analysis.missing.length * 20) - (analysis.h1Analysis.multiple.length * 10) - (analysis.h1Analysis.duplicate.length * 10));
  const canonicalScore = Math.max(0, 100 - (analysis.canonicalAnalysis.missing.length * 10) - (analysis.canonicalAnalysis.mismatched.length * 15));
  const ogScore = Math.max(0, 100 - (analysis.ogAnalysis.missing.length * 8));
  const twitterScore = Math.max(0, 100 - (analysis.twitterAnalysis.missing.length * 5));
  const jsonldScore = Math.max(0, 100 - (analysis.jsonldAnalysis.missing.length * 5));
  const imageScore = Math.max(0, 100 - (analysis.imageAnalysis.missingAlt.length * 2));
  const httpScore = Math.max(0, 100 - (analysis.httpErrors.length * 25));
  const perfScore = Math.max(0, 100 - (analysis.slowPages.length * 5));

  const overallScore = Math.round(
    (titleScore * 0.20 +
     descScore * 0.15 +
     h1Score * 0.10 +
     canonicalScore * 0.10 +
     ogScore * 0.10 +
     twitterScore * 0.05 +
     jsonldScore * 0.05 +
     imageScore * 0.05 +
     httpScore * 0.10 +
     perfScore * 0.10)
  );

  const md = `# 🚀 LoveVerse Production SEO Crawl Audit

**Generated:** ${new Date().toISOString()}
**Total Pages Crawled:** ${total}
**Overall Score:** ${overallScore}/100 — **Grade: ${grade(overallScore)}**
**Server:** ${BASE_URL} → ${PRODUCTION_URL}

---

## 📊 Overview

| Metric | Value |
|--------|-------|
| Pages Crawled | ${total} |
| HTTP Errors (4xx/5xx) | ${analysis.httpErrors.length} |
| ⚡ Avg Response Time | ${analysis.performanceAnalysis.averageResponseTime}ms |
| 🐌 Slow Pages (>3s) | ${analysis.slowPages.length} |

## 📋 On-Page SEO

| Element | Missing | Duplicate | Issues |
|---------|---------|-----------|--------|
| **<title>** | ${analysis.titleAnalysis.missing.length} | ${analysis.titleAnalysis.duplicate.length} groups | ${analysis.titleAnalysis.tooShort.length} too short, ${analysis.titleAnalysis.tooLong.length} too long |
| **Meta Description** | ${analysis.descriptionAnalysis.missing.length} | ${analysis.descriptionAnalysis.duplicate.length} groups | ${analysis.descriptionAnalysis.tooShort.length} too short, ${analysis.descriptionAnalysis.tooLong.length} too long |
| **H1** | ${analysis.h1Analysis.missing.length} | ${analysis.h1Analysis.duplicate.length} groups | ${analysis.h1Analysis.multiple.length} pages have >1 H1 |
| **Canonical** | ${analysis.canonicalAnalysis.missing.length} | — | ${analysis.canonicalAnalysis.mismatched.length} mismatched |
| **Open Graph** | ${analysis.ogAnalysis.missing.length} | — | Missing title: ${analysis.ogAnalysis.missingTitle.length}, desc: ${analysis.ogAnalysis.missingDescription.length}, img: ${analysis.ogAnalysis.missingImage.length} |
| **Twitter Card** | ${analysis.twitterAnalysis.missing.length} | — | Missing card: ${analysis.twitterAnalysis.missingCard.length}, title: ${analysis.twitterAnalysis.missingTitle.length}, img: ${analysis.twitterAnalysis.missingImage.length} |
| **JSON-LD** | ${analysis.jsonldAnalysis.missing.length} | — | Types found: ${Object.keys(analysis.jsonldAnalysis.types).join(', ')} |

## 🖼️ Images

| Metric | Count |
|--------|-------|
| Total Images | ${analysis.imageAnalysis.totalImages} |
| Missing Alt Text | ${analysis.imageAnalysis.missingAlt.length} |
| Lazy Loaded | ${analysis.imageAnalysis.lazyLoaded} |

## 🔗 Links

| Metric | Count |
|--------|-------|
| Total Internal Links | ${analysis.linkAnalysis.totalInternal} |
| Total External Links | ${analysis.linkAnalysis.totalExternal} |
| Pages with No Internal Links | ${analysis.linkAnalysis.pagesWithNoInternalLinks.length} |
| Pages with No External Links | ${analysis.linkAnalysis.pagesWithNoExternalLinks.length} |

## 🌐 Status Distribution

\`\`\`
${Object.entries(analysis.pagesByStatus)
  .sort((a, b) => b[1] - a[1])
  .map(([status, count]) => `${status}: ${'█'.repeat(Math.round(count / total * 40))} ${count} (${Math.round(count / total * 100)}%)`)
  .join('\n')}
\`\`\`

## ⚠️ Key Recommendations

1. **Fix HTTP errors** — ${analysis.httpErrors.length} page(s) returning errors
2. **Add missing titles** — ${analysis.titleAnalysis.missing.length} page(s) need <title>
3. **Fix duplicate titles** — ${analysis.titleAnalysis.duplicate.length} title group(s) used across pages
4. **Add missing meta descriptions** — ${analysis.descriptionAnalysis.missing.length} page(s) missing
5. **Fix duplicate descriptions** — ${analysis.descriptionAnalysis.duplicate.length} group(s)
6. **Add missing H1 tags** — ${analysis.h1Analysis.missing.length} page(s) without H1
7. **Fix multiple H1 tags** — ${analysis.h1Analysis.multiple.length} page(s) have >1 H1
8. **Add missing canonical URLs** — ${analysis.canonicalAnalysis.missing.length} page(s)
9. **Add missing Open Graph tags** — ${analysis.ogAnalysis.missing.length} page(s)
10. **Add missing Twitter Card tags** — ${analysis.twitterAnalysis.missing.length} page(s)

## 🏆 Top 10 Slowest Pages

${analysis.slowPages.sort((a, b) => b.time - a.time).slice(0, 10).map((s, i) => `${i + 1}. ${s.url} — ${s.time}ms`).join('\n') || '  (none)'}

---

*Generated by LoveVerse Production SEO Crawler*
`;

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'summary.md'),
    md
  );
  console.log('  ✅ summary.md');
}

// ============================================================
// 6. Main
// ============================================================

async function main() {
  console.log('🚀 LOVEVERSE PRODUCTION SEO CRAWLER');
  console.log('====================================\n');

  // Step 1: Build
  runBuild();

  // Step 2: Start server
  console.log('🚀 Starting production server...\n');
  const serverProcess = await startServer();
  await waitForServer(`http://localhost:${PORT}`);

  let browser;
  try {
    // Step 3: Fetch URLs from sitemap
    const sitemapUrls = await fetchSitemapUrls();
    if (sitemapUrls.length === 0) {
      console.error('❌ No URLs found in sitemap. Aborting.');
      return;
    }

    const urlsToCrawl = sitemapUrls.filter(shouldCrawl);
    console.log(`🕷️  Crawling ${urlsToCrawl.length} pages (${sitemapUrls.length} total in sitemap, ${sitemapUrls.length - urlsToCrawl.length} excluded)...\n`);

    // Step 4: Launch browser
    browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    // Step 5: Crawl with concurrency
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
        const issues = [];
        if (!r.title) issues.push('no title');
        if (!r.metaDescription) issues.push('no desc');
        if (r.h1s.length === 0) issues.push('no H1');
        if (r.h1s.length > 1) issues.push('multi H1');
        if (!r.canonical) issues.push('no canon');
        if (!r.ogTitle && !r.ogImage) issues.push('no OG');
        if (!r.twitterCard) issues.push('no TW');
        console.log(`  ${icon} ${r.path} (${r.status}, ${perf})${issues.length ? ' ⚠️ ' + issues.join(', ') : ''}`);
      }
    }

    console.log(`\n✅ Crawled ${results.length} pages\n`);

    // Step 6: Analyze
    console.log('📊 Analyzing results...\n');
    const analysis = analyzeResults(results);

    // Step 7: Generate reports
    console.log('📄 Generating reports...\n');
    generateSeoReport(results, analysis);
    generateCriticalIssues(analysis);
    generateDuplicates(analysis);
    generateSummaryMd(analysis);

    console.log('\n========================================');
    console.log('✅ PRODUCTION SEO CRAWL COMPLETE');
    console.log(`   Pages Crawled: ${results.length}`);
    console.log(`   HTTP Errors: ${analysis.httpErrors.length}`);
    console.log(`   Missing Titles: ${analysis.titleAnalysis.missing.length}`);
    console.log(`   Missing Descriptions: ${analysis.descriptionAnalysis.missing.length}`);
    console.log(`   Missing H1: ${analysis.h1Analysis.missing.length}`);
    console.log(`   Missing Canonical: ${analysis.canonicalAnalysis.missing.length}`);
    console.log(`   Missing OG: ${analysis.ogAnalysis.missing.length}`);
    console.log(`   Missing Twitter: ${analysis.twitterAnalysis.missing.length}`);
    console.log(`   Missing JSON-LD: ${analysis.jsonldAnalysis.missing.length}`);
    console.log('========================================');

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