/**
 * Final cleanup for Phase 24 OG fixes
 * Fixes: double commas, wrong titles in twitter blocks, remaining incomplete OG
 */
const fs = require('fs');
const path = require('path');
const APP_DIR = path.join(__dirname, 'src/app');
const OG_DIR = path.join(__dirname, 'public/og');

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
let fixed = 0;

for (const page of allPages) {
  let content = page.content;
  let changed = false;
  
  // Fix 1: Remove double commas
  if (/,(\s*,)/.test(content)) {
    content = content.replace(/,(\s*,)/g, ',');
    changed = true;
  }
  if (/,(\s*\n\s*,)/.test(content)) {
    content = content.replace(/,(\s*\n\s*,)/g, ',');
    changed = true;
  }
  
  // Fix 2: Remove trailing commas before closing braces if they cause issues
  // Actually, trailing commas are fine in JS/TS, so just fix double commas
  
  // Fix 3: Ensure Twitter title matches metadata title  
  // Find twitter blocks and check their title
  const metaTitle = extractMetaTitle(content);
  const metaDesc = extractMetaDesc(content);
  const ogImage = getOgImage(page.route);
  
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
    
    // Check title
    const twTitleMatch = twBlock.match(/title:\s*(?:"([^"]+)"|'([^']+)')/);
    if (twTitleMatch) {
      const twTitle = twTitleMatch[1] || twTitleMatch[2];
      if (twTitle !== metaTitle && !content.includes('optimizedTitle')) {
        // Replace the title in the twitter block
        content = content.substring(0, twStart + twMatch[0].length) + 
                  twBlock.substring(twMatch[0].length).replace(
                    /title:\s*(?:"[^"]*"|'[^']*')/,
                    'title: ' + JSON.stringify(metaTitle)
                  );
        changed = true;
        console.log('  [FIX TW TITLE] ' + page.relPath);
      }
    }
    
    // Check images
    const twImgMatch = twBlock.match(/images\s*:/);
    if (!twImgMatch) {
      // Twitter block without images - add them
      const beforeClose = twBlock.substring(0, twBlock.lastIndexOf('}')).trimEnd();
      const needsComma = !beforeClose.endsWith(',') && !beforeClose.endsWith('{');
      const newTw = twBlock.substring(0, twBlock.lastIndexOf('}')) + 
                    (needsComma ? ',' : '') + '\n      images: [' + JSON.stringify(ogImage) + '],\n    }';
      content = content.substring(0, twStart) + newTw + content.substring(twEnd);
      changed = true;
      console.log('  [FIX TW IMG] ' + page.relPath);
    }
  }
  
  // Fix 4: Check OG block completeness  
  const ogMatch = content.match(/openGraph\s*:\s*\{/);
  if (ogMatch && page.route !== '/') {
    let braceCount = 1;
    let ogStart = ogMatch.index;
    let ogEnd = ogStart + ogMatch[0].length;
    while (braceCount > 0 && ogEnd < content.length) {
      if (content[ogEnd] === '{') braceCount++;
      if (content[ogEnd] === '}') braceCount--;
      ogEnd++;
    }
    const ogBlock = content.substring(ogStart, ogEnd);
    
    const missing = [];
    if (!/\btitle\s*:/.test(ogBlock)) missing.push('title');
    if (!/\bdescription\s*:/.test(ogBlock)) missing.push('description');
    if (!/\burl\s*:/.test(ogBlock)) missing.push('url');
    if (!/images\s*:/.test(ogBlock)) missing.push('images');
    if (!/\btype\s*:/.test(ogBlock)) missing.push('type');
    if (!/\bsiteName\s*:/.test(ogBlock)) missing.push('siteName');
    
    // Check image completeness
    if (ogBlock.includes('images')) {
      const imgUrlMatch = ogBlock.match(/url\s*:\s*["']([^"']+)["']/);
      if (imgUrlMatch) {
        const imgUrl = imgUrlMatch[1];
        // If it's a page URL (not an image), replace it
        if (!imgUrl.match(/\.(jpg|jpeg|png|webp|gif)/i) && !imgUrl.startsWith('http')) {
          // Replace with proper image
          const newOgBlock = [
            '    openGraph: {',
            '      title: ' + JSON.stringify(metaTitle) + ',',
            '      description: ' + JSON.stringify(metaDesc) + ',',
            '      url: ' + JSON.stringify('https://myloveverse.com' + page.route) + ',',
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
          content = content.substring(0, ogStart) + newOgBlock + content.substring(ogEnd);
          changed = true;
          console.log('  [FIX OG IMG URL] ' + page.relPath);
        }
      }
    }
    
    if (missing.length > 0) {
      // Replace the incomplete OG block
      const newOgBlock = [
        '    openGraph: {',
        '      title: ' + JSON.stringify(metaTitle) + ',',
        '      description: ' + JSON.stringify(metaDesc) + ',',
        '      url: ' + JSON.stringify('https://myloveverse.com' + page.route) + ',',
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
      content = content.substring(0, ogStart) + newOgBlock + content.substring(ogEnd);
      changed = true;
      console.log('  [FIX OG MISSING ' + missing.join(',') + '] ' + page.relPath);
    }
  }
  
  if (changed) {
    try {
      fs.writeFileSync(page.fullPath, content, 'utf-8');
      fixed++;
    } catch (e) {
      console.log('  [ERROR] ' + page.relPath + ': ' + e.message);
    }
  }
}

console.log('\nCleanup complete: ' + fixed + ' files fixed');