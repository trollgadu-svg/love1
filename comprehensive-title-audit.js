const fs = require('fs');
const path = require('path');

const appDir = path.join('src', 'app');
const results = [];
const dirsToScan = [];

// Collect all directories that have page.tsx or layout.tsx
function collectDirs(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectDirs(fullPath);
    } else if (entry.name === 'page.tsx' || entry.name === 'layout.tsx') {
      if (!dirsToScan.includes(dir)) dirsToScan.push(dir);
    }
  }
}

collectDirs(appDir);

console.log(`Found ${dirsToScan.length} directories with page/layout files.\n`);

// Extract title from file content
function extractTitle(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Try multiple patterns to extract the title
  let match;
  
  // Pattern 1: export const metadata = { ... title: "..."
  match = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)\s*[=\(][^{]*\{[\s\S]*?title\s*:\s*["']([^"']+)["']/);
  if (match) return { title: match[2], pattern: 'metadata-object' };
  
  // Pattern 2: title: `...` (template literal)
  match = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)\s*[=\(][^{]*\{[\s\S]*?title\s*:\s*`([^`]+)`/);
  if (match) return { title: match[2], pattern: 'metadata-template' };
  
  // Pattern 3: generateMetadata function returning { title: "..."
  match = content.match(/generateMetadata[\s\S]*?return\s*\{[\s\S]*?title\s*:\s*["']([^"']+)["']/);
  if (match) return { title: match[1], pattern: 'generateMetadata' };
  
  // Pattern 4: generateMetadata with template literal title
  match = content.match(/generateMetadata[\s\S]*?return\s*\{[\s\S]*?title\s*:\s*`([^`]+)`/);
  if (match) return { title: match[1], pattern: 'generateMetadata-template' };
  
  // Pattern 5: Just look for title anywhere in metadata-like context
  match = content.match(/title\s*:\s*["']([^"']{3,})["']/);
  if (match) return { title: match[1], pattern: 'generic' };
  
  // Pattern 6: Template literal title
  match = content.match(/title\s*:\s*`([^`]{3,})`/);
  if (match) return { title: match[1], pattern: 'generic-template' };
  
  return null;
}

// Scan all files
for (const dir of dirsToScan) {
  const pageFile = path.join(dir, 'page.tsx');
  const layoutFile = path.join(dir, 'layout.tsx');
  
  // Try layout first (it usually has the definitive title), then page
  let fileToCheck = null;
  let fileType = '';
  
  if (fs.existsSync(layoutFile)) {
    fileToCheck = layoutFile;
    fileType = 'layout.tsx';
  } else if (fs.existsSync(pageFile)) {
    fileToCheck = pageFile;
    fileType = 'page.tsx';
  }
  
  if (fileToCheck) {
    const extracted = extractTitle(fileToCheck);
    const route = path.relative(appDir, dir).replace(/\\/g, '/');
    
    results.push({
      file: path.relative(process.cwd(), fileToCheck),
      route: '/' + route,
      title: extracted ? extracted.title : null,
      pattern: extracted ? extracted.pattern : null,
      fileType
    });
  }
}

console.log(`Extracted ${results.length} titles.\n`);

// ========== ANALYSIS ==========
const analysis = {
  missingTitle: [],
  hasTemplateLiteral: [],
  duplicateTitles: {},
  tooLong: [],
  tooShort: [],
  missingBrand: [],
  doubleBrand: [],
  noPowerWords: [],
  genericPattern: [],
  wrongDomain: [],
  suspicious: [],
  lengthDistribution: { '0-20': 0, '21-40': 0, '41-60': 0, '61-70': 0, '71-80': 0, '81+': 0 }
};

// Track title occurrences for duplicates
const titleCount = {};

for (const item of results) {
  const title = item.title;
  if (!title) {
    analysis.missingTitle.push(item);
    continue;
  }
  
  // Title length
  const len = title.length;
  if (len <= 20) analysis.lengthDistribution['0-20']++;
  else if (len <= 40) analysis.lengthDistribution['21-40']++;
  else if (len <= 60) analysis.lengthDistribution['41-60']++;
  else if (len <= 70) analysis.lengthDistribution['61-70']++;
  else if (len <= 80) analysis.lengthDistribution['71-80']++;
  else analysis.lengthDistribution['81+']++;
  
  // Check if too long (Google typically truncates at 60-70 chars)
  if (len > 65) {
    analysis.tooLong.push({ ...item, length: len });
  }
  
  // Check if too short (weak CTR)
  if (len < 25) {
    analysis.tooShort.push({ ...item, length: len });
  }
  
  // Check for unresolved template literals
  if (title.includes('${')) {
    analysis.hasTemplateLiteral.push({ ...item });
  }
  
  // Check for LoveVerse brand presence
  if (!title.includes('LoveVerse') && !title.includes('myloveverse')) {
    analysis.missingBrand.push({ ...item });
  }
  
  // Check for double brand (LoveVerse | LoveVerse)
  if ((title.match(/LoveVerse/g) || []).length >= 2) {
    analysis.doubleBrand.push({ ...item });
  }
  
  // Check for wrong domain
  if (title.includes('myloveverse.com')) {
    analysis.wrongDomain.push({ ...item });
  }
  
  // Check for power words that boost CTR
  const hasPowerWord = /\b(Best|Ultimate|Free|Top|Guide|How\s+to|Discover|Essential|Complete|2026|2025|Expert|Proven|Simple|Easy|Perfect|Amazing|Unique|Creative|Incredible|Powerful|Effective|Beautiful|Romantic|Heartfelt|Luxury|Premium|Thoughtful|Fun|Deep|Spicy|Hilarious|Sweet|Exciting)\b/i.test(title);
  const hasNumber = /\d+/.test(title);
  if (!hasPowerWord && !hasNumber && !item.route.includes('privacy') && !item.route.includes('terms') && !item.route.includes('disclaimer') && !item.route.includes('sitemap') && !item.route.includes('company')) {
    analysis.noPowerWords.push({ ...item });
  }
  
  // Check for generic "X | LoveVerse" pattern (too simple)
  if (/^[A-Z][a-zA-Z\s-]+\s\|\sLoveVerse$/.test(title.trim()) && len < 35) {
    analysis.genericPattern.push({ ...item });
  }
  
  // Suspicious: titles that look like they describe a different page (mismatched)
  // e.g., about page has "Romantic Love Stories"
  const routeName = item.route.split('/').filter(Boolean).pop() || 'home';
  const titleLower = title.toLowerCase();
  
  // Count for duplicates
  titleCount[title] = titleCount[title] || [];
  titleCount[title].push(item);
}

// Find duplicates
for (const [title, items] of Object.entries(titleCount)) {
  if (items.length > 1) {
    analysis.duplicateTitles[title] = items;
  }
}

// ========== REPORT ==========
console.log('╔══════════════════════════════════════════════════════════════╗');
console.log('║     COMPREHENSIVE TITLE AUDIT REPORT                        ║');
console.log('╚══════════════════════════════════════════════════════════════╝\n');

console.log(`Total pages scanned: ${results.length}`);
console.log(`Unique titles: ${Object.keys(titleCount).length}`);
console.log(`\n--- Title Length Distribution ---`);
for (const [range, count] of Object.entries(analysis.lengthDistribution)) {
  console.log(`  ${range} chars: ${count}`);
}

console.log('\n========================================');
console.log('ISSUES FOUND');
console.log('========================================\n');

if (analysis.missingTitle.length) {
  console.log(`❌ MISSING TITLE (${analysis.missingTitle.length}):`);
  analysis.missingTitle.forEach(i => console.log(`  - ${i.file}`));
}

if (analysis.hasTemplateLiteral.length) {
  console.log(`\n❌ UNRESOLVED TEMPLATE LITERALS (${analysis.hasTemplateLiteral.length}):`);
  analysis.hasTemplateLiteral.forEach(i => console.log(`  - ${i.route}: ${i.title}`));
}

if (analysis.tooLong.length) {
  console.log(`\n⚠️  TOO LONG (>65 chars, ${analysis.tooLong.length}):`);
  analysis.tooLong.sort((a,b) => b.length - a.length).slice(0, 15).forEach(i => console.log(`  - [${i.length}ch] ${i.route}: ${i.title}`));
  if (analysis.tooLong.length > 15) console.log(`  ... and ${analysis.tooLong.length - 15} more`);
}

if (analysis.tooShort.length) {
  console.log(`\n⚠️  TOO SHORT (<25 chars, ${analysis.tooShort.length}):`);
  analysis.tooShort.forEach(i => console.log(`  - [${i.length}ch] ${i.route}: ${i.title}`));
}

if (analysis.missingBrand.length) {
  console.log(`\n❌ MISSING LoveVerse BRAND (${analysis.missingBrand.length}):`);
  analysis.missingBrand.forEach(i => console.log(`  - ${i.route}: ${i.title}`));
}

if (analysis.doubleBrand.length) {
  console.log(`\n❌ DOUBLE BRANDING (LoveVerse listed twice, ${analysis.doubleBrand.length}):`);
  analysis.doubleBrand.forEach(i => console.log(`  - ${i.route}: ${i.title}`));
}

if (analysis.wrongDomain.length) {
  console.log(`\n❌ WRONG DOMAIN (myloveverse.com, ${analysis.wrongDomain.length}):`);
  analysis.wrongDomain.forEach(i => console.log(`  - ${i.route}: ${i.title}`));
}

if (Object.keys(analysis.duplicateTitles).length) {
  console.log(`\n❌ DUPLICATE TITLES (${Object.keys(analysis.duplicateTitles).length} titles shared across pages):`);
  for (const [title, items] of Object.entries(analysis.duplicateTitles)) {
    console.log(`  - "${title}"`);
    items.forEach(i => console.log(`      → ${i.route}`));
  }
}

if (analysis.noPowerWords.length) {
  console.log(`\n⚠️  LOW CTR POTENTIAL (no power words/numbers, ${analysis.noPowerWords.length}):`);
  analysis.noPowerWords.forEach(i => console.log(`  - ${i.route}: ${i.title}`));
}

if (analysis.genericPattern.length) {
  console.log(`\n⚠️  GENERIC "X | LoveVerse" PATTERN (${analysis.genericPattern.length}):`);
  analysis.genericPattern.forEach(i => console.log(`  - ${i.route}: ${i.title}`));
}

// Summary
const totalIssues = analysis.missingTitle.length + analysis.hasTemplateLiteral.length + 
  analysis.missingBrand.length + analysis.doubleBrand.length + analysis.wrongDomain.length + 
  Object.keys(analysis.duplicateTitles).length +
  analysis.tooLong.length + analysis.tooShort.length;
  
console.log('\n========================================');
console.log('SUMMARY');
console.log('========================================\n');
console.log(`  Missing titles:        ${analysis.missingTitle.length}`);
console.log(`  Template literals:     ${analysis.hasTemplateLiteral.length}`);
console.log(`  Too long (>65):        ${analysis.tooLong.length}`);
console.log(`  Too short (<25):       ${analysis.tooShort.length}`);
console.log(`  Missing brand:         ${analysis.missingBrand.length}`);
console.log(`  Double brand:          ${analysis.doubleBrand.length}`);
console.log(`  Wrong domain:          ${analysis.wrongDomain.length}`);
console.log(`  Duplicate titles:      ${Object.keys(analysis.duplicateTitles).length}`);
console.log(`  Weak CTR/no power:     ${analysis.noPowerWords.length}`);
console.log(`  Generic pattern:       ${analysis.genericPattern.length}`);
console.log(`\n  >>> TOTAL CRITICAL ISSUES: ${totalIssues}`);

// Save detailed results
const output = {
  generatedAt: new Date().toISOString(),
  totalPagesScanned: results.length,
  ...analysis
};
fs.writeFileSync('comprehensive-title-audit-report.json', JSON.stringify(output, null, 2));
console.log('\nDetailed report saved to: comprehensive-title-audit-report.json');