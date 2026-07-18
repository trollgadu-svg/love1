const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, 'src/app');
const SITE_URL = 'https://myloveverse.com';

function scanPages(dir, baseRel = '') {
  const pages = [];
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return pages; }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    const rel = baseRel ? `${baseRel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('[') && !entry.name.startsWith('_')) {
        pages.push(...scanPages(full, rel));
      }
    } else if (entry.name === 'page.tsx' || entry.name === 'layout.tsx') {
      // Skip if in dynamic route
      const parts = rel.split('/');
      const hasDynamic = parts.some(p => p.startsWith('[') && p.endsWith(']'));
      if (!hasDynamic) {
        const content = fs.readFileSync(full, 'utf-8');
        const route = '/' + rel.replace(/\/page\.tsx$/, '').replace(/\/layout\.tsx$/, '').replace(/\\\\/g, '/');
        pages.push({
          file: rel,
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

// Build OG image path
function getOgImage(route) {
  const ogDir = path.join(__dirname, 'public/og');
  const r = route.replace(/^\//, '');
  const parts = r.split('/');
  const candidates = [];
  
  // Direct match
  candidates.push(`${r.replace(/\//g, '-')}.jpg`);
  candidates.push(`${r.replace(/\//g, '-')}-og.jpg`);
  candidates.push(`${r.replace(/\//g, '-')}.png`);
  
  // First segment
  if (parts[0]) candidates.push(`${parts[0]}.jpg`);
  
  // love-tools
  if (route.startsWith('/love-tools/') && parts[1]) {
    candidates.push(`${parts[1]}.jpg`);
  }
  
  try {
    const files = fs.readdirSync(ogDir);
    for (const c of candidates) {
      if (files.includes(c)) return `/og/${c}`;
    }
  } catch {}
  
  // Check subdirs
  const subdirs = ['quotes', 'travel', 'messages'];
  for (const sub of subdirs) {
    try {
      const subFiles = fs.readdirSync(path.join(ogDir, sub));
      for (const f of subFiles) {
        if (candidates.includes(f)) return `/og/${sub}/${f}`;
      }
    } catch {}
  }
  
  return '/og/loveverse-og.jpg';
}

const allPages = scanPages(APP_DIR);

// Only consider pages with their OWN metadata (not dynamic messages/quotes pages)
const fixable = allPages.filter(p => {
  if (!p.hasMeta) return false;
  // Skip dynamic message/quote pages that inherit from [page]/page.tsx
  if (p.route.startsWith('/messages/') || p.route.startsWith('/quotes/')) {
    // Check if this page uses spread pattern from [page]
    if (p.content.includes('...metadata') || p.content.includes('metadata.openGraph')) {
      return false; // Dynamic inheritance - would be fixed at [page] level
    }
  }
  return !p.hasOG || !p.hasTwitter || p.hasOG && !p.hasTwitter;
});

console.log(`All pages: ${allPages.length}`);
console.log(`Fixable pages: ${fixable.length}\n`);

let fixed = 0;

for (const page of fixable) {
  let content = page.content;
  let needsFix = false;
  let fixType = '';
  
  const ogImage = getOgImage(page.route);
  const canonical = `${SITE_URL}${page.route}`;
  
  // Extract existing title and desc
  let title = 'LoveVerse';
  const tm = content.match(/title:\s*(?:"([^"]+)"|'([^']+)'|(?:optimizedTitle\s*\|\|\s*(?:"([^"]+)"|'([^']+)')))/);
  if (tm) title = tm[1] || tm[2] || tm[3] || tm[4];
  
  let desc = 'Discover romantic content and experiences for couples on LoveVerse.';
  const dm = content.match(/description:\s*["']([^"']+)["']/);
  if (dm) desc = dm[1];
  
  const ogBlock = `    openGraph: {
      title: ${JSON.stringify(title)},
      description: ${JSON.stringify(desc)},
      url: ${JSON.stringify(canonical)},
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
      description: ${JSON.stringify(desc)},
      images: [${JSON.stringify(ogImage)}],
    },`;
  
  // CASE 1: Has metadata but NO OG block
  if (!page.hasOG) {
    const mm = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)\s*(:\s*Metadata\s*)?=?\s*(async\s*\([^)]*\)\s*(:\s*Promise<Metadata>\s*)?=>\s*)?\{/);
    if (mm) {
      // Find the matching closing brace
      let braceCount = 0;
      let firstBrace = mm.index + mm[0].length;
      while (firstBrace < content.length && content[firstBrace] !== '{') firstBrace++;
      if (firstBrace < content.length) {
        braceCount = 1;
        let end = firstBrace + 1;
        while (braceCount > 0 && end < content.length) {
          if (content[end] === '{') braceCount++;
          if (content[end] === '}') braceCount--;
          end++;
        }
        const before = content.substring(0, end - 1);
        const after = content.substring(end - 1);
        const trimmed = before.trimEnd();
        const sep = trimmed.endsWith(',') ? '' : trimmed.endsWith('{') ? '' : ',';
        content = before + sep + '\n' + ogBlock + '\n  ' + after;
        needsFix = true;
        fixType = 'ADDED_FULL_OG';
      }
    }
  }
  // CASE 2: Has OG but no Twitter
  else if (page.hasOG && !page.hasTwitter) {
    // Find the end of metadata
    const metaMatch = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)/);
    if (metaMatch) {
      let braceCount = 0;
      let metaEnd = -1, inMeta = false;
      for (let i = metaMatch.index; i < content.length; i++) {
        if (content[i] === '{') { braceCount++; inMeta = true; }
        if (content[i] === '}') { braceCount--; if (inMeta && braceCount === 0) { metaEnd = i; break; } }
      }
      if (metaEnd > 0) {
        const before = content.substring(0, metaEnd);
        const after = content.substring(metaEnd);
        const trimmed = before.trimEnd();
        const sep = trimmed.endsWith(',') ? '' : trimmed.endsWith('{') ? '' : ',';
        content = before + sep + '\n' + `    twitter: {
      card: "summary_large_image",
      title: ${JSON.stringify(title)},
      description: ${JSON.stringify(desc)},
      images: [${JSON.stringify(ogImage)}],
    },` + '\n' + after;
        needsFix = true;
        fixType = 'ADDED_TWITTER';
      }
    }
  }
  
  if (needsFix) {
    fs.writeFileSync(page.file, content, 'utf-8');
    console.log(`[${fixType}] ${page.file} (${page.route})`);
    fixed++;
  }
}

console.log(`\nTotal fixed: ${fixed}`);