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
        const route = '/' + rel.replace(/\/page\.tsx$/, '').replace(/\/layout\.tsx$/, '').replace(/\\\\/g, '/');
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
  const r = route.replace(/^\//, '');
  const parts = r.split('/');
  const candidates = [];
  
  const joined = parts.join('-');
  candidates.push(joined + '.jpg');
  candidates.push(joined + '-og.jpg');
  candidates.push(joined + '.png');
  
  if (parts[0]) candidates.push(parts[0] + '.jpg');
  
  try {
    const files = fs.readdirSync(OG_DIR);
    for (const c of candidates) {
      if (files.includes(c)) return '/og/' + c;
    }
  } catch (e) {}
  
  const subdirs = ['quotes', 'travel', 'messages'];
  for (const sub of subdirs) {
    try {
      const sp = path.join(OG_DIR, sub);
      if (fs.existsSync(sp)) {
        const subFiles = fs.readdirSync(sp);
        for (const f of subFiles) {
          if (candidates.includes(f)) return '/og/' + sub + '/' + f;
        }
      }
    } catch (e) {}
  }
  
  return '/og/loveverse-og.jpg';
}

const allPages = scanPages(APP_DIR);

// Filter: pages that need OG but aren't dynamic message/quote pages
const fixable = allPages.filter(p => {
  if (!p.hasMeta) return false;
  // Skip dynamic message/quote sub-pages that inherit OG from [page]/page.tsx
  if (p.route.startsWith('/messages/') || p.route.startsWith('/quotes/')) {
    if (p.content.includes('...metadata') || p.content.includes('metadata.openGraph')) {
      return false;
    }
  }
  return !p.hasOG || (p.hasOG && !p.hasTwitter);
});

console.log('Total pages: ' + allPages.length);
console.log('Fixable: ' + fixable.length);

let fixed = 0;

for (const page of fixable) {
  let content = page.content;
  let needsFix = false;
  let fixType = '';
  
  const ogImage = getOgImage(page.route);
  const canonical = SITE_URL + page.route;
  
  // Extract title
  let title = 'LoveVerse';
  const tm = content.match(/title:\s*(?:"([^"]+)"|'([^']+)')/);
  if (tm) title = tm[1] || tm[2];
  
  // Try optimizedTitle pattern
  if (title === 'LoveVerse') {
    const otm = content.match(/optimizedTitle\s*\|\|\s*["']([^"']+)["']/);
    if (otm) title = otm[1];
  }
  
  // Extract description
  let desc = 'Discover romantic content and experiences for couples on LoveVerse.';
  const dm = content.match(/description:\s*["']([^"']+)["']/);
  if (dm) desc = dm[1];
  
  const ogBlock = [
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
    '    },',
    '    twitter: {',
    '      card: "summary_large_image",',
    '      title: ' + JSON.stringify(title) + ',',
    '      description: ' + JSON.stringify(desc) + ',',
    '      images: [' + JSON.stringify(ogImage) + '],',
    '    },'
  ].join('\n');
  
  if (!page.hasOG) {
    // Find metadata object closing
    const mm = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)/);
    if (mm) {
      let braceCount = 0, metaEnd = -1, inMeta = false;
      for (let i = mm.index; i < content.length; i++) {
        if (content[i] === '{') { braceCount++; inMeta = true; }
        if (content[i] === '}') { braceCount--; if (inMeta && braceCount === 0) { metaEnd = i; break; } }
      }
      if (metaEnd > 0) {
        const before = content.substring(0, metaEnd);
        const after = content.substring(metaEnd);
        const trimmed = before.trimEnd();
        const sep = (trimmed.endsWith(',') || trimmed.endsWith('{')) ? '' : ',';
        content = before + sep + '\n' + ogBlock + '\n  ' + after;
        needsFix = true;
        fixType = 'ADDED_FULL_OG';
      }
    }
  } else if (page.hasOG && !page.hasTwitter) {
    const mm = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)/);
    if (mm) {
      let braceCount = 0, metaEnd = -1, inMeta = false;
      for (let i = mm.index; i < content.length; i++) {
        if (content[i] === '{') { braceCount++; inMeta = true; }
        if (content[i] === '}') { braceCount--; if (inMeta && braceCount === 0) { metaEnd = i; break; } }
      }
      if (metaEnd > 0) {
        const before = content.substring(0, metaEnd);
        const after = content.substring(metaEnd);
        const trimmed = before.trimEnd();
        const sep = trimmed.endsWith(',') ? '' : trimmed.endsWith('{') ? '' : ',';
        content = before + sep + '\n' + [
          '    twitter: {',
          '      card: "summary_large_image",',
          '      title: ' + JSON.stringify(title) + ',',
          '      description: ' + JSON.stringify(desc) + ',',
          '      images: [' + JSON.stringify(ogImage) + '],',
          '    },'
        ].join('\n') + '\n' + after;
        needsFix = true;
        fixType = 'ADDED_TWITTER';
      }
    }
  }
  
  if (needsFix) {
    try {
      // First check if the file changed
      if (content !== page.content) {
        fs.writeFileSync(page.fullPath, content, 'utf-8');
        console.log('[' + fixType + '] ' + page.relPath + ' (' + page.route + ')');
        fixed++;
      }
    } catch (e) {
      console.log('[ERROR] ' + page.relPath + ': ' + e.message);
    }
  }
}

// Save report
const report = {
  timestamp: new Date().toISOString(),
  totalPages: allPages.length,
  fixed: fixed,
  fixableCount: fixable.length,
  details: []
};

console.log('\nTotal fixed: ' + fixed);
fs.writeFileSync(path.join(__dirname, 'phase24-report.json'), JSON.stringify(report, null, 2));