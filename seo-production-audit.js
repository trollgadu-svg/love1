const fs = require('fs');
const path = require('path');

const SERVER_DIR = '.next/server/app';
const BASE_URL = 'https://myloveverse.com';

// Representative pages for audit
const PAGES = [
  { path: 'index', label: 'Homepage', url: '' },
  { path: 'quotes', label: 'Quotes Collection', url: '/quotes' },
  { path: 'messages', label: 'Messages Collection', url: '/messages' },
  { path: 'proposal-ideas', label: 'Proposal Ideas', url: '/proposal-ideas' },
  { path: 'travel', label: 'Travel', url: '/travel' },
  { path: 'gifts', label: 'Gifts', url: '/gifts' },
  { path: 'date-ideas', label: 'Date Ideas', url: '/date-ideas' },
  { path: 'love-tools', label: 'Love Tools', url: '/love-tools' },
  { path: 'love-games', label: 'Love Games', url: '/love-games' },
  { path: 'relationship-advice', label: 'Relationship Advice', url: '/relationship-advice' },
  { path: 'faq', label: 'FAQ', url: '/faq' },
  { path: 'about', label: 'About', url: '/about' },
  { path: 'attachment-style-test', label: 'Attachment Style Test', url: '/attachment-style-test' },
  { path: 'would-you-rather-couples', label: 'Would You Rather', url: '/would-you-rather-couples' },
  { path: 'love-letter-generator', label: 'Love Letter Generator', url: '/love-letter-generator' },
  { path: 'relationship-advisor', label: 'Relationship Advisor', url: '/relationship-advisor' },
];

// Also add some SSG slug pages
const HOME_DIR = path.join(SERVER_DIR, 'index.html');
const TRAVEL_DIR = path.join(SERVER_DIR, 'travel/romantic-destinations');
const PROPOSAL_DIR = path.join(SERVER_DIR, 'proposal-ideas');
const LOVE_STORIES_DIR = path.join(SERVER_DIR, 'love-stories');
const REL_ADVICE_DIR = path.join(SERVER_DIR, 'relationship-advice');
const COMPARE_DIR = path.join(SERVER_DIR, 'compare');

// Try to find slug pages
function findHtmlFiles(dir) {
  const results = [];
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const subHtml = path.join(dir, entry.name, 'index.html');
        if (fs.existsSync(subHtml)) {
          results.push(subHtml);
        }
      }
    }
  } catch (e) {}
  return results;
}

const slugPages = [
  findHtmlFiles(SERVER_DIR + '/travel/romantic-destinations'),
  findHtmlFiles(SERVER_DIR + '/proposal-ideas'),
  findHtmlFiles(SERVER_DIR + '/love-stories'),
  findHtmlFiles(SERVER_DIR + '/relationship-advice'),
  findHtmlFiles(SERVER_DIR + '/date-ideas'),
  findHtmlFiles(SERVER_DIR + '/travel/honeymoon-destinations'),
  findHtmlFiles(SERVER_DIR + '/travel/proposal-destinations'),
].flat().slice(0, 5).map(p => ({ path: p.replace(SERVER_DIR + '/', '').replace('/index.html', ''), label: 'Slug: ' + path.basename(path.dirname(p)), url: '/' + p.replace(SERVER_DIR + '/', '').replace('/index.html', '') }));

const ALL_PAGES = [...PAGES, ...slugPages];

const report = {
  pagesAudited: [],
  schemasFound: {},
  duplicateSchemas: [],
  metadataIssues: [],
  canonicalIssues: [],
  openGraphIssues: [],
  accessibilityIssues: [],
  brokenLinks: [],
  imageIssues: [],
  performanceIssues: [],
  richResultsCompliance: [],
  recommendations: [],
  filesModified: [],
};

function extractMeta(html, name) {
  const regex = new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]*content=["']([^"']*)["']`, 'i');
  const match = html.match(regex);
  return match ? match[1] : null;
}

function extractJsonLd(html) {
  const regex = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  const matches = [];
  let m;
  while ((m = regex.exec(html)) !== null) {
    try {
      matches.push(JSON.parse(m.trim()));
    } catch (e) {
      matches.push({ _parseError: m[1].substring(0, 200) });
    }
  }
  return matches;
}

function getCanonical(html) {
  const m = html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
  return m ? m[1] : null;
}

function getTitle(html) {
  const m = html.match(/<title>([^<]*)<\/title>/i);
  return m ? m[1] : null;
}

function getH1s(html) {
  const regex = /<h1[^>]*>([\s\S]*?)<\/h1>/gi;
  const matches = [];
  let m;
  while ((m = regex.exec(html)) !== null) {
    matches.push(m[1].replace(/<[^>]*>/g, '').trim());
  }
  return matches;
}

function getHnHierarchy(html) {
  const regex = /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi;
  const matches = [];
  let m;
  while ((m = regex.exec(html)) !== null) {
    matches.push({ level: parseInt(m[1]), text: m[2].replace(/<[^>]*>/g, '').trim() });
  }
  return matches;
}

function getImages(html) {
  const regex = /<img[^>]+src=["']([^"']*)["'][^>]*>/gi;
  const matches = [];
  let m;
  while ((m = regex.exec(html)) !== null) {
    const img = m[0];
    const src = m[1];
    const alt = img.match(/alt=["']([^"']*)["']/i);
    const width = img.match(/width=["'](\d+)["']/i);
    const height = img.match(/height=["'](\d+)["']/i);
    const loading = img.match(/loading=["']([^"']*)["']/i);
    const fetchPriority = img.match(/fetchPriority=["']([^"']*)["']/i);
    matches.push({
      src: src,
      alt: alt ? alt[1] : null,
      width: width ? width[1] : null,
      height: height ? height[1] : null,
      loading: loading ? loading[1] : null,
      fetchPriority: fetchPriority ? fetchPriority[1] : null,
    });
  }
  return matches;
}

function checkLink(html) {
  const links = [];
  const linkRegex = /<a[^>]+href=["']([^"']*)["'][^>]*>[\s\S]*?<\/a>/gi;
  let m;
  while ((m = linkRegex.exec(html)) !== null) {
    const href = m[1];
    const text = m[0].replace(/<[^>]*>/g, '').trim().substring(0, 100);
    if (href && !href.startsWith('#') && !href.startsWith('javascript:') && !href.startsWith('tel:') && !href.startsWith('mailto:')) {
      links.push({ href, text });
    }
  }
  return links;
}

console.log('=== PRODUCTION SEO AUDIT ===\n');

// Read each page
for (const page of ALL_PAGES) {
  let htmlPath;
  if (page.path.endsWith('.html')) {
    htmlPath = page.path;
  } else {
    htmlPath = path.join(SERVER_DIR, page.path + '.html');
    if (!fs.existsSync(htmlPath)) {
      htmlPath = path.join(SERVER_DIR, page.path, 'index.html');
      if (!fs.existsSync(htmlPath)) {
        console.log(`  SKIP: ${page.label} (${page.path}) - file not found`);
        continue;
      }
    }
  }

  const html = fs.readFileSync(htmlPath, 'utf8');
  const url = page.url.startsWith('/') ? BASE_URL + page.url : BASE_URL + '/' + page.url;

  const pageResult = {
    label: page.label,
    url: url,
    file: htmlPath,
    sizeKB: Math.round(html.length / 1024),
    title: getTitle(html),
    metaDescription: extractMeta(html, 'description'),
    canonical: getCanonical(html),
    robots: extractMeta(html, 'robots'),
    ogTitle: extractMeta(html, 'og:title'),
    ogDescription: extractMeta(html, 'og:description'),
    ogUrl: extractMeta(html, 'og:url'),
    ogImage: extractMeta(html, 'og:image'),
    ogImageWidth: extractMeta(html, 'og:image:width'),
    ogImageHeight: extractMeta(html, 'og:image:height'),
    twitterCard: extractMeta(html, 'twitter:card'),
    twitterTitle: extractMeta(html, 'twitter:title'),
    twitterImage: extractMeta(html, 'twitter:image'),
    jsonLdBlocks: extractJsonLd(html),
    h1s: getH1s(html),
    hnHierarchy: getHnHierarchy(html),
    images: getImages(html),
    links: checkLink(html),
    schemaTypes: [],
    issues: [],
  };

  // Extract schema types
  for (const block of pageResult.jsonLdBlocks) {
    if (block['@graph']) {
      for (const item of block['@graph']) {
        if (item['@type']) {
          pageResult.schemaTypes.push(item['@type']);
        }
      }
    } else if (block['@type']) {
      pageResult.schemaTypes.push(block['@type']);
    }
  }

  report.pagesAudited.push(pageResult);

  // === VALIDATION ===
  
  // 1. Canonical check
  const expectedCanonical = url.endsWith('/') ? url.slice(0, -1) : url;
  if (pageResult.canonical !== expectedCanonical && pageResult.canonical !== url) {
    if (pageResult.canonical) {
      report.canonicalIssues.push({ page: page.label, canonical: pageResult.canonical, expected: expectedCanonical });
    }
  }

  // 2. Canonical = og:url match
  if (pageResult.ogUrl && pageResult.canonical && pageResult.ogUrl !== pageResult.canonical) {
    report.openGraphIssues.push({ page: page.label, issue: 'og:url mismatch', ogUrl: pageResult.ogUrl, canonical: pageResult.canonical });
  }

  // 3. og:image check
  if (pageResult.ogImage && !pageResult.ogImage.startsWith('http')) {
    report.openGraphIssues.push({ page: page.label, issue: 'og:image not absolute', ogImage: pageResult.ogImage });
  }

  // 4. Title check
  if (!pageResult.title || pageResult.title.length < 10) {
    report.metadataIssues.push({ page: page.label, issue: 'Missing or too short title', title: pageResult.title });
  }
  if (pageResult.title && pageResult.title.length > 70) {
    report.metadataIssues.push({ page: page.label, issue: 'Title too long (>70 chars)', length: pageResult.title.length, title: pageResult.title });
  }

  // 5. Meta description
  if (!pageResult.metaDescription) {
    report.metadataIssues.push({ page: page.label, issue: 'Missing meta description' });
  }
  if (pageResult.metaDescription && pageResult.metaDescription.length > 160) {
    report.metadataIssues.push({ page: page.label, issue: 'Meta description too long', length: pageResult.metaDescription.length });
  }

  // 6. H1 check
  if (pageResult.h1s.length === 0) {
    report.accessibilityIssues.push({ page: page.label, issue: 'No H1 found' });
  } else if (pageResult.h1s.length > 1) {
    report.accessibilityIssues.push({ page: page.label, issue: 'Multiple H1s', count: pageResult.h1s.length, h1s: pageResult.h1s });
  }

  // 7. Check for duplicate JSON-LD types
  const typeCount = {};
  for (const type of pageResult.schemaTypes) {
    typeCount[type] = (typeCount[type] || 0) + 1;
  }
  for (const [type, count] of Object.entries(typeCount)) {
    if (count > 1) {
      report.duplicateSchemas.push({ page: page.label, type, count });
    }
  }

  // 8. Check for multiple JSON-LD blocks (should use @graph)
  if (pageResult.jsonLdBlocks.length > 1) {
    report.performanceIssues.push({ page: page.label, issue: `Multiple JSON-LD blocks (${pageResult.jsonLdBlocks.length}) - should use @graph`, count: pageResult.jsonLdBlocks.length });
  }

  // 9. Check images
  for (const img of pageResult.images) {
    if (!img.alt) {
      report.imageIssues.push({ page: page.label, issue: 'Missing alt text', src: img.src.substring(0, 100) });
    }
    if (img.loading && img.fetchPriority === 'high' && img.loading === 'lazy') {
      report.imageIssues.push({ page: page.label, issue: 'fetchPriority=high with loading=lazy conflict', src: img.src.substring(0, 100) });
    }
  }

  // 10. Twitter image check
  if (pageResult.twitterImage && pageResult.ogImage && pageResult.twitterImage !== pageResult.ogImage) {
    report.openGraphIssues.push({ page: page.label, issue: 'twitter:image differs from og:image', twitterImage: pageResult.twitterImage, ogImage: pageResult.ogImage });
  }

  // 11. Page size
  if (pageResult.sizeKB > 500) {
    report.performanceIssues.push({ page: page.label, issue: `Large HTML size (${pageResult.sizeKB}KB)` });
  }

  // Count total schemas
  for (const type of pageResult.schemaTypes) {
    report.schemasFound[type] = (report.schemasFound[type] || 0) + 1;
  }

  console.log(`✓ ${page.label}: ${pageResult.title ? pageResult.title.substring(0, 60) : 'NO TITLE'} | Schemas: ${pageResult.schemaTypes.join(', ') || 'none'} | H1s: ${pageResult.h1s.length} | Size: ${pageResult.sizeKB}KB`);
}

console.log('\n=== AUDIT RESULTS ===\n');
console.log(`Pages audited: ${report.pagesAudited.length}`);
console.log(`Schemas found: ${JSON.stringify(report.schemasFound, null, 2)}`);
console.log(`\nDuplicate schemas: ${report.duplicateSchemas.length > 0 ? report.duplicateSchemas.map(d => `${d.page}: ${d.type} (${d.count}x)`) : 'None'}`);
console.log(`\nMetadata issues:`);
report.metadataIssues.forEach(i => console.log(`  - ${i.page}: ${i.issue}`));
console.log(`\nCanonical issues:`);
report.canonicalIssues.forEach(i => console.log(`  - ${i.page}: got ${i.canonical}, expected ${i.expected}`));
console.log(`\nOpenGraph issues:`);
report.openGraphIssues.forEach(i => console.log(`  - ${i.page}: ${i.issue}`));
console.log(`\nAccessibility issues:`);
report.accessibilityIssues.forEach(i => console.log(`  - ${i.page}: ${i.issue}`));
console.log(`\nImage issues:`);
report.imageIssues.forEach(i => console.log(`  - ${i.page}: ${i.issue}`));
console.log(`\nPerformance issues:`);
report.performanceIssues.forEach(i => console.log(`  - ${i.page}: ${i.issue}`));

// Detailed JSON-LD analysis
console.log('\n=== JSON-LD DETAILED ANALYSIS ===\n');
for (const page of report.pagesAudited) {
  if (page.jsonLdBlocks.length === 0) continue;
  console.log(`\n--- ${page.label} ---`);
  console.log(`  Blocks: ${page.jsonLdBlocks.length}`);
  for (let i = 0; i < page.jsonLdBlocks.length; i++) {
    const block = page.jsonLdBlocks[i];
    if (block['@graph']) {
      console.log(`  Block ${i + 1}: @graph with ${block['@graph'].length} items`);
      for (const item of block['@graph']) {
        console.log(`    - ${item['@type']}${item['@id'] ? ' (' + item['@id'] + ')' : ''}`);
      }
    } else if (block['@type']) {
      console.log(`  Block ${i + 1}: ${block['@type']}${block['@id'] ? ' (' + block['@id'] + ')' : ''}`);
    } else {
      console.log(`  Block ${i + 1}: UNKNOWN`);
    }
  }
}

// Save report
fs.writeFileSync('seo-production-audit-report.json', JSON.stringify(report, null, 2));
console.log('\n\nReport saved to seo-production-audit-report.json');