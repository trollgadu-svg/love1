const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://myloveverse.com';
const SERVER_DIR = '.next/server/app';

const KEY_PAGES = [
  'index', 'quotes', 'messages', 'proposal-ideas', 'travel', 'gifts',
  'date-ideas', 'love-tools', 'love-games', 'relationship-advice', 'faq',
  'about', 'attachment-style-test', 'would-you-rather-couples',
  'love-letter-generator', 'relationship-advisor'
];

// Check homepage title tags  
const html = fs.readFileSync(path.join(SERVER_DIR, 'index.html'), 'utf8');

console.log('=== HOMEPAGE HEAD ANALYSIS ===\n');

// Title
const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
console.log('Title:', titleMatch ? titleMatch[1] : 'MISSING');

// Meta description
const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)["']/i);
console.log('Meta Description:', descMatch ? descMatch[1].substring(0, 200) : 'MISSING');

// Canonical
const canonMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
console.log('Canonical:', canonMatch ? canonMatch[1] : 'MISSING');

// Robots
const robotsMatch = html.match(/<meta[^>]+name=["']robots["'][^>]*content=["']([^"']*)["']/i);
console.log('Robots:', robotsMatch ? robotsMatch[1] : 'MISSING');

// Hreflang
const hreflangs = html.match(/<link[^>]+rel=["']alternate["'][^>]+hreflang=["']([^"']*)["'][^>]*href=["']([^"']*)["']/gi);
const hreflangCount = hreflangs ? hreflangs.length : 0;
console.log('Hreflang tags:', hreflangCount);

// JSON-LD with proper parsing
console.log('\n=== JSON-LD ANALYSIS ===\n');
const ldBlockRegex = /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
let blockCount = 0;
let ldMatch;

while ((ldMatch = ldBlockRegex.exec(html)) !== null) {
  blockCount++;
  const raw = ldMatch[1].trim();
  
  // Unescape HTML entities  
  const decoded = raw
    .replace(/"/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>');
  
  try {
    const parsed = JSON.parse(decoded);
    if (parsed['@graph']) {
      console.log(`Block ${blockCount}: @graph with ${parsed['@graph'].length} items`);
      parsed['@graph'].forEach((item, idx) => {
        const name = item.name || item.headline || '';
        console.log(`  [${idx + 1}] ${item['@type']}${name ? ': ' + name.substring(0, 60) : ''}${item['@id'] ? ' (@id=' + item['@id'].substring(0, 50) + ')' : ''}`);
      });
    } else if (parsed['@type']) {
      const name = parsed.name || parsed.headline || '';
      console.log(`Block ${blockCount}: ${parsed['@type']}${name ? ' - ' + name.substring(0, 80) : ''}${parsed['@id'] ? ' (@id=' + parsed['@id'].substring(0, 60) + ')' : ''}`);
    } else {
      console.log(`Block ${blockCount}: UNKNOWN STRUCTURE`, Object.keys(parsed).slice(0, 3));
    }
    
    // Check for duplicate @id values in @graph
    if (parsed['@graph']) {
      const ids = {};
      parsed['@graph'].forEach(item => {
        if (item['@id']) {
          if (ids[item['@id']]) console.log(`  *** DUPLICATE @id: ${item['@id']}`);
          ids[item['@id']] = true;
        }
      });
    }
  } catch (e) {
    console.log(`Block ${blockCount}: PARSE ERROR - ${e.message.substring(0, 80)}`);
    console.log(`  First 100 chars: ${decoded.substring(0, 100)}`);
  }
}

console.log(`\nTotal JSON-LD blocks: ${blockCount}`);

// Now check multiple pages for metadata consistency
console.log('\n=== CROSS-PAGE METADATA CHECK ===\n');

for (const page of KEY_PAGES) {
  let filePath = path.join(SERVER_DIR, page + '.html');
  if (!fs.existsSync(filePath)) {
    filePath = path.join(SERVER_DIR, page, 'index.html');
    if (!fs.existsSync(filePath)) continue;
  }
  
  const content = fs.readFileSync(filePath, 'utf8');
  const url = page === 'index' ? BASE_URL : `${BASE_URL}/${page}`;
  
  const title = content.match(/<title>([^<]*)<\/title>/i);
  const canon = content.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
  const ogUrl = content.match(/<meta[^>]+(?:name|property)=["']og:url["'][^>]*content=["']([^"']*)["']/i);
  const ogImage = content.match(/<meta[^>]+(?:name|property)=["']og:image["'][^>]*content=["']([^"']*)["']/i);
  const twitterImage = content.match(/<meta[^>]+name=["']twitter:image["'][^>]*content=["']([^"']*)["']/i);
  const metaDesc = content.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)["']/i);
  const lang = content.match(/<html[^>]+lang=["']([^"']*)["']/i);
  const viewport = content.match(/<meta[^>]+name=["']viewport["'][^>]*content=["']([^"']*)["']/i);
  const themeColor = content.match(/<meta[^>]+name=["']theme-color["'][^>]*content=["']([^"']*)["']/i);
  const h1s = [];
  const h1Regex = /<h1[^>]*>([\s\S]*?)<\/h1>/gi;
  let h1Match;
  while ((h1Match = h1Regex.exec(content)) !== null) {
    h1s.push(h1Match[1].replace(/<[^>]*>/g, '').trim());
  }
  
  console.log(`--- ${page} ---`);
  console.log(`  Title: ${title ? (title[1].substring(0, 70) + (title[1].length > 70 ? '...' : '')) : 'MISSING!'}`);
  console.log(`  Title length: ${title ? title[1].length : 0}`);
  console.log(`  Title truncation risk: ${title && title[1].length > 60 ? 'YES (Google may truncate at ~60 chars)' : 'OK'}`);
  console.log(`  Meta Description: ${metaDesc ? (metaDesc[1].length > 120 ? metaDesc[1].substring(0, 120) + '...' : metaDesc[1]) : 'MISSING!'}`);
  console.log(`  Meta Desc length: ${metaDesc ? metaDesc[1].length : 0}`);
  console.log(`  Canonical: ${canon ? canon[1] : 'MISSING!'}`);
  console.log(`  Canonical matches URL: ${canon && canon[1] === url ? 'YES' : canon ? `NO (expected ${url})` : 'N/A'}`);
  console.log(`  og:url: ${ogUrl ? ogUrl[1] : 'MISSING!'}`);
  console.log(`  og:url matches canonical: ${ogUrl && canon && ogUrl[1] === canon[1] ? 'YES' : 'NO!'}`);
  console.log(`  og:image: ${ogImage ? ogImage[1].substring(0, 60) : 'MISSING!'}`);
  console.log(`  twitter:image: ${twitterImage ? twitterImage[1].substring(0, 60) : 'MISSING!'}`);
  console.log(`  Images match: ${ogImage && twitterImage && ogImage[1] === twitterImage[1] ? 'YES' : 'NO!'}`);
  console.log(`  Language: ${lang ? lang[1] : 'MISSING!'}`);
  console.log(`  Viewport: ${viewport ? viewport[1] : 'MISSING!'}`);
  console.log(`  Theme color: ${themeColor ? themeColor[1] : 'MISSING!'}`);
  console.log(`  H1s: ${h1s.length > 0 ? h1s.map(h => h.substring(0, 40)).join(' | ') : 'NONE!'}`);
  console.log();
}