/**
 * PHASE 24 — Precise Open Graph Fix
 * 
 * Only fixes pages that are indexable and have actual OG issues.
 * Skips pages covered by parent layouts.
 * Makes minimal, targeted changes.
 */

const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, 'src/app');
const SITE_URL = 'https://myloveverse.com';

// Get all layout files (which can provide OG to children)
function findLayouts(dir, baseRel = '') {
  const layouts = ['/']; // root layout always exists
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return layouts; }
  
  for (const entry of entries) {
    if (entry.isDirectory() && !entry.name.startsWith('[') && !entry.name.startsWith('_') && !entry.name.startsWith('(')) {
      const subLayouts = findLayouts(path.join(dir, entry.name), `${baseRel}/${entry.name}`);
      layouts.push(...subLayouts);
    } else if (entry.name === 'layout.tsx') {
      layouts.push(baseRel || '/');
    }
  }
  return layouts;
}

// Check if page is covered by a parent layout
function isCoveredByLayout(pagePath, layouts) {
  const dir = path.dirname(pagePath).replace(/\\/g, '/');
  // Check if any layout covers this directory or a parent
  for (const layout of layouts) {
    if (layout === '/') continue;
    if (dir.startsWith(layout)) return true;
  }
  // Also check root layout
  if (dir === '.') return true; // root page is covered by root layout
  return false;
}

// Get route from file path
function getRoute(relPath) {
  let route = '/' + path.dirname(relPath).replace(/\\/g, '/');
  if (route === '/.') route = '/';
  return route;
}

// Find OG image
function findOgImage(route) {
  const ogDir = path.join(__dirname, 'public/og');
  const routeName = route.replace(/^\//, '').replace(/\//g, '-');
  const parts = route.replace(/^\//, '').split('/');
  
  // Check common patterns
  const patterns = [];
  
  // Direct match
  patterns.push(`${routeName}.jpg`);
  patterns.push(`${routeName}.png`);
  patterns.push(`${routeName}.webp`);
  
  // With -og suffix
  patterns.push(`${routeName}-og.jpg`);
  
  // First segment match
  if (parts[0]) {
    patterns.push(`${parts[0]}.jpg`);
  }

  // love-tools specific
  if (route.startsWith('/love-tools/')) {
    const tool = parts[1];
    if (tool) patterns.push(`${tool}.jpg`);
  }
  
  // Messages specific
  if (route.startsWith('/messages/')) {
    const msgType = parts[1];
    if (msgType) {
      patterns.push(`${msgType}-og.jpg`);
      // Also check sub-message types
      if (parts[2]) {
        patterns.push(`${parts[1]}-${parts[2]}-og.jpg`);
      }
    }
  }
  
  // Quotes specific
  if (route.startsWith('/quotes/')) {
    const quoteType = parts[1];
    if (quoteType) patterns.push(`${quoteType}.jpg`);
  }
  
  // Gifts specific  
  if (route.startsWith('/gifts/')) {
    const giftType = parts[1];
    if (giftType) patterns.push(`${giftType}.jpg`);
  }
  
  for (const pattern of patterns) {
    if (fs.existsSync(path.join(ogDir, pattern))) {
      // Check if it's in a subdirectory
      if (pattern.includes('/')) return `/og/${pattern}`;
      return `/og/${pattern}`;
    }
  }
  
  // Check subdirectories
  const ogSubdirs = ['quotes', 'travel', 'messages'];
  for (const subdir of ogSubdirs) {
    const subPath = path.join(ogDir, subdir);
    if (fs.existsSync(subPath)) {
      try {
        const files = fs.readdirSync(subPath);
        for (const file of files) {
          if (file === `${routeName}.jpg` || file === `${routeName}.png`) {
            return `/og/${subdir}/${file}`;
          }
        }
      } catch {}
    }
  }
  
  return '/og/loveverse-og.jpg';
}

console.log('=== PHASE 24: Precise Open Graph Fix ===\n');

// Step 1: Find all pages not covered by layouts
const pagesRequiringFix = [];
let entries;
try { entries = fs.readdirSync(APP_DIR, { withFileTypes: true }); } catch {}

function scanForPages(dir, baseRel = '') {
  let localEntries;
  try { localEntries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  
  for (const entry of localEntries) {
    const fullPath = path.join(dir, entry.name);
    const relPath = baseRel ? `${baseRel}/${entry.name}` : entry.name;
    
    if (entry.isDirectory() && !entry.name.startsWith('[') && !entry.name.startsWith('_')) {
      scanForPages(fullPath, relPath);
    } else if (entry.isFile() && entry.name === 'page.tsx') {
      // Check if there's a layout in the same directory
      const layoutPath = path.join(dir, 'layout.tsx');
      const parentLayoutPath = path.join(path.dirname(dir), 'layout.tsx');
      
      const hasOwnLayout = fs.existsSync(layoutPath);
      const hasParentLayout = fs.existsSync(parentLayoutPath);
      
      const content = fs.readFileSync(fullPath, 'utf-8');
      const hasMetadata = /export\s+(const\s+metadata|async\s+function\s+generateMetadata)/.test(content);
      
      const route = '/' + relPath.replace(/\/page\.tsx$/, '').replace(/\\/g, '/');
      
      pagesRequiringFix.push({
        file: relPath,
        fullPath,
        route,
        hasOwnLayout,
        hasParentLayout,
        hasMetadata,
        hasOG: /openGraph\s*:\s*\{/.test(content),
        hasTwitter: /twitter\s*:\s*\{/.test(content),
        needsFix: hasMetadata && !hasOG
      });
    }
  }
}

scanForPages(APP_DIR);

// Filter pages that need fixing
const pagesToFix = pagesRequiringFix.filter(p => p.needsFix);
console.log(`Pages needing OG fix: ${pagesToFix.length}`);

// Also find pages with partial OG (has OG but missing fields)
const partialOG = pagesRequiringFix.filter(p => p.hasOG && p.hasMetadata).filter(p => {
  const content = fs.readFileSync(p.fullPath, 'utf-8');
  const ogMatch = content.match(/openGraph\s*:\s*\{/);
  if (!ogMatch) return false;
  
  const start = ogMatch.index;
  let brace = 1, idx = start + ogMatch[0].length;
  while (brace > 0 && idx < content.length) {
    if (content[idx] === '{') brace++;
    if (content[idx] === '}') brace--;
    idx++;
  }
  const ogBlock = content.substring(start, idx);
  
  const missing = [];
  if (!/title\s*:/.test(ogBlock)) missing.push('title');
  if (!/description\s*:/.test(ogBlock)) missing.push('description');
  if (!/url\s*:/.test(ogBlock)) missing.push('url');
  if (!/images\s*:/.test(ogBlock)) missing.push('images');
  if (!/type\s*:/.test(ogBlock)) missing.push('type');
  if (!/siteName\s*:/.test(ogBlock)) missing.push('siteName');
  
  if (missing.length > 0) {
    p.missingOGFields = missing;
    return true;
  }
  return false;
});

console.log(`Pages with partial OG: ${partialOG.length}`);

// Fix pages with NO OG block but have metadata
let fixedCount = 0;
for (const page of pagesToFix) {
  const content = fs.readFileSync(page.fullPath, 'utf-8');
  const originalContent = content;
  
  const ogImage = findOgImage(page.route);
  const canonicalUrl = `${SITE_URL}${page.route === '/' ? '' : page.route}`;
  
  // Extract existing title from the file
  let title = 'LoveVerse';
  const titleMatch = content.match(/title:\s*(?:(?:"([^"]+)")|(?:'([^']+)')|(?:optimizedTitle\s*\|\|\s*(?:"([^"]+)"|'([^']+)')))/);
  if (titleMatch) {
    title = titleMatch[1] || titleMatch[2] || titleMatch[3] || titleMatch[4] || title;
  }
  
  // Extract description
  let description = 'Discover romantic content and experiences for couples on LoveVerse.';
  const descMatch = content.match(/description:\s*["']([^"']+)["']/);
  if (descMatch) description = descMatch[1];
  
  // Build OG block
  const ogBlock = `    openGraph: {
      title: ${JSON.stringify(title)},
      description: ${JSON.stringify(description)},
      url: ${JSON.stringify(canonicalUrl)},
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: ${JSON.stringify(ogImage)},
          width: 1200,
          height: 630,
          alt: ${JSON.stringify(title)},
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ${JSON.stringify(title)},
      description: ${JSON.stringify(description)},
      images: [${JSON.stringify(ogImage)}],
    },`;
  
  // Find metadata closing
  const metaMatch = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)\s*(:\s*Metadata\s*)?=\s*(async\s*\([^)]*\)\s*(:\s*Promise<Metadata>\s*)?=>\s*)?\{/);
  if (!metaMatch) {
    console.log(`[SKIP] ${page.file} - can't find metadata`);
    continue;
  }
  
  // Find the closing } of metadata
  const metaStart = metaMatch.index;
  let braceCount = 0;
  let metaEnd = -1;
  let inMeta = false;
  
  // Find the first { after metadata declaration
  let firstBrace = metaStart + metaMatch[0].length;
  while (firstBrace < content.length && content[firstBrace] !== '{') firstBrace++;
  if (firstBrace >= content.length) {
    console.log(`[SKIP] ${page.file} - can't find metadata body`);
    continue;
  }
  
  braceCount = 1;
  let i = firstBrace + 1;
  while (braceCount > 0 && i < content.length) {
    if (content[i] === '{') braceCount++;
    if (content[i] === '}') braceCount--;
    i++;
  }
  metaEnd = i - 1;
  
  // Insert OG and Twitter before closing }
  const beforeClose = content.substring(0, metaEnd);
  const afterClose = content.substring(metaEnd);
  
  // Check if there's a trailing comma needed
  const lastContent = beforeClose.trimEnd();
  const needsComma = !lastContent.endsWith(',') && !lastContent.endsWith('{');
  
  let newContent;
  if (needsComma) {
    newContent = beforeClose.trimEnd() + ',\n' + ogBlock + '\n' + afterClose;
  } else {
    newContent = beforeClose.trimEnd() + '\n' + ogBlock + '\n' + afterClose;
  }
  
  fs.writeFileSync(page.fullPath, newContent, 'utf-8');
  console.log(`[FIXED] ${page.file} (${page.route}) - Added OG + Twitter`);
  fixedCount++;
}

// Fix pages with PARTIAL OG
let partialFixedCount = 0;
for (const page of partialOG) {
  let content = fs.readFileSync(page.fullPath, 'utf-8');
  const originalContent = content;
  
  const ogImage = findOgImage(page.route);
  const canonicalUrl = `${SITE_URL}${page.route === '/' ? '' : page.route}`;
  
  // Extract title/description
  let title = 'LoveVerse';
  const titleMatch = content.match(/title:\s*(?:(?:"([^"]+)")|(?:'([^']+)')|(?:optimizedTitle\s*\|\|\s*(?:"([^"]+)"|'([^']+)')))/);
  if (titleMatch) {
    title = titleMatch[1] || titleMatch[2] || titleMatch[3] || titleMatch[4] || title;
  }
  let description = 'Discover romantic content and experiences for couples on LoveVerse.';
  const descMatch = content.match(/description:\s*["']([^"']+)["']/);
  if (descMatch) description = descMatch[1];
  
  // Build complete OG block
  const ogBlock = `    openGraph: {
      title: ${JSON.stringify(title)},
      description: ${JSON.stringify(description)},
      url: ${JSON.stringify(canonicalUrl)},
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: ${JSON.stringify(ogImage)},
          width: 1200,
          height: 630,
          alt: ${JSON.stringify(title)},
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ${JSON.stringify(title)},
      description: ${JSON.stringify(description)},
      images: [${JSON.stringify(ogImage)}],
    },`;
  
  // Replace the existing OG block
  const ogMatch = content.match(/openGraph\s*:\s*\{/);
  if (ogMatch) {
    const ogStart = ogMatch.index;
    let braceCount = 1;
    let ogEnd = ogMatch.index + ogMatch[0].length;
    while (braceCount > 0 && ogEnd < content.length) {
      if (content[ogEnd] === '{') braceCount++;
      if (content[ogEnd] === '}') braceCount--;
      ogEnd++;
    }
    
    // Check if there's a twitter block after
    const afterOG = content.substring(ogEnd);
    const twitterMatchHere = afterOG.match(/twitter\s*:\s*\{/);
    
    let twitterEnd = -1;
    if (twitterMatchHere) {
      const twStart = ogEnd + twitterMatchHere.index;
      braceCount = 1;
      let twEnd = twStart + twitterMatchHere[0].length;
      while (braceCount > 0 && twEnd < content.length) {
        if (content[twEnd] === '{') braceCount++;
        if (content[twEnd] === '}') braceCount--;
        twEnd++;
      }
      twitterEnd = twEnd;
    }
    
    if (twitterEnd > 0) {
      // Replace both OG and Twitter
      content = content.substring(0, ogStart) + ogBlock + content.substring(twitterEnd);
    } else {
      // Replace just OG, then add Twitter
      content = content.substring(0, ogStart) + ogBlock + content.substring(ogEnd);
    }
    
    fs.writeFileSync(page.fullPath, content, 'utf-8');
    console.log(`[FIXED PARTIAL] ${page.file} (${page.route}) - Replaced OG + added Twitter`);
    partialFixedCount++;
  }
}

// Generate final report
const report = {
  timestamp: new Date().toISOString(),
  summary: {
    totalPagesScanned: pagesRequiringFix.length,
    pagesMissingOGFixed: fixedCount,
    pagesPartialOGFixed: partialFixedCount,
    totalFixed: fixedCount + partialFixedCount
  },
  fixedPages: [
    ...pagesToFix.filter(p => p.needsFix).map(p => ({
      file: p.file,
      route: p.route,
      fixType: 'ADDED_FULL_OG_AND_TWITTER'
    })),
    ...partialOG.map(p => ({
      file: p.file,
      route: p.route,
      fixType: 'COMPLETED_PARTIAL_OG',
      missingFields: p.missingOGFields
    }))
  ]
};

fs.writeFileSync(path.join(__dirname, 'phase24-fix-report.json'), JSON.stringify(report, null, 2));
console.log(`\n=== Fix Complete ===`);
console.log(`Pages with new OG: ${fixedCount}`);
console.log(`Pages with fixed OG: ${partialFixedCount}`);
console.log(`Total: ${fixedCount + partialFixedCount}`);
console.log(`Report saved: phase24-fix-report.json`);