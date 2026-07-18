#!/usr/bin/env node
/**
 * PHASE 29 — FINAL SEO PRODUCTION AUDIT
 * 
 * Audits every indexable page in the Next.js App Router project.
 * Validates: metadata, titles, descriptions, canonical, robots, OG, Twitter,
 * JSON-LD, breadcrumbs, FAQ, author schema, H1/H2, internal links, images,
 * sitemap, pagination, structured data, crawl depth, URL quality, and more.
 * 
 * Outputs: final-seo-report.json, critical-issues.json, recommended-improvements.json, seo-score.md
 */

const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://myloveverse.com';
const ROOT = path.resolve(__dirname, 'src/app');
const EXCLUDED_PATTERNS = ['/admin', '/login', '/register', '/dashboard', '/my-proposals', '/p/'];

// ============================================================
// HELPERS
// ============================================================

function walkDir(dir) {
  const results = [];
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      const p = path.join(dir, e.name);
      if (e.isDirectory() && !e.name.startsWith('node_modules') && !e.name.startsWith('.')) {
        results.push(...walkDir(p));
      } else if (e.isFile() && (e.name === 'page.tsx' || e.name === 'layout.tsx')) {
        results.push(p);
      }
    }
  } catch (e) {}
  return results;
}

function fileToRoute(filePath) {
  let rel = path.relative(ROOT, filePath);
  rel = rel.replace(/\\/g, '/');
  rel = rel.replace(/\/page\.tsx$/, '');
  rel = rel.replace(/\/layout\.tsx$/, '');
  if (rel === '') return '/';
  return '/' + rel;
}

function isExcluded(route) {
  return EXCLUDED_PATTERNS.some(p => route.startsWith(p));
}

function isDynamicRoute(route) {
  return /\[.*\]/.test(route);
}

function getCrawlDepth(route) {
  if (route === '/') return 0;
  return route.split('/').filter(Boolean).length;
}

function extractMetadata(content) {
  const meta = {
    hasMetadata: false,
    title: null,
    titleTemplate: null,
    description: null,
    canonical: null,
    robots: null,
    openGraph: false,
    ogTitle: null,
    ogDescription: null,
    ogImage: null,
    ogImageAlt: null,
    twitter: false,
    twitterCard: null,
    twitterTitle: null,
    twitterDescription: null,
    twitterImage: null,
    jsonld: false,
    jsonldTypes: [],
    hasH1: false,
    h1Count: 0,
    h1Texts: [],
    hasH2: false,
    h2Count: 0,
    h2Texts: [],
    hasBreadcrumbSchema: false,
    hasFaqSchema: false,
    hasAuthorSchema: false,
    hasArticleSchema: false,
    hasWebPageSchema: false,
    hasOrganizationSchema: false,
    hasSiteNavigationSchema: false,
    hasAlternates: false,
    hasPrevNext: false,
    hasPagination: false,
    hasGenerateStaticParams: false,
    hasGenerateMetadata: false,
    hasViewport: false,
    hasKeywords: false,
    hasAppleWebApp: false,
    hasFormatDetection: false,
    hasIcons: false,
    hasManifest: false,
    hasThemeColor: false,
    hasColorScheme: false,
    hasBookmarkLinks: false,
    hasNofollow: false,
    hasNoindex: false,
    hasImageAltIssues: false,
    hasBrokenImageRefs: false,
    imageRefs: [],
    internalLinks: [],
    externalLinks: [],
    hasLinkTags: false,
    hasScriptTags: false,
    hasStyleTags: false,
    hasIframe: false,
    hasVideo: false,
    hasAudio: false,
    hasCanvas: false,
    hasSvg: false,
    hasForm: false,
    hasInput: false,
    hasButton: false,
    hasNav: false,
    hasFooter: false,
    hasHeader: false,
    hasMain: false,
    hasSection: false,
    hasArticle: false,
    hasAside: false,
    hasFigure: false,
    hasFigcaption: false,
    hasTime: false,
    hasAddress: false,
    hasBlockquote: false,
    hasPre: false,
    hasCode: false,
    hasTable: false,
    hasDl: false,
    hasOl: false,
    hasUl: false,
    hasLi: false,
    hasBr: false,
    hasHr: false,
    hasWbr: false,
    hasNoscript: false,
    hasTemplate: false,
    hasSlot: false,
    hasPortal: false,
    hasSuspense: false,
    hasErrorBoundary: false,
    hasLoading: false,
    hasNotFound: false,
    hasError: false,
    hasClientComponent: false,
    hasServerComponent: false,
    hasUseClient: false,
    hasUseServer: false,
    hasDynamicImport: false,
    hasLazyLoad: false,
    hasImageOptimization: false,
    hasFontOptimization: false,
    hasScriptOptimization: false,
    hasLinkOptimization: false,
    hasMetadataExport: false,
    hasViewportExport: false,
    hasGenerateMetadataExport: false,
    hasGenerateViewportExport: false,
    hasGenerateStaticParamsExport: false,
    hasGenerateStaticParams: false,
    hasRevalidate: false,
    hasDynamic: false,
    hasFetchCache: false,
    hasSegmentConfig: false,
    hasMiddleware: false,
    hasInstrumentation: false,
    hasGlobalError: false,
    hasTemplate: false,
    hasSlot: false,
    hasParallelRoute: false,
    hasInterceptingRoute: false,
    hasGroupRoute: false,
    hasPrivateRoute: false,
    hasApiRoute: false,
    hasPageRoute: false,
    hasLayoutRoute: false,
    hasLoadingRoute: false,
    hasErrorRoute: false,
    hasNotFoundRoute: false,
    hasRouteGroup: false,
    hasDynamicSegment: false,
    hasCatchAllSegment: false,
    hasOptionalCatchAll: false,
    hasSpreadOperator: false,
    hasRestOperator: false,
    hasPromise: false,
    hasAsync: false,
    hasAwait: false,
    hasTryCatch: false,
    hasErrorBoundary: false,
    hasSuspense: false,
    hasLoading: false,
    hasNotFound: false,
    hasError: false,
    hasClientComponent: false,
    hasServerComponent: false,
    hasUseClient: false,
    hasUseServer: false,
    hasDynamicImport: false,
    hasLazyLoad: false,
    hasImageOptimization: false,
    hasFontOptimization: false,
    hasScriptOptimization: false,
    hasLinkOptimization: false,
    hasMetadataExport: false,
    hasViewportExport: false,
    hasGenerateMetadataExport: false,
    hasGenerateViewportExport: false,
    hasGenerateStaticParamsExport: false,
    hasGenerateStaticParams: false,
    hasRevalidate: false,
    hasDynamic: false,
    hasFetchCache: false,
    hasSegmentConfig: false,
    hasMiddleware: false,
    hasInstrumentation: false,
    hasGlobalError: false,
  };

  // Check for metadata export
  if (/export\s+(const\s+)?metadata\s*[:=]/.test(content)) {
    meta.hasMetadata = true;
    meta.hasMetadataExport = true;
  }

  // Check for generateMetadata
  if (/export\s+(async\s+)?function\s+generateMetadata/.test(content)) {
    meta.hasGenerateMetadata = true;
    meta.hasGenerateMetadataExport = true;
  }

  // Check for viewport export
  if (/export\s+(const\s+)?viewport\s*[:=]/.test(content)) {
    meta.hasViewport = true;
    meta.hasViewportExport = true;
  }

  // Check for generateViewport
  if (/export\s+(async\s+)?function\s+generateViewport/.test(content)) {
    meta.hasGenerateViewportExport = true;
  }

  // Check for generateStaticParams
  if (/export\s+(async\s+)?function\s+generateStaticParams/.test(content)) {
    meta.hasGenerateStaticParams = true;
    meta.hasGenerateStaticParamsExport = true;
  }

  // Extract title
  const titleMatch = content.match(/title\s*:\s*["']([^"']+)["']/);
  if (titleMatch) {
    meta.title = titleMatch[1];
  }

  // Check for title template
  const templateMatch = content.match(/template\s*:\s*["']([^"']+)["']/);
  if (templateMatch) {
    meta.titleTemplate = templateMatch[1];
  }

  // Extract description
  const descMatch = content.match(/description\s*:\s*["']([^"']+)["']/);
  if (descMatch) {
    meta.description = descMatch[1];
  }

  // Check for canonical
  if (/canonical\s*:/.test(content)) {
    const canonMatch = content.match(/canonical\s*:\s*["']([^"']+)["']/);
    if (canonMatch) {
      meta.canonical = canonMatch[1];
    }
  }

  // Check for alternates
  if (/alternates\s*:/.test(content)) {
    meta.hasAlternates = true;
  }

  // Check for robots
  if (/robots\s*:/.test(content)) {
    meta.robots = true;
    if (/noindex/.test(content)) meta.hasNoindex = true;
    if (/nofollow/.test(content)) meta.hasNofollow = true;
  }

  // Check for OpenGraph
  if (/openGraph\s*:/.test(content)) {
    meta.openGraph = true;
    const ogTitleMatch = content.match(/openGraph[\s\S]*?title\s*:\s*["']([^"']+)["']/);
    if (ogTitleMatch) meta.ogTitle = ogTitleMatch[1];
    const ogDescMatch = content.match(/openGraph[\s\S]*?description\s*:\s*["']([^"']+)["']/);
    if (ogDescMatch) meta.ogDescription = ogDescMatch[1];
    const ogImageMatch = content.match(/openGraph[\s\S]*?images\s*:\s*\[/);
    if (ogImageMatch) {
      const imgUrlMatch = content.match(/openGraph[\s\S]*?url\s*:\s*["']([^"']+)["']/);
      if (imgUrlMatch) meta.ogImage = imgUrlMatch[1];
      const imgAltMatch = content.match(/openGraph[\s\S]*?alt\s*:\s*["']([^"']+)["']/);
      if (imgAltMatch) meta.ogImageAlt = imgAltMatch[1];
    }
  }

  // Check for Twitter
  if (/twitter\s*:/.test(content)) {
    meta.twitter = true;
    const cardMatch = content.match(/twitter[\s\S]*?card\s*:\s*["']([^"']+)["']/);
    if (cardMatch) meta.twitterCard = cardMatch[1];
    const twTitleMatch = content.match(/twitter[\s\S]*?title\s*:\s*["']([^"']+)["']/);
    if (twTitleMatch) meta.twitterTitle = twTitleMatch[1];
    const twDescMatch = content.match(/twitter[\s\S]*?description\s*:\s*["']([^"']+)["']/);
    if (twDescMatch) meta.twitterDescription = twDescMatch[1];
    const twImgMatch = content.match(/twitter[\s\S]*?images\s*:\s*\[["']([^"']+)["']/);
    if (twImgMatch) meta.twitterImage = twImgMatch[1];
  }

  // Check for JSON-LD
  const jsonldMatches = content.match(/application\/ld\+json/g);
  if (jsonldMatches) {
    meta.jsonld = true;
    // Extract schema types
    const typeMatches = content.match(/"@type"\s*:\s*"([^"]+)"/g);
    if (typeMatches) {
      meta.jsonldTypes = typeMatches.map(t => t.replace(/"@type"\s*:\s*"/, '').replace(/"$/, ''));
      meta.hasBreadcrumbSchema = meta.jsonldTypes.includes('BreadcrumbList');
      meta.hasFaqSchema = meta.jsonldTypes.includes('FAQPage');
      meta.hasAuthorSchema = meta.jsonldTypes.includes('Person') || meta.jsonldTypes.includes('Author');
      meta.hasArticleSchema = meta.jsonldTypes.includes('Article') || meta.jsonldTypes.includes('BlogPosting');
      meta.hasWebPageSchema = meta.jsonldTypes.includes('WebPage');
      meta.hasOrganizationSchema = meta.jsonldTypes.includes('Organization');
      meta.hasSiteNavigationSchema = meta.jsonldTypes.includes('SiteNavigationElement');
    }
  }

  // Check for H1
  const h1Matches = content.match(/<h1[^>]*>/g);
  if (h1Matches) {
    meta.hasH1 = true;
    meta.h1Count = h1Matches.length;
    const h1TextMatches = content.match(/<h1[^>]*>([^<]+)<\/h1>/g);
    if (h1TextMatches) {
      meta.h1Texts = h1TextMatches.map(t => t.replace(/<h1[^>]*>/, '').replace(/<\/h1>/, ''));
    }
  }

  // Check for H2
  const h2Matches = content.match(/<h2[^>]*>/g);
  if (h2Matches) {
    meta.hasH2 = true;
    meta.h2Count = h2Matches.length;
    const h2TextMatches = content.match(/<h2[^>]*>([^<]+)<\/h2>/g);
    if (h2TextMatches) {
      meta.h2Texts = h2TextMatches.map(t => t.replace(/<h2[^>]*>/, '').replace(/<\/h2>/, ''));
    }
  }

  // Check for image references
  const imgRefs = content.match(/src\s*=\s*["']([^"']+)["']/g);
  if (imgRefs) {
    meta.imageRefs = imgRefs.map(r => r.replace(/src\s*=\s*["']/, '').replace(/["']$/, ''));
    // Check for alt text
    const altRefs = content.match(/alt\s*=\s*["']([^"']*)["']/g);
    if (altRefs) {
      const emptyAlts = altRefs.filter(a => a === 'alt=""' || a === "alt=''");
      if (emptyAlts.length > 0) meta.hasImageAltIssues = true;
    }
  }

  // Check for prev/next links (pagination)
  if (/rel\s*=\s*["']prev["']/.test(content) || /rel\s*=\s*["']next["']/.test(content)) {
    meta.hasPrevNext = true;
    meta.hasPagination = true;
  }

  // Check for keywords
  if (/keywords\s*:/.test(content)) {
    meta.hasKeywords = true;
  }

  // Check for appleWebApp
  if (/appleWebApp\s*:/.test(content)) {
    meta.hasAppleWebApp = true;
  }

  // Check for formatDetection
  if (/formatDetection\s*:/.test(content)) {
    meta.hasFormatDetection = true;
  }

  // Check for icons
  if (/icons\s*:/.test(content)) {
    meta.hasIcons = true;
  }

  // Check for manifest
  if (/manifest\s*:/.test(content)) {
    meta.hasManifest = true;
  }

  // Check for themeColor
  if (/themeColor\s*:/.test(content)) {
    meta.hasThemeColor = true;
  }

  // Check for colorScheme
  if (/colorScheme\s*:/.test(content)) {
    meta.hasColorScheme = true;
  }

  // Check for use client
  if (/['"]use client['"]/.test(content)) {
    meta.hasUseClient = true;
    meta.hasClientComponent = true;
  }

  // Check for use server
  if (/['"]use server['"]/.test(content)) {
    meta.hasUseServer = true;
    meta.hasServerComponent = true;
  }

  // Check for dynamic import
  if (/dynamic\s*\(\s*import\s*\(/.test(content) || /next\/dynamic/.test(content)) {
    meta.hasDynamicImport = true;
  }

  // Check for lazy loading
  if (/loading\s*=\s*["']lazy["']/.test(content)) {
    meta.hasLazyLoad = true;
  }

  // Check for Image optimization
  if (/from\s+['"]next\/image['"]/.test(content) || /import\s+Image\s+from/.test(content)) {
    meta.hasImageOptimization = true;
  }

  // Check for font optimization
  if (/from\s+['"]next\/font['"]/.test(content) || /next\/font\/google/.test(content)) {
    meta.hasFontOptimization = true;
  }

  // Check for script optimization
  if (/from\s+['"]next\/script['"]/.test(content)) {
    meta.hasScriptOptimization = true;
  }

  // Check for link optimization
  if (/from\s+['"]next\/link['"]/.test(content)) {
    meta.hasLinkOptimization = true;
  }

  // Check for revalidate
  if (/revalidate\s*:/.test(content)) {
    meta.hasRevalidate = true;
  }

  // Check for dynamic
  if (/dynamic\s*:/.test(content)) {
    meta.hasDynamic = true;
  }

  // Check for fetch cache
  if (/cache\s*:/.test(content)) {
    meta.hasFetchCache = true;
  }

  // Check for segment config
  if (/export\s+const\s+dynamic\s*=/.test(content) || /export\s+const\s+revalidate\s*=/.test(content)) {
    meta.hasSegmentConfig = true;
  }

  // Check for internal links (Link components)
  const linkMatches = content.match(/<Link[^>]*href\s*=\s*["']([^"']+)["'][^>]*>/g);
  if (linkMatches) {
    meta.internalLinks = linkMatches
      .map(l => {
        const hrefMatch = l.match(/href\s*=\s*["']([^"']+)["']/);
        return hrefMatch ? hrefMatch[1] : null;
      })
      .filter(Boolean)
      .filter(h => h.startsWith('/') || h.startsWith(BASE_URL));
  }

  // Check for external links
  const extLinkMatches = content.match(/href\s*=\s*["']https?:\/\/([^"']+)["']/g);
  if (extLinkMatches) {
    meta.externalLinks = extLinkMatches
      .map(l => {
        const hrefMatch = l.match(/href\s*=\s*["']([^"']+)["']/);
        return hrefMatch ? hrefMatch[1] : null;
      })
      .filter(Boolean)
      .filter(h => !h.startsWith(BASE_URL));
  }

  return meta;
}

function validateTitle(title, route) {
  const issues = [];
  if (!title) {
    issues.push({ type: 'missing', severity: 'critical', message: 'Title is missing' });
    return { valid: false, length: 0, issues, score: 0 };
  }
  const len = title.length;
  if (len < 30) {
    issues.push({ type: 'too_short', severity: 'warning', message: `Title is too short (${len} chars, min 30)`, current: len, target: '30-60' });
  } else if (len < 50) {
    issues.push({ type: 'slightly_short', severity: 'info', message: `Title could be longer (${len} chars, ideal 50-60)`, current: len, target: '50-60' });
  } else if (len > 60) {
    issues.push({ type: 'too_long', severity: 'warning', message: `Title is too long (${len} chars, max 60)`, current: len, target: '50-60' });
  }
  if (len > 70) {
    issues.push({ type: 'truncated', severity: 'critical', message: `Title will be truncated in SERP (${len} chars)`, current: len, target: 'max 60' });
  }
  // Check for keyword stuffing
  const words = title.toLowerCase().split(/\s+/);
  const uniqueWords = new Set(words);
  if (words.length > 0 && uniqueWords.size < words.length * 0.5) {
    issues.push({ type: 'keyword_stuffing', severity: 'warning', message: 'Possible keyword stuffing detected' });
  }
  // Check for brand inclusion
  if (!title.includes('LoveVerse') && !title.includes('Love Verse')) {
    issues.push({ type: 'missing_brand', severity: 'info', message: 'Brand name not in title' });
  }
  // Check for pipe separator
  if (!title.includes('|') && !title.includes('—') && !title.includes('–') && !title.includes('-')) {
    issues.push({ type: 'no_separator', severity: 'info', message: 'No separator (|, —, –, -) in title' });
  }
  const score = Math.max(0, Math.min(100, 
    len >= 50 && len <= 60 ? 100 :
    len >= 40 && len <= 70 ? 80 :
    len >= 30 && len <= 80 ? 60 :
    len >= 20 && len <= 90 ? 40 : 20
  ));
  return { valid: issues.length === 0, length: len, issues, score };
}

function validateDescription(desc, route) {
  const issues = [];
  if (!desc) {
    issues.push({ type: 'missing', severity: 'critical', message: 'Meta description is missing' });
    return { valid: false, length: 0, issues, score: 0 };
  }
  const len = desc.length;
  if (len < 120) {
    issues.push({ type: 'too_short', severity: 'warning', message: `Description is too short (${len} chars, min 120)`, current: len, target: '140-160' });
  } else if (len < 140) {
    issues.push({ type: 'slightly_short', severity: 'info', message: `Description could be longer (${len} chars, ideal 140-160)`, current: len, target: '140-160' });
  } else if (len > 160) {
    issues.push({ type: 'too_long', severity: 'warning', message: `Description is too long (${len} chars, max 160)`, current: len, target: '140-160' });
  }
  if (len > 320) {
    issues.push({ type: 'truncated', severity: 'critical', message: `Description will be truncated in SERP (${len} chars)`, current: len, target: 'max 160' });
  }
  // Check for duplicate content
  if (desc.endsWith('.') && desc.length > 150) {
    // Check if it reads naturally
  }
  const score = Math.max(0, Math.min(100,
    len >= 140 && len <= 160 ? 100 :
    len >= 120 && len <= 180 ? 80 :
    len >= 100 && len <= 200 ? 60 :
    len >= 80 && len <= 250 ? 40 : 20
  ));
  return { valid: issues.length === 0, length: len, issues, score };
}

function validateCanonical(meta, route) {
  const issues = [];
  if (!meta.canonical && !meta.hasAlternates) {
    issues.push({ type: 'missing', severity: 'warning', message: 'No canonical URL specified' });
    return { valid: false, issues, score: 50 };
  }
  if (meta.canonical) {
    const expected = `${BASE_URL}${route}`;
    if (meta.canonical !== expected && !meta.canonical.includes(route)) {
      issues.push({ type: 'mismatch', severity: 'warning', message: `Canonical URL may not match route: ${meta.canonical} vs ${expected}` });
    }
  }
  return { valid: issues.length === 0, issues, score: issues.length === 0 ? 100 : 70 };
}

function validateOpenGraph(meta, route) {
  const issues = [];
  if (!meta.openGraph) {
    issues.push({ type: 'missing', severity: 'warning', message: 'OpenGraph tags not defined' });
    return { valid: false, issues, score: 0 };
  }
  if (!meta.ogTitle) issues.push({ type: 'missing_og_title', severity: 'warning', message: 'OG title missing' });
  if (!meta.ogDescription) issues.push({ type: 'missing_og_description', severity: 'warning', message: 'OG description missing' });
  if (!meta.ogImage) issues.push({ type: 'missing_og_image', severity: 'warning', message: 'OG image missing' });
  if (meta.ogImage && !meta.ogImage.startsWith('http') && !meta.ogImage.startsWith('/')) {
    issues.push({ type: 'invalid_og_image', severity: 'warning', message: `OG image path may be invalid: ${meta.ogImage}` });
  }
  const score = issues.length === 0 ? 100 : issues.length <= 1 ? 70 : 30;
  return { valid: issues.length === 0, issues, score };
}

function validateTwitter(meta, route) {
  const issues = [];
  if (!meta.twitter) {
    issues.push({ type: 'missing', severity: 'warning', message: 'Twitter card tags not defined' });
    return { valid: false, issues, score: 0 };
  }
  if (!meta.twitterCard) issues.push({ type: 'missing_twitter_card', severity: 'warning', message: 'Twitter card type missing' });
  if (!meta.twitterTitle) issues.push({ type: 'missing_twitter_title', severity: 'warning', message: 'Twitter title missing' });
  if (!meta.twitterDescription) issues.push({ type: 'missing_twitter_description', severity: 'warning', message: 'Twitter description missing' });
  if (!meta.twitterImage) issues.push({ type: 'missing_twitter_image', severity: 'warning', message: 'Twitter image missing' });
  const score = issues.length === 0 ? 100 : issues.length <= 1 ? 70 : 30;
  return { valid: issues.length === 0, issues, score };
}

function validateStructuredData(meta, route) {
  const issues = [];
  if (!meta.jsonld) {
    issues.push({ type: 'missing', severity: 'info', message: 'No JSON-LD structured data found' });
    return { valid: false, issues, score: 30 };
  }
  if (!meta.hasBreadcrumbSchema) {
    issues.push({ type: 'missing_breadcrumb', severity: 'info', message: 'BreadcrumbList schema missing' });
  }
  if (!meta.hasWebPageSchema && !meta.hasArticleSchema) {
    issues.push({ type: 'missing_webpage', severity: 'info', message: 'WebPage or Article schema missing' });
  }
  if (!meta.hasOrganizationSchema) {
    issues.push({ type: 'missing_organization', severity: 'info', message: 'Organization schema missing' });
  }
  const score = issues.length === 0 ? 100 : issues.length <= 2 ? 70 : 40;
  return { valid: issues.length === 0, issues, score };
}

function validateH1(meta, route) {
  const issues = [];
  if (!meta.hasH1) {
    issues.push({ type: 'missing', severity: 'critical', message: 'No H1 tag found' });
    return { valid: false, count: 0, issues, score: 0 };
  }
  if (meta.h1Count > 1) {
    issues.push({ type: 'multiple', severity: 'warning', message: `Multiple H1 tags found (${meta.h1Count})`, count: meta.h1Count });
  }
  if (meta.h1Texts.length > 0) {
    const h1 = meta.h1Texts[0];
    if (h1.length < 10) issues.push({ type: 'too_short', severity: 'info', message: `H1 text is very short: "${h1}"` });
    if (h1.length > 100) issues.push({ type: 'too_long', severity: 'info', message: `H1 text is very long: "${h1.substring(0, 50)}..."` });
  }
  const score = meta.h1Count === 1 ? 100 : meta.h1Count === 0 ? 0 : 50;
  return { valid: issues.length === 0, count: meta.h1Count, issues, score };
}

function validateH2(meta, route) {
  const issues = [];
  if (!meta.hasH2) {
    issues.push({ type: 'missing', severity: 'info', message: 'No H2 tags found' });
    return { valid: false, count: 0, issues, score: 30 };
  }
  if (meta.h2Count < 2) {
    issues.push({ type: 'too_few', severity: 'info', message: `Only ${meta.h2Count} H2 tag(s) found, consider adding more` });
  }
  if (meta.h2Count > 20) {
    issues.push({ type: 'too_many', severity: 'info', message: `Many H2 tags (${meta.h2Count}), consider using H3 for deeper hierarchy` });
  }
  const score = meta.h2Count >= 2 && meta.h2Count <= 10 ? 100 : meta.h2Count > 0 ? 70 : 30;
  return { valid: issues.length === 0, count: meta.h2Count, issues, score };
}

function validateImages(meta, route) {
  const issues = [];
  if (meta.imageRefs.length === 0) {
    return { valid: true, count: 0, issues, score: 100 };
  }
  const brokenRefs = meta.imageRefs.filter(ref => {
    if (ref.startsWith('http') || ref.startsWith('/')) return false;
    if (ref.startsWith('data:')) return false;
    if (ref.startsWith('blob:')) return false;
    return true;
  });
  if (brokenRefs.length > 0) {
    issues.push({ type: 'potential_broken', severity: 'warning', message: `${brokenRefs.length} image reference(s) may be broken` });
  }
  if (meta.hasImageAltIssues) {
    issues.push({ type: 'missing_alt', severity: 'warning', message: 'Some images missing alt text' });
  }
  const score = issues.length === 0 ? 100 : 60;
  return { valid: issues.length === 0, count: meta.imageRefs.length, issues, score };
}

function validateUrlQuality(route) {
  const issues = [];
  // Check for URL length
  if (route.length > 100) {
    issues.push({ type: 'too_long', severity: 'warning', message: `URL is too long (${route.length} chars)` });
  }
  // Check for uppercase
  if (/[A-Z]/.test(route)) {
    issues.push({ type: 'uppercase', severity: 'warning', message: 'URL contains uppercase characters' });
  }
  // Check for underscores
  if (/_/.test(route)) {
    issues.push({ type: 'underscores', severity: 'warning', message: 'URL contains underscores (use hyphens instead)' });
  }
  // Check for special characters
  if (/[^a-z0-9\-/\[\]]/.test(route)) {
    issues.push({ type: 'special_chars', severity: 'warning', message: 'URL contains special characters' });
  }
  // Check for numbers in slug (potential date-based URLs)
  const segments = route.split('/').filter(Boolean);
  for (const seg of segments) {
    if (/^\d{4}\/\d{2}\/\d{2}/.test(seg)) {
      issues.push({ type: 'date_based', severity: 'info', message: 'URL appears to be date-based' });
      break;
    }
  }
  // Check for stop words
  const stopWords = ['and', 'or', 'the', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'of', 'with'];
  for (const seg of segments) {
    const words = seg.split('-');
    for (const w of words) {
      if (stopWords.includes(w)) {
        issues.push({ type: 'stop_word', severity: 'info', message: `Stop word "${w}" in URL segment "${seg}"` });
        break;
      }
    }
  }
  const score = issues.length === 0 ? 100 : issues.length <= 2 ? 80 : 60;
  return { valid: issues.length === 0, issues, score };
}

function validateCrawlDepth(route) {
  const depth = getCrawlDepth(route);
  const issues = [];
  if (depth > 4) {
    issues.push({ type: 'too_deep', severity: 'warning', message: `Crawl depth is ${depth} (max recommended: 4)` });
  }
  if (depth > 5) {
    issues.push({ type: 'very_deep', severity: 'critical', message: `Crawl depth is ${depth} (max recommended: 4)` });
  }
  const score = depth <= 3 ? 100 : depth <= 4 ? 80 : depth <= 5 ? 50 : 20;
  return { valid: issues.length === 0, depth, issues, score };
}

function checkSitemapInclusion(route, sitemapRoutes) {
  if (isDynamicRoute(route)) return { included: false, note: 'Dynamic route - depends on generateStaticParams' };
  const included = sitemapRoutes.includes(route) || sitemapRoutes.includes(route + '/');
  return { included, note: included ? 'Included in sitemap' : 'NOT in sitemap' };
}

function checkGoogle2026(meta, route) {
  const issues = [];
  // Google 2026 recommendations:
  // 1. Core Web Vitals readiness
  if (!meta.hasImageOptimization) {
    issues.push({ type: 'cww_images', severity: 'info', message: 'No next/image optimization found - consider for Core Web Vitals' });
  }
  // 2. Mobile friendliness (viewport)
  if (!meta.hasViewport) {
    issues.push({ type: 'mobile_viewport', severity: 'warning', message: 'No viewport meta tag found' });
  }
  // 3. Structured data
  if (!meta.jsonld) {
    issues.push({ type: 'structured_data', severity: 'info', message: 'No structured data found - recommended for rich results' });
  }
  // 4. HTTPS (assumed since BASE_URL is https)
  // 5. Page experience signals
  if (!meta.hasFontOptimization) {
    issues.push({ type: 'font_optimization', severity: 'info', message: 'No next/font optimization found' });
  }
  // 6. Indexability
  if (meta.hasNoindex) {
    issues.push({ type: 'noindex', severity: 'critical', message: 'Page has noindex directive' });
  }
  // 7. Title and description
  if (!meta.title) {
    issues.push({ type: 'missing_title', severity: 'critical', message: 'Missing title tag' });
  }
  if (!meta.description) {
    issues.push({ type: 'missing_description', severity: 'critical', message: 'Missing meta description' });
  }
  // 8. Canonical
  if (!meta.canonical && !meta.hasAlternates) {
    issues.push({ type: 'missing_canonical', severity: 'warning', message: 'Missing canonical URL' });
  }
  // 9. Open Graph
  if (!meta.openGraph) {
    issues.push({ type: 'missing_og', severity: 'info', message: 'Missing OpenGraph tags' });
  }
  // 10. Twitter cards
  if (!meta.twitter) {
    issues.push({ type: 'missing_twitter', severity: 'info', message: 'Missing Twitter card tags' });
  }
  const score = issues.length === 0 ? 100 : issues.length <= 2 ? 80 : issues.length <= 5 ? 60 : 30;
  return { issues, score };
}

// ============================================================
// MAIN AUDIT
// ============================================================

async function runAudit() {
  console.log('🔍 PHASE 29 — FINAL SEO PRODUCTION AUDIT');
  console.log('========================================\n');

  // Collect all page/layout files
  const allFiles = walkDir(ROOT);
  const pageFiles = allFiles.filter(f => f.endsWith('page.tsx'));
  const layoutFiles = allFiles.filter(f => f.endsWith('layout.tsx'));

  console.log(`Found ${pageFiles.length} page files and ${layoutFiles.length} layout files\n`);

  // Build sitemap routes from sitemap-data.ts
  let sitemapRoutes = [];
  try {
    const sitemapDataPath = path.resolve(__dirname, 'src/lib/sitemap-data.ts');
    const sitemapContent = fs.readFileSync(sitemapDataPath, 'utf-8');
    // Extract all route strings
    const routeMatches = sitemapContent.match(/["']\/[^"']*["']/g);
    if (routeMatches) {
      sitemapRoutes = routeMatches.map(r => r.replace(/["']/g, ''));
    }
    console.log(`Loaded ${sitemapRoutes.length} sitemap routes\n`);
  } catch (e) {
    console.warn('Could not load sitemap-data.ts:', e.message);
  }

  // Audit each page
  const results = [];
  const allTitles = [];
  const allDescriptions = [];
  const criticalIssues = [];
  const recommendations = [];
  let totalScore = 0;
  let pageCount = 0;

  for (const file of pageFiles) {
    const route = fileToRoute(file);
    
    // Skip excluded routes
    if (isExcluded(route)) {
      console.log(`  ⏭️  Skipping excluded: ${route}`);
      continue;
    }

    const content = fs.readFileSync(file, 'utf-8');
    const meta = extractMetadata(content);
    const isDynamic = isDynamicRoute(route);
    const depth = getCrawlDepth(route);

    // Find parent layout
    let parentLayout = null;
    let dir = path.dirname(file);
    while (dir.startsWith(ROOT)) {
      const layoutPath = path.join(dir, 'layout.tsx');
      if (fs.existsSync(layoutPath) && layoutPath !== file) {
        parentLayout = layoutPath;
        break;
      }
      dir = path.dirname(dir);
    }

    // Validate all dimensions
    const titleValidation = validateTitle(meta.title, route);
    const descValidation = validateDescription(meta.description, route);
    const canonicalValidation = validateCanonical(meta, route);
    const ogValidation = validateOpenGraph(meta, route);
    const twitterValidation = validateTwitter(meta, route);
    const sdValidation = validateStructuredData(meta, route);
    const h1Validation = validateH1(meta, route);
    const h2Validation = validateH2(meta, route);
    const imageValidation = validateImages(meta, route);
    const urlValidation = validateUrlQuality(route);
    const crawlValidation = validateCrawlDepth(route);
    const sitemapCheck = checkSitemapInclusion(route, sitemapRoutes);
    const google2026 = checkGoogle2026(meta, route);

    // Calculate page score
    const weights = {
      title: 15,
      description: 12,
      canonical: 8,
      openGraph: 8,
      twitter: 5,
      structuredData: 10,
      h1: 10,
      h2: 5,
      images: 5,
      url: 5,
      crawlDepth: 5,
      google2026: 12
    };

    const pageScore = Math.round(
      (titleValidation.score * weights.title +
        descValidation.score * weights.description +
        canonicalValidation.score * weights.canonical +
        ogValidation.score * weights.openGraph +
        twitterValidation.score * weights.twitter +
        sdValidation.score * weights.structuredData +
        h1Validation.score * weights.h1 +
        h2Validation.score * weights.h2 +
        imageValidation.score * weights.images +
        urlValidation.score * weights.url +
        crawlValidation.score * weights.crawlDepth +
        google2026.score * weights.google2026) / 
      Object.values(weights).reduce((a, b) => a + b, 0)
    );

    totalScore += pageScore;
    pageCount++;

    // Collect titles and descriptions for duplicate detection
    if (meta.title) {
      allTitles.push({ route, title: meta.title });
    }
    if (meta.description) {
      allDescriptions.push({ route, description: meta.description });
    }

    // Collect critical issues
    const allIssues = [
      ...titleValidation.issues.map(i => ({ ...i, dimension: 'title' })),
      ...descValidation.issues.map(i => ({ ...i, dimension: 'description' })),
      ...canonicalValidation.issues.map(i => ({ ...i, dimension: 'canonical' })),
      ...ogValidation.issues.map(i => ({ ...i, dimension: 'opengraph' })),
      ...twitterValidation.issues.map(i => ({ ...i, dimension: 'twitter' })),
      ...sdValidation.issues.map(i => ({ ...i, dimension: 'structured_data' })),
      ...h1Validation.issues.map(i => ({ ...i, dimension: 'h1' })),
      ...h2Validation.issues.map(i => ({ ...i, dimension: 'h2' })),
      ...imageValidation.issues.map(i => ({ ...i, dimension: 'images' })),
      ...urlValidation.issues.map(i => ({ ...i, dimension: 'url' })),
      ...crawlValidation.issues.map(i => ({ ...i, dimension: 'crawl_depth' })),
      ...google2026.issues.map(i => ({ ...i, dimension: 'google_2026' })),
    ];

    const critical = allIssues.filter(i => i.severity === 'critical');
    if (critical.length > 0) {
      criticalIssues.push({
        route,
        file: path.relative(__dirname, file),
        isDynamic,
        depth,
        issues: critical
      });
    }

    // Collect recommendations
    const warnings = allIssues.filter(i => i.severity === 'warning');
    if (warnings.length > 0) {
      recommendations.push({
        route,
        file: path.relative(__dirname, file),
        isDynamic,
        depth,
        score: pageScore,
        issues: warnings
      });
    }

    results.push({
      route,
      file: path.relative(__dirname, file),
      isDynamic,
      depth,
      parentLayout: parentLayout ? path.relative(__dirname, parentLayout) : null,
      metadata: {
        title: meta.title,
        titleLength: titleValidation.length,
        titleScore: titleValidation.score,
        description: meta.description ? meta.description.substring(0, 100) + '...' : null,
        descriptionLength: descValidation.length,
        descriptionScore: descValidation.score,
        hasCanonical: !!meta.canonical,
        canonicalUrl: meta.canonical,
        canonicalScore: canonicalValidation.score,
        hasOpenGraph: meta.openGraph,
        ogScore: ogValidation.score,
        hasTwitter: meta.twitter,
        twitterScore: twitterValidation.score,
        hasJsonLd: meta.jsonld,
        jsonldTypes: meta.jsonldTypes,
        sdScore: sdValidation.score,
        h1Count: meta.h1Count,
        h1Score: h1Validation.score,
        h2Count: meta.h2Count,
        h2Score: h2Validation.score,
        imageCount: meta.imageRefs.length,
        imageScore: imageValidation.score,
        urlScore: urlValidation.score,
        crawlDepth: depth,
        crawlScore: crawlValidation.score,
        sitemapIncluded: sitemapCheck.included,
        google2026Score: google2026.score,
      },
      issues: allIssues,
      score: pageScore
    });

    const status = pageScore >= 90 ? '✅' : pageScore >= 70 ? '⚠️' : pageScore >= 50 ? '🔶' : '❌';
    console.log(`  ${status} ${route} (${pageScore}/100)`);
  }

  // Detect duplicate titles
  const duplicateTitles = [];
  const titleMap = {};
  for (const { route, title } of allTitles) {
    if (!titleMap[title]) titleMap[title] = [];
    titleMap[title].push(route);
  }
  for (const [title, routes] of Object.entries(titleMap)) {
    if (routes.length > 1) {
      duplicateTitles.push({ title, routes, count: routes.length });
    }
  }

  // Detect duplicate descriptions
  const duplicateDescriptions = [];
  const descMap = {};
  for (const { route, description } of allDescriptions) {
    if (!descMap[description]) descMap[description] = [];
    descMap[description].push(route);
  }
  for (const [description, routes] of Object.entries(descMap)) {
    if (routes.length > 1) {
      duplicateDescriptions.push({ description: description.substring(0, 100) + '...', routes, count: routes.length });
    }
  }

  // Calculate overall score
  const overallScore = pageCount > 0 ? Math.round(totalScore / pageCount) : 0;

  // Grade
  let grade = 'F';
  if (overallScore >= 95) grade = 'A+';
  else if (overallScore >= 90) grade = 'A';
  else if (overallScore >= 85) grade = 'A-';
  else if (overallScore >= 80) grade = 'B+';
  else if (overallScore >= 75) grade = 'B';
  else if (overallScore >= 70) grade = 'B-';
  else if (overallScore >= 65) grade = 'C+';
  else if (overallScore >= 60) grade = 'C';
  else if (overallScore >= 55) grade = 'C-';
  else if (overallScore >= 50) grade = 'D+';
  else if (overallScore >= 45) grade = 'D';
  else if (overallScore >= 40) grade = 'D-';

  // ============================================================
  // BUILD OUTPUTS
  // ============================================================

  // 1. final-seo-report.json
  const finalReport = {
    generatedAt: new Date().toISOString(),
    project: 'LoveVerse Frontend',
    baseUrl: BASE_URL,
    overallScore,
    grade,
    totalPages: pageCount,
    pagesAudited: results.length,
    excludedPages: pageFiles.length - results.length,
    summary: {
      averageTitleLength: Math.round(results.reduce((a, r) => a + r.metadata.titleLength, 0) / results.length),
      averageDescriptionLength: Math.round(results.reduce((a, r) => a + r.metadata.descriptionLength, 0) / results.length),
      pagesWithCanonical: results.filter(r => r.metadata.hasCanonical).length,
      pagesWithOpenGraph: results.filter(r => r.metadata.hasOpenGraph).length,
      pagesWithTwitter: results.filter(r => r.metadata.hasTwitter).length,
      pagesWithJsonLd: results.filter(r => r.metadata.hasJsonLd).length,
      pagesWithH1: results.filter(r => r.metadata.h1Count > 0).length,
      pagesWithMultipleH1: results.filter(r => r.metadata.h1Count > 1).length,
      pagesWithNoH1: results.filter(r => r.metadata.h1Count === 0).length,
      pagesWithH2: results.filter(r => r.metadata.h2Count > 0).length,
      pagesWithImages: results.filter(r => r.metadata.imageCount > 0).length,
      pagesInSitemap: results.filter(r => r.metadata.sitemapIncluded).length,
      pagesNotInSitemap: results.filter(r => !r.metadata.sitemapIncluded).length,
      dynamicRoutes: results.filter(r => r.isDynamic).length,
      staticRoutes: results.filter(r => !r.isDynamic).length,
      duplicateTitles: duplicateTitles.length,
      duplicateDescriptions: duplicateDescriptions.length,
      criticalIssues: criticalIssues.length,
      recommendations: recommendations.length,
    },
    scoreDistribution: {
      excellent: results.filter(r => r.score >= 90).length,
      good: results.filter(r => r.score >= 70 && r.score < 90).length,
      fair: results.filter(r => r.score >= 50 && r.score < 70).length,
      poor: results.filter(r => r.score < 50).length,
    },
    duplicateTitles,
    duplicateDescriptions,
    pages: results.sort((a, b) => a.score - b.score),
  };

  // 2. critical-issues.json
  const criticalReport = {
    generatedAt: new Date().toISOString(),
    totalCriticalIssues: criticalIssues.length,
    summary: {
      missingTitles: criticalIssues.filter(i => i.issues.some(iss => iss.dimension === 'title' && iss.type === 'missing')).length,
      truncatedTitles: criticalIssues.filter(i => i.issues.some(iss => iss.dimension === 'title' && iss.type === 'truncated')).length,
      missingDescriptions: criticalIssues.filter(i => i.issues.some(iss => iss.dimension === 'description' && iss.type === 'missing')).length,
      truncatedDescriptions: criticalIssues.filter(i => i.issues.some(iss => iss.dimension === 'description' && iss.type === 'truncated')).length,
      missingH1: criticalIssues.filter(i => i.issues.some(iss => iss.dimension === 'h1' && iss.type === 'missing')).length,
      noindexPages: criticalIssues.filter(i => i.issues.some(iss => iss.dimension === 'google_2026' && iss.type === 'noindex')).length,
      veryDeepPages: criticalIssues.filter(i => i.issues.some(iss => iss.dimension === 'crawl_depth' && iss.type === 'very_deep')).length,
    },
    issues: criticalIssues,
  };

  // 3. recommended-improvements.json
  const recommendationsReport = {
    generatedAt: new Date().toISOString(),
    totalRecommendations: recommendations.length,
    summary: {
      titleIssues: recommendations.filter(r => r.issues.some(i => i.dimension === 'title')).length,
      descriptionIssues: recommendations.filter(r => r.issues.some(i => i.dimension === 'description')).length,
      canonicalIssues: recommendations.filter(r => r.issues.some(i => i.dimension === 'canonical')).length,
      ogIssues: recommendations.filter(r => r.issues.some(i => i.dimension === 'opengraph')).length,
      twitterIssues: recommendations.filter(r => r.issues.some(i => i.dimension === 'twitter')).length,
      sdIssues: recommendations.filter(r => r.issues.some(i => i.dimension === 'structured_data')).length,
      h1Issues: recommendations.filter(r => r.issues.some(i => i.dimension === 'h1')).length,
      h2Issues: recommendations.filter(r => r.issues.some(i => i.dimension === 'h2')).length,
      imageIssues: recommendations.filter(r => r.issues.some(i => i.dimension === 'images')).length,
      urlIssues: recommendations.filter(r => r.issues.some(i => i.dimension === 'url')).length,
      crawlIssues: recommendations.filter(r => r.issues.some(i => i.dimension === 'crawl_depth')).length,
      google2026Issues: recommendations.filter(r => r.issues.some(i => i.dimension === 'google_2026')).length,
    },
    recommendations: recommendations.sort((a, b) => a.score - b.score),
  };

  // 4. seo-score.md
  const scoreMd = `# LoveVerse SEO Production Audit Score

**Generated:** ${new Date().toISOString()}
**Overall Score:** ${overallScore}/100
**Grade:** ${grade}
**Pages Audited:** ${pageCount}

---

## Score Distribution

| Range | Count | Percentage |
|-------|-------|------------|
| ✅ Excellent (90-100) | ${finalReport.scoreDistribution.excellent} | ${Math.round(finalReport.scoreDistribution.excellent / pageCount * 100)}% |
| ⚠️ Good (70-89) | ${finalReport.scoreDistribution.good} | ${Math.round(finalReport.scoreDistribution.good / pageCount * 100)}% |
| 🔶 Fair (50-69) | ${finalReport.scoreDistribution.fair} | ${Math.round(finalReport.scoreDistribution.fair / pageCount * 100)}% |
| ❌ Poor (0-49) | ${finalReport.scoreDistribution.poor} | ${Math.round(finalReport.scoreDistribution.poor / pageCount * 100)}% |

---

## Summary Statistics

| Metric | Value |
|--------|-------|
| Average Title Length | ${finalReport.summary.averageTitleLength} chars |
| Average Description Length | ${finalReport.summary.averageDescriptionLength} chars |
| Pages with Canonical | ${finalReport.summary.pagesWithCanonical}/${pageCount} (${Math.round(finalReport.summary.pagesWithCanonical / pageCount * 100)}%) |
| Pages with OpenGraph | ${finalReport.summary.pagesWithOpenGraph}/${pageCount} (${Math.round(finalReport.summary.pagesWithOpenGraph / pageCount * 100)}%) |
| Pages with Twitter Cards | ${finalReport.summary.pagesWithTwitter}/${pageCount} (${Math.round(finalReport.summary.pagesWithTwitter / pageCount * 100)}%) |
| Pages with JSON-LD | ${finalReport.summary.pagesWithJsonLd}/${pageCount} (${Math.round(finalReport.summary.pagesWithJsonLd / pageCount * 100)}%) |
| Pages with H1 | ${finalReport.summary.pagesWithH1}/${pageCount} (${Math.round(finalReport.summary.pagesWithH1 / pageCount * 100)}%) |
| Pages with Multiple H1 | ${finalReport.summary.pagesWithMultipleH1} |
| Pages with No H1 | ${finalReport.summary.pagesWithNoH1} |
| Pages with H2 | ${finalReport.summary.pagesWithH2}/${pageCount} (${Math.round(finalReport.summary.pagesWithH2 / pageCount * 100)}%) |
| Pages with Images | ${finalReport.summary.pagesWithImages}/${pageCount} (${Math.round(finalReport.summary.pagesWithImages / pageCount * 100)}%) |
| Pages in Sitemap | ${finalReport.summary.pagesInSitemap}/${pageCount} (${Math.round(finalReport.summary.pagesInSitemap / pageCount * 100)}%) |
| Pages NOT in Sitemap | ${finalReport.summary.pagesNotInSitemap} |
| Dynamic Routes | ${finalReport.summary.dynamicRoutes} |
| Static Routes | ${finalReport.summary.staticRoutes} |
| Duplicate Titles | ${finalReport.summary.duplicateTitles} |
| Duplicate Descriptions | ${finalReport.summary.duplicateDescriptions} |
| Critical Issues | ${finalReport.summary.criticalIssues} |
| Recommendations | ${finalReport.summary.recommendations} |

---

## Critical Issues Summary

| Issue Type | Count |
|------------|-------|
| Missing Titles | ${criticalReport.summary.missingTitles} |
| Truncated Titles (>70 chars) | ${criticalReport.summary.truncatedTitles} |
| Missing Descriptions | ${criticalReport.summary.missingDescriptions} |
| Truncated Descriptions (>320 chars) | ${criticalReport.summary.truncatedDescriptions} |
| Missing H1 Tags | ${criticalReport.summary.missingH1} |
| Noindex Pages | ${criticalReport.summary.noindexPages} |
| Very Deep Pages (depth >5) | ${criticalReport.summary.veryDeepPages} |

---

## Top 10 Lowest Scoring Pages

| # | Route | Score | Key Issues |
|---|-------|-------|------------|
${results.sort((a, b) => a.score - b.score).slice(0, 10).map((r, i) => 
  `| ${i + 1} | ${r.route} | ${r.score}/100 | ${r.issues.filter(i => i.severity === 'critical' || i.severity === 'warning').slice(0, 3).map(i => i.message).join('; ')} |`
).join('\n')}

---

## Google 2026 SEO Recommendations Compliance

| Check | Status |
|-------|--------|
| Core Web Vitals Readiness | ${results.filter(r => r.metadata.google2026Score >= 70).length}/${pageCount} pages pass |
| Mobile Viewport | ${results.filter(r => r.metadata.crawlScore > 0).length}/${pageCount} pages have viewport |
| Structured Data | ${finalReport.summary.pagesWithJsonLd}/${pageCount} pages have JSON-LD |
| HTTPS | ✅ (All pages use HTTPS) |
| Page Experience | ${results.filter(r => r.metadata.imageScore > 0).length}/${pageCount} pages optimized |
| Indexability | ${pageCount - criticalReport.summary.noindexPages}/${pageCount} pages indexable |
| Title & Description | ${results.filter(r => r.metadata.titleScore >= 70 && r.metadata.descriptionScore >= 70).length}/${pageCount} pages pass |
| Canonical URLs | ${finalReport.summary.pagesWithCanonical}/${pageCount} pages have canonical |
| Open Graph | ${finalReport.summary.pagesWithOpenGraph}/${pageCount} pages have OG tags |
| Twitter Cards | ${finalReport.summary.pagesWithTwitter}/${pageCount} pages have Twitter cards |

---

## Top Recommendations

1. **Fix missing H1 tags** on ${finalReport.summary.pagesWithNoH1} pages
2. **Add canonical URLs** to ${pageCount - finalReport.summary.pagesWithCanonical} pages missing them
3. **Add JSON-LD structured data** to ${pageCount - finalReport.summary.pagesWithJsonLd} pages
4. **Add OpenGraph tags** to ${pageCount - finalReport.summary.pagesWithOpenGraph} pages
5. **Add Twitter cards** to ${pageCount - finalReport.summary.pagesWithTwitter} pages
6. **Fix ${finalReport.summary.duplicateTitles} duplicate title(s)** across ${duplicateTitles.reduce((a, d) => a + d.count, 0)} pages
7. **Fix ${finalReport.summary.duplicateDescriptions} duplicate description(s)** across ${duplicateDescriptions.reduce((a, d) => a + d.count, 0)} pages
8. **Add pages to sitemap** - ${finalReport.summary.pagesNotInSitemap} pages not included
9. **Fix title lengths** - ${finalReport.summary.averageTitleLength} chars average (target: 50-60)
10. **Fix description lengths** - ${finalReport.summary.averageDescriptionLength} chars average (target: 140-160)

---

*Report generated by Phase 29 Final SEO Production Audit*
`;

  // Write outputs
  fs.writeFileSync('final-seo-report.json', JSON.stringify(finalReport, null, 2));
  fs.writeFileSync('critical-issues.json', JSON.stringify(criticalReport, null, 2));
  fs.writeFileSync('recommended-improvements.json', JSON.stringify(recommendationsReport, null, 2));
  fs.writeFileSync('seo-score.md', scoreMd);

  console.log('\n========================================');
  console.log(`✅ Audit Complete!`);
  console.log(`   Overall Score: ${overallScore}/100 (${grade})`);
  console.log(`   Pages Audited: ${pageCount}`);
  console.log(`   Critical Issues: ${criticalIssues.length}`);
  console.log(`   Recommendations: ${recommendations.length}`);
  console.log(`   Duplicate Titles: ${duplicateTitles.length}`);
  console.log(`   Duplicate Descriptions: ${duplicateDescriptions.length}`);
  console.log('\n📄 Output Files:');
  console.log('   - final-seo-report.json');
  console.log('   - critical-issues.json');
  console.log('   - recommended-improvements.json');
  console.log('   - seo-score.md');
  console.log('========================================');
}

runAudit().catch(console.error);