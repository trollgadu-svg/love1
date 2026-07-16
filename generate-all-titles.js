/**
 * Generate a complete map of all runtime titles across the project
 * 
 * Extracts every page's title from metadata, generateMetadata, createSEOMetadata,
 * getSEOTitle fallbacks, and pageTitles records.
 */
const fs = require('fs');
const path = require('path');

const appDir = path.join('src', 'app');
const dirsToScan = new Set();

function collectDirs(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectDirs(fullPath);
    } else if (entry.name === 'page.tsx' || entry.name === 'layout.tsx') {
      dirsToScan.add(dir);
    }
  }
}
collectDirs(appDir);

console.log(`Found ${dirsToScan.size} routes.\n`);

function extractTitle(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const fileShort = path.basename(filePath);

  // ─── Strategy 1: Title with getSEOTitle OR fallback ───
  // Matches: title: getSEOTitle(__filename) || "Fallback | LoveVerse"
  const fallbackMatch = content.match(/title\s*:\s*getSEOTitle\s*\(\s*__filename\s*\)\s*\|\|\s*["']([^"']+)["']/);
  if (fallbackMatch) {
    return { title: fallbackMatch[1], source: 'getSEOTitle-fallback' };
  }

  // ─── Strategy 2: createSEOMetadata() with template literal ───
  // Matches: createSEOMetadata({ title: `...${count}...`, ... })
  const seoTemplate = content.match(/createSEOMetadata\s*\(\s*\{[\s\S]*?title\s*:\s*`([^`]+)`/);
  if (seoTemplate) {
    return { title: seoTemplate[1], source: 'createSEOMetadata' };
  }

  // ─── Strategy 3: createSEOMetadata() with string ───
  const seoString = content.match(/createSEOMetadata\s*\(\s*\{[\s\S]*?title\s*:\s*["']([^"']+)["']/);
  if (seoString) {
    return { title: seoString[1], source: 'createSEOMetadata' };
  }

  // ─── Strategy 4: pageTitles record (for [page]/page.tsx) ───
  // Matches: const pageTitles: Record<number, string> = {"1":"Title | LoveVerse"}
  const pageTitlesRecord = content.match(/const\s+pageTitles[\s\S]*?=\s*\{([^}]+)\}/);
  if (pageTitlesRecord) {
    const firstVal = pageTitlesRecord[1].match(/:\s*["']([^"']+)["']/);
    if (firstVal) {
      return { title: firstVal[1], source: 'pageTitles' };
    }
  }

  // ─── Strategy 5: pageTitles[currentPage] ?? "default" ───
  const pageTitlesDefault = content.match(/pageTitles\[currentPage\]\s*\?\?\s*["']([^"']+)["']/);
  if (pageTitlesDefault) {
    return { title: pageTitlesDefault[1], source: 'pageTitles-dynamic' };
  }

  // ─── Strategy 6: generateMetadata returning { title: "..." } ───
  const genMetaReturn = content.match(/generateMetadata[\s\S]*?return\s*\{[\s\S]*?title\s*:\s*["']([^"']+)["']/);
  if (genMetaReturn) {
    return { title: genMetaReturn[1], source: 'generateMetadata' };
  }

  // ─── Strategy 7: generateMetadata with variable title ───
  if (content.includes('generateMetadata')) {
    const titleVar = content.match(/const\s+title\s*=\s*["']([^"']+)["']/);
    if (titleVar) {
      return { title: titleVar[1], source: 'generateMetadata-var' };
    }
  }

  // ─── Strategy 8: Direct metadata export with title.default ───
  const titleDefault = content.match(/title\s*:\s*\{\s*default\s*:\s*["']([^"']+)["']/);
  if (titleDefault) {
    return { title: titleDefault[1], source: 'metadata-template' };
  }

  // ─── Strategy 9: Direct metadata export with simple title: "..." ───
  // Matches export const metadata: Metadata = { title: "..." }
  const simpleTitle = content.match(/export\s+(?:const\s+metadata|const\s+metadata\s*:\s*Metadata)\s*[=:]\s*\{[\s\S]*?title\s*:\s*["'](?!LoveVerse\b)([^"']{8,})["']/);
  if (simpleTitle) {
    return { title: simpleTitle[1], source: 'metadata-direct' };
  }

  // ─── Strategy 10: Wrapper page that delegates to [page]/subpage ───
  // Matches: export async function generateMetadata() { const metadata = await generateCollectionMetadata(...); return { ...metadata, ... } }
  // These pages inherit title from the [page]/ subpage, so mark as delegated
  if (content.includes('generateCollectionMetadata') || content.includes('generatePaginationMetadata')) {
    return { title: '[DELEGATED to /[page]]', source: 'delegated' };
  }

  // ─── Strategy 11: Just "LoveVerse" title (root or simple) ───
  if (content.includes('export const metadata') && content.includes('title: "LoveVerse"')) {
    return { title: 'LoveVerse', source: 'simple-brand' };
  }

  // ─── Strategy 12: Fallback to any title: "..." at top scope (guarded) ───
  const anyTitle = content.match(/^\s*title\s*:\s*["']((?![A-Z]\w+\s\|\sLoveVerse)([A-Z][^"']{8,}))["']/m);
  if (anyTitle) {
    return { title: anyTitle[1], source: 'top-level-title' };
  }

  return null;
}

const results = [];

for (const dir of dirsToScan) {
  const pageFile = path.join(dir, 'page.tsx');
  const layoutFile = path.join(dir, 'layout.tsx');

  let fileToCheck = null;
  let fileType = '';

  // Prefer layout.tsx (wrapping title) over page.tsx
  if (fs.existsSync(layoutFile)) {
    const layoutMeta = extractTitle(layoutFile);
    if (layoutMeta) {
      fileToCheck = layoutFile;
      fileType = 'layout.tsx';
    }
  }
  
  // If layout didn't have a title, check page.tsx
  if (!fileToCheck && fs.existsSync(pageFile)) {
    fileToCheck = pageFile;
    fileType = 'page.tsx';
  }

  if (fileToCheck) {
    const extracted = extractTitle(fileToCheck);
    const relativeFile = path.relative(process.cwd(), fileToCheck);
    const route = '/' + path.relative(appDir, dir).replace(/\\/g, '/');
    
    results.push({
      route,
      file: relativeFile,
      fileType,
      title: extracted ? extracted.title : null,
      source: extracted ? extracted.source : null,
    });
  }
}

// Sort by route
results.sort((a, b) => a.route.localeCompare(b.route));

// Stats
let titlesFound = 0;
let titlesNull = 0;
const sourceCount = {};

console.log('==================================================');
console.log('         ALL RUNTIME TITLES');
console.log('==================================================\n');

for (const item of results) {
  if (item.title) {
    titlesFound++;
    sourceCount[item.source] = (sourceCount[item.source] || 0) + 1;
    console.log(`${item.route} [${item.source}]`);
    console.log(`  → "${item.title}"\n`);
  } else {
    titlesNull++;
    console.log(`${item.route} [⚠️ NOT FOUND]`);
    console.log(`  → ${item.file}\n`);
  }
}

console.log('══════════════════════════════════════════════════');
console.log('SUMMARY');
console.log('══════════════════════════════════════════════════\n');
console.log(`Total routes scanned: ${results.length}`);
console.log(`Titles extracted:     ${titlesFound}`);
console.log(`Titles not found:     ${titlesNull}`);
console.log(`\nBy source type:`);
for (const [src, count] of Object.entries(sourceCount).sort((a,b) => b[1]-a[1])) {
  console.log(`  ${src}: ${count}`);
}

// Save
const output = {
  generatedAt: new Date().toISOString(),
  totalRoutes: results.length,
  titlesFound,
  titlesNotFound: titlesNull,
  sourceBreakdown: sourceCount,
  pages: results,
};
fs.writeFileSync('all-runtime-titles.json', JSON.stringify(output, null, 2));
console.log('\nSaved to: all-runtime-titles.json');