/**
 * Phase 24 - Complete Fix
 * Fixes remaining OG issues on pages that need their own metadata:
 * - Pages with OG blocks that are missing image URL/width/height/alt
 * - Pages where twitter images don't match OG images
 * - Pages with metadata but no OG block (that aren't covered by layouts)
 */

const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, 'src/app');
const OG_DIR = path.join(__dirname, 'public/og');
const SITE_URL = 'https://myloveverse.com';

function scanPages(dir, baseRel = '') {
  const pages = [];
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return pages; }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    const rel = baseRel ? baseRel + '/' + entry.name : entry.name;
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('[') && !entry.name.startsWith('_')) pages.push(...scanPages(full, rel));
    } else if (entry.name === 'page.tsx' || entry.name === 'layout.tsx') {
      const parts = rel.split('/');
      if (!parts.some(p => p.startsWith('[') && p.endsWith(']'))) {
        const content = fs.readFileSync(full, 'utf-8');
        const route = '/' + rel.replace(/\/page\.tsx$/, '').replace(/\/layout\.tsx$/, '').replace(/\\\\/g, '/').replace(/\/\//g, '/');
        pages.push({ fullPath: full, relPath: rel, route, content, isLayout: entry.name === 'layout.tsx' });
      }
    }
  }
  return pages;
}

function getOgImage(route) {
  const parts = route.replace(/^\//, '').split('/');
  const joined = parts.join('-');
  const candidates = [joined + '.jpg', joined + '-og.jpg', joined + '.png'];
  if (parts[0]) candidates.push(parts[0] + '.jpg');
  
  try {
    const files = fs.readdirSync(OG_DIR);
    for (const c of candidates) { if (files.includes(c)) return '/og/' + c; }
  } catch (e) {}
  
  const subdirs = ['quotes', 'travel', 'messages'];
  for (const sub of subdirs) {
    try {
      const sp = path.join(OG_DIR, sub);
      if (fs.existsSync(sp)) { const sf = fs.readdirSync(sp); for (const f of sf) { if (candidates.includes(f)) return '/og/' + sub + '/' + f; } }
    } catch (e) {}
  }
  return '/og/loveverse-og.jpg';
}

function extractMetaTitle(content) {
  const mm = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)/);
  if (!mm) return 'LoveVerse';
  const metaSection = content.substring(mm.index);
  const otMatch = metaSection.match(/optimizedTitle\s*\|\|\s*["']([^"']+)["']/);
  if (otMatch) return otMatch[1];
  const tMatch = metaSection.match(/title:\s*(?:"([^"]+)"|'([^']+)')/);
  if (tMatch) return tMatch[1] || tMatch[2];
  return 'LoveVerse';
}

function extractMetaDesc(content) {
  const dMatch = content.match(/description:\s*["']([^"']+)["']/);
  if (dMatch) return dMatch[1];
  return 'Discover romantic content and experiences for couples on LoveVerse.';
}

const allPages = scanPages(APP_DIR);

// Find and fix pages with incomplete OG image metadata
let fixed = 0;

for (const page of allPages) {
  let content = page.content;
  let changed = false;
  
  const hasMeta = /export\s+(const\s+metadata|async\s+function\s+generateMetadata)/.test(content);
  if (!hasMeta) continue;
  
  const metaTitle = extractMetaTitle(content);
  const metaDesc = extractMetaDesc(content);
  const ogImage = getOgImage(page.route);
  const canonical = SITE_URL + page.route;
  
  // Fix 1: Complete OG image properties
  const ogMatch = content.match(/openGraph\s*:\s*\{/);
  if (ogMatch) {
    let braceCount = 1;
    let ogStart = ogMatch.index;
    let ogEnd = ogStart + ogMatch[0].length;
    while (braceCount > 0 && ogEnd < content.length) {
      if (content[ogEnd] === '{') braceCount++;
      if (content[ogEnd] === '}') braceCount--;
      ogEnd++;
    }
    const ogBlock = content.substring(ogStart, ogEnd);
    
    // Check if OG has images array
    const imgArrMatch = ogBlock.match(/images\s*:\s*\[\s*\{/);
    if (imgArrMatch) {
      // Has images array - check individual image properties
      const imgStart = imgArrMatch.index + imgArrMatch[0].length - 1;
      let imgBraceCount = 1;
      let imgIdx = imgStart;
      while (imgBraceCount > 0 && imgIdx < ogBlock.length) {
        if (ogBlock[imgIdx] === '{') imgBraceCount++;
        if (ogBlock[imgIdx] === '}') imgBraceCount--;
        imgIdx++;
      }
      const imgBlock = ogBlock.substring(imgStart, imgIdx);
      
      const hasWidth = /\bwidth\s*:/.test(imgBlock);
      const hasHeight = /\bheight\s*:/.test(imgBlock);
      const hasAlt = /\balt\s*:/.test(imgBlock);
      const hasImgUrl = /url\s*:\s*["'](\S+?)["']/.test(imgBlock);
      
      if (!hasWidth || !hasHeight || !hasAlt || !hasImgUrl) {
        // Replace entire OG block with complete one
        const newOG = [
          '    openGraph: {',
          '      title: ' + JSON.stringify(metaTitle) + ',',
          '      description: ' + JSON.stringify(metaDesc) + ',',
          '      url: ' + JSON.stringify(canonical) + ',',
          '      type: "website",',
          '      siteName: "LoveVerse",',
          '      images: [',
          '        {',
          '          url: ' + JSON.stringify(ogImage) + ',',
          '          width: 1200,',
          '          height: 630,',
          '          alt: ' + JSON.stringify(metaTitle) + ',',
          '        },',
          '      ],',
          '    },'
        ].join('\n');
        content = content.substring(0, ogStart) + newOG + content.substring(ogEnd);
        changed = true;
        console.log('[OG IMG] ' + page.relPath);
      }
    }
    
    // Check for string-only images (e.g. images: "url")
    const stringImgMatch = ogBlock.match(/images\s*:\s*\[?\s*["']([^"']+)["']\s*\]?\s*$/);
    if (stringImgMatch && !ogBlock.includes('width')) {
      // Replace with proper object
      const newOG = [
        '    openGraph: {',
        '      title: ' + JSON.stringify(metaTitle) + ',',
        '      description: ' + JSON.stringify(metaDesc) + ',',
        '      url: ' + JSON.stringify(canonical) + ',',
        '      type: "website",',
        '      siteName: "LoveVerse",',
        '      images: [',
        '        {',
        '          url: ' + JSON.stringify(ogImage) + ',',
        '          width: 1200,',
        '          height: 630,',
        '          alt: ' + JSON.stringify(metaTitle) + ',',
        '        },',
        '      ],',
        '    },'
      ].join('\n');
      content = content.substring(0, ogStart) + newOG + content.substring(ogEnd);
      changed = true;
      console.log('[OG STRING IMG] ' + page.relPath);
    }
  }
  
  // Fix 2: Ensure twitter images match OG images
  const twMatch = content.match(/twitter\s*:\s*\{/);
  if (twMatch) {
    let braceCount = 1;
    let twStart = twMatch.index;
    let twEnd = twStart + twMatch[0].length;
    while (braceCount > 0 && twEnd < content.length) {
      if (content[twEnd] === '{') braceCount++;
      if (content[twEnd] === '}') braceCount--;
      twEnd++;
    }
    const twBlock = content.substring(twStart, twEnd);
    
    // Check if twitter has images property matching OG
    const twImgMatch = twBlock.match(/images\s*:\s*\[?\s*["']([^"']+)["']/);
    
    // Replace twitter images with correct OG image
    if (twImgMatch) {
      const currentTwImg = twImgMatch[1];
      if (currentTwImg !== ogImage && !currentTwImg.startsWith('http')) {
        // Replace the twitter image URL to match OG
        const newTwBlock = twBlock.replace(/images\s*:\s*\[?\s*["'][^"']*["']/, 'images: [' + JSON.stringify(ogImage) + ']');
        content = content.substring(0, twStart) + newTwBlock + content.substring(twEnd);
        changed = true;
        console.log('[TW IMG SYNC] ' + page.relPath);
      }
    } else {
      // No images in twitter - add them
      const beforeClose = twBlock.substring(0, twBlock.lastIndexOf('}')).trimEnd();
      const needsComma = !beforeClose.endsWith(',') && !beforeClose.endsWith('{') && beforeClose.length > 0;
      const newTw = twBlock.substring(0, twBlock.lastIndexOf('}')) + 
                    (needsComma ? ',' : '') + '\n      images: [' + JSON.stringify(ogImage) + '],\n    }';
      content = content.substring(0, twStart) + newTw + content.substring(twEnd);
      changed = true;
      console.log('[TW ADD IMG] ' + page.relPath);
    }
  }
  
  // Fix 3: Fix double commas that might have been introduced
  content = content.replace(/,(\s*,)/g, ',');
  content = content.replace(/,(\s*\n\s*,)/g, ',');
  
  if (changed) {
    // Write if content differs
    if (content !== page.content) {
      fs.writeFileSync(page.fullPath, content, 'utf-8');
      fixed++;
    }
  }
}

console.log('\nTotal fixed: ' + fixed);