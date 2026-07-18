/**
 * Phase 24 - Final clean fix for OG metadata
 * Replaces any incomplete OG blocks with complete ones
 * and ensures all pages have proper OG + Twitter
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
      if (!entry.name.startsWith('[') && !entry.name.startsWith('_')) {
        pages.push(...scanPages(full, rel));
      }
    } else if (entry.name === 'page.tsx' || entry.name === 'layout.tsx') {
      const parts = rel.split('/');
      const hasDynamic = parts.some(p => p.startsWith('[') && p.endsWith(']'));
      if (!hasDynamic) {
        const content = fs.readFileSync(full, 'utf-8');
        const route = '/' + rel.replace(/\/page\.tsx$/, '').replace(/\/layout\.tsx$/, '').replace(/\\\\/g, '/').replace(/\/\//g, '/');
        pages.push({
          fullPath: full,
          relPath: rel,
          route,
          content,
          isLayout: entry.name === 'layout.tsx',
          hasMeta: /export\s+(const\s+metadata|async\s+function\s+generateMetadata)/.test(content),
          hasOG: /openGraph\s*:\s*\{/.test(content),
          hasTwitter: /twitter\s*:\s*\{/.test(content)
        });
      }
    }
  }
  return pages;
}

function getOgImage(route) {
  const parts = route.replace(/^\//, '').split('/');
  const joined = parts.join('-');
  const candidates = [
    joined + '.jpg',
    joined + '-og.jpg',
    joined + '.png',
  ];
  if (parts[0]) candidates.push(parts[0] + '.jpg');
  
  // Check OG directory
  try {
    const files = fs.readdirSync(OG_DIR);
    for (const c of candidates) {
      if (files.includes(c)) return '/og/' + c;
    }
  } catch (e) {}
  
  // Check subdirectories
  const subdirs = ['quotes', 'travel', 'messages'];
  for (const sub of subdirs) {
    try {
      const sp = path.join(OG_DIR, sub);
      if (fs.existsSync(sp)) {
        const sf = fs.readdirSync(sp);
        for (const f of sf) {
          if (candidates.includes(f)) return '/og/' + sub + '/' + f;
        }
      }
    } catch (e) {}
  }
  
  return '/og/loveverse-og.jpg';
}

// Extract the metadata title and description properly
function extractMetaInfo(content) {
  let title = 'LoveVerse';
  let desc = 'Discover romantic content and experiences for couples on LoveVerse.';
  
  // Look for title: in metadata export section
  // Find the metadata export
  const metaMatch = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)/);
  if (metaMatch) {
    const metaSection = content.substring(metaMatch.index);
    // Find proper title from metadata
    const tMatch = metaSection.match(/title:\s*(?:"([^"]+)"|'([^']+)')/);
    if (tMatch) title = tMatch[1] || tMatch[2];
    
    const dMatch = metaSection.match(/description:\s*["']([^"']+)["']/);
    if (dMatch) desc = dMatch[1];
    
    // If title looks like a section heading (from component, not metadata), look deeper
    // Check for optimizedTitle pattern  
    const otMatch = metaSection.match(/optimizedTitle\s*\|\|\s*["']([^"']+)["']/);
    if (otMatch) title = otMatch[1];
  }
  
  return { title, desc };
}

const allPages = scanPages(APP_DIR);

// Process pages: those with OG that's incomplete, or OG w/o Twitter
const needFix = allPages.filter(p => {
  if (!p.hasMeta) return false;
  // Skip dynamic message/quote sub-pages
  if ((p.route.startsWith('/messages/') || p.route.startsWith('/quotes/')) && 
      (p.content.includes('...metadata') || p.content.includes('metadata.openGraph'))) {
    return false;
  }
  return true;
});

console.log('Processing ' + needFix.length + ' pages...\n');

let fixedCount = 0;

for (const page of needFix) {
  let content = page.content;
  let modified = false;
  
  const ogImage = getOgImage(page.route);
  const canonical = SITE_URL + page.route;
  const { title, desc } = extractMetaInfo(content);
  
  // Build complete OG block
  const newOGBlock = [
    '    openGraph: {',
    '      title: ' + JSON.stringify(title) + ',',
    '      description: ' + JSON.stringify(desc) + ',',
    '      url: ' + JSON.stringify(canonical) + ',',
    '      type: "website",',
    '      siteName: "LoveVerse",',
    '      images: [',
    '        {',
    '          url: ' + JSON.stringify(ogImage) + ',',
    '          width: 1200,',
    '          height: 630,',
    '          alt: ' + JSON.stringify(title) + ',',
    '        },',
    '      ],',
    '    },'
  ].join('\n');
  
  const newTWBlock = [
    '    twitter: {',
    '      card: "summary_large_image",',
    '      title: ' + JSON.stringify(title) + ',',
    '      description: ' + JSON.stringify(desc) + ',',
    '      images: [' + JSON.stringify(ogImage) + '],',
    '    },'
  ].join('\n');
  
  // Find metadata section boundaries
  const mm = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)/);
  if (!mm) continue;
  
  // Find the metadata object body
  let startBrace = mm.index + mm[0].length;
  while (startBrace < content.length && content[startBrace] !== '{') startBrace++;
  if (startBrace >= content.length) continue;
  
  let braceCount = 1;
  let endBrace = startBrace + 1;
  while (braceCount > 0 && endBrace < content.length) {
    if (content[endBrace] === '{') braceCount++;
    if (content[endBrace] === '}') braceCount--;
    endBrace++;
  }
  endBrace--; // point to closing brace
  
  // Get the metadata body (between { and })
  const metaBody = content.substring(startBrace + 1, endBrace);
  
  // Check if we need to replace OG/twitter
  const hasOGBlock = /openGraph\s*:\s*\{/.test(metaBody);
  const hasTWBlock = /twitter\s*:\s*\{/.test(metaBody);
  
  if (hasOGBlock) {
    // Find the OG block boundaries within metadata body
    const ogLocalMatch = metaBody.match(/openGraph\s*:\s*\{/);
    if (ogLocalMatch) {
      let ogBraceCount = 1;
      let ogStart = ogLocalMatch.index;
      let ogEnd = ogStart + ogLocalMatch[0].length;
      while (ogBraceCount > 0 && ogEnd < metaBody.length) {
        if (metaBody[ogEnd] === '{') ogBraceCount++;
        if (metaBody[ogEnd] === '}') ogBraceCount--;
        ogEnd++;
      }
      
      // Check if current OG block is complete (has title, description, images)
      const ogBlock = metaBody.substring(ogStart, ogEnd);
      const isOGComplete = /\btitle\s*:/.test(ogBlock) && /\bdescription\s*:/.test(ogBlock) && 
                           /\burl\s*:/.test(ogBlock) && /images\s*:/.test(ogBlock) &&
                           /\btype\s*:/.test(ogBlock) && /\bsiteName\s*:/.test(ogBlock);
      
      if (!isOGComplete) {
        // Replace incomplete OG block
        const before = metaBody.substring(0, ogStart);
        const after = metaBody.substring(ogEnd);
        
        // Check if we need a comma after the content before OG
        const beforeTrimmed = before.trimEnd();
        const needsBeforeComma = !beforeTrimmed.endsWith(',') && beforeTrimmed.length > 0 && !beforeTrimmed.endsWith('{');
        const newMetaBody = before + (needsBeforeComma ? ',' : '') + '\n' + newOGBlock + after;
        
        content = content.substring(0, startBrace + 1) + newMetaBody + content.substring(endBrace);
        modified = true;
        console.log('  [REPLACED OG] ' + page.relPath);
      }
    }
  } else {
    // No OG block - add it
    const beforeMeta = metaBody.trimEnd();
    const needsComma = beforeMeta.length > 0 && !beforeMeta.endsWith(',') && !beforeMeta.endsWith('{');
    const newMetaBody = metaBody + (needsComma ? ',' : '') + '\n' + newOGBlock;
    content = content.substring(0, startBrace + 1) + newMetaBody + content.substring(endBrace);
    modified = true;
    console.log('  [ADDED OG] ' + page.relPath);
  }
  
  // Now handle twitter
  if (hasTWBlock) {
    // Find twitter block and replace/check it
    const twLocalMatch = metaBody.match(/twitter\s*:\s*\{/);
    if (twLocalMatch) {
      let twBraceCount = 1;
      let twStart = twLocalMatch.index;
      let twEnd = twStart + twLocalMatch[0].length;
      while (twBraceCount > 0 && twEnd < metaBody.length) {
        if (metaBody[twEnd] === '{') twBraceCount++;
        if (metaBody[twEnd] === '}') twBraceCount--;
        twEnd++;
      }
      
      const twBlock = metaBody.substring(twStart, twEnd);
      const hasTWImages = /images\s*:/.test(twBlock);
      
      if (!hasTWImages) {
        // Replace twitter block with complete one
        const before = metaBody.substring(0, twStart);
        const after = metaBody.substring(twEnd);
        const newMetaBody = before + '\n' + newTWBlock + after;
        content = content.substring(0, startBrace + 1) + newMetaBody + content.substring(endBrace);
        modified = true;
        console.log('  [FIXED TW] ' + page.relPath);
      }
    }
  } else {
    // No twitter block - add it at end of metadata
    // Re-read metaBody since content may have changed
    const newMetaEnd = modified ? 
      (content.substring(startBrace + 1, endBrace).lastIndexOf('}') + startBrace + 1) : endBrace;
    
    // Just add after OG block or at end
    // Find the current end of metadata content
    let currentEnd = startBrace + 1;
    braceCount = 1;
    while (braceCount > 0 && currentEnd < content.length) {
      if (content[currentEnd] === '{') braceCount++;
      if (content[currentEnd] === '}') braceCount--;
      currentEnd++;
    }
    currentEnd--;
    
    const beforeClose = content.substring(startBrace + 1, currentEnd).trimEnd();
    const needsCloseComma = !beforeClose.endsWith(',') && !beforeClose.endsWith('{') && beforeClose.length > 0;
    const newContent = content.substring(0, startBrace + 1) + 
                       beforeClose + (needsCloseComma ? ',' : '') + '\n' + newTWBlock + 
                       content.substring(currentEnd);
    content = newContent;
    modified = true;
    console.log('  [ADDED TW] ' + page.relPath);
  }
  
  if (modified) {
    fs.writeFileSync(page.fullPath, content, 'utf-8');
    fixedCount++;
  }
}

console.log('\nFixed: ' + fixedCount + ' pages');