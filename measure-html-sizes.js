const fs = require('fs');
const path = require('path');

const buildDir = '.next/server/app';

// Map of page paths to subdirectories/files
const keyPages = [
  'index',
  'messages',
  'quotes', 
  'proposal-ideas',
  'travel',
  'gifts',
  'date-ideas',
  'love-tools',
  'love-games',
  'relationship-advice',
  'faq',
  'about',
  'love-letter-generator',
  'relationship-advisor',
  'would-you-rather-couples',
  'attachment-style-test',
];

console.log('\n=== HTML SIZES ACROSS KEY PAGES ===\n');
console.log('Page'.padEnd(30), 'Size (bytes)'.padEnd(15), 'Size (KB)'.padEnd(12));
console.log('-'.repeat(57));

let totalSize = 0;

for (const page of keyPages) {
  // Check for page.html (flat structure in Next.js 16)
  let htmlPath = path.join(buildDir, `${page}.html`);
  
  // Check for page/index.html (nested structure)
  if (!fs.existsSync(htmlPath)) {
    htmlPath = path.join(buildDir, page, 'index.html');
  }
  
  if (!fs.existsSync(htmlPath)) {
    // Check for page.html in page subdirectory
    htmlPath = path.join(buildDir, page, `${page}.html`);
  }

  if (fs.existsSync(htmlPath)) {
    const stats = fs.statSync(htmlPath);
    const sizeKB = (stats.size / 1024).toFixed(1);
    totalSize += stats.size;
    console.log(page.padEnd(30), `${stats.size}`.padEnd(15), `${sizeKB} KB`);
  } else {
    console.log(page.padEnd(30), 'NOT FOUND'.padEnd(15));
  }
}

console.log('-'.repeat(57));
console.log('TOTAL'.padEnd(30), `${totalSize}`.padEnd(15), `${(totalSize / 1024).toFixed(1)} KB`);

// Now sample some deeper pages
console.log('\n\n=== DEEPER PAGES SAMPLING ===\n');
console.log('Page'.padEnd(40), 'Size (bytes)'.padEnd(15), 'Size (KB)');
console.log('-'.repeat(67));

const deepPages = [
  'love-tools/love-percentage-calculator',
  'love-tools/love-bombing-test',
  'love-games/love-calculator',
  'quotes/romantic-love-quotes',
  'quotes/cute-love-quotes',
  'messages/love-messages',
  'messages/good-morning-messages',
  'gifts/gifts-for-boyfriend',
  'gifts/wedding-gifts',
  'proposal-ideas/romantic-proposals',
  'travel/romantic-destinations',
  'love-stories/real-love-stories',
  'love-stories/soulmate-stories',
  'love-letters/love-letters-for-girlfriend',
  'date-ideas/romantic-date-ideas',
  'would-you-rather-couples-romantic',
  'would-you-rather-couples-funny',
  'compare/kashmir-vs-manali',
];

for (const page of deepPages) {
  let htmlPath = path.join(buildDir, `${page}.html`);
  
  if (!fs.existsSync(htmlPath)) {
    htmlPath = path.join(buildDir, page, 'index.html');
  }

  if (fs.existsSync(htmlPath)) {
    const stats = fs.statSync(htmlPath);
    const sizeKB = (stats.size / 1024).toFixed(1);
    console.log(page.padEnd(40), `${stats.size}`.padEnd(15), `${sizeKB} KB`);
  } else {
    console.log(page.padEnd(40), 'NOT FOUND'.padEnd(15));
  }
}

// List all .html files sorted by size to find largest
console.log('\n\n=== TOP 20 LARGEST HTML FILES ===\n');
function getAllHtmlFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // Look for index.html in subdirectories
      const indexPath = path.join(fullPath, 'index.html');
      if (fs.existsSync(indexPath)) {
        const relPath = path.relative(buildDir, fullPath);
        files.push({ path: relPath, ...fs.statSync(indexPath) });
      } else {
        // Check if entry.name.html exists
        const htmlPath = `${fullPath}.html`;
        if (fs.existsSync(htmlPath)) {
          const relPath = path.relative(buildDir, htmlPath);
          files.push({ path: relPath, ...fs.statSync(htmlPath) });
        }
      }
    } else if (entry.name.endsWith('.html')) {
      const relPath = path.relative(buildDir, fullPath);
      files.push({ path: relPath, ...fs.statSync(fullPath) });
    }
  }
  
  return files;
}

// Also check .html files at flat level
const topLevelHtml = getAllHtmlFiles(buildDir);

// Now look deeper into subdirs
function findAllHtmlRecursive(dir, baseDir) {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const subResults = findAllHtmlRecursive(fullPath, baseDir);
      results.push(...subResults);
    } else if (entry.name.endsWith('.html')) {
      const relPath = path.relative(baseDir, fullPath);
      results.push({ path: relPath, size: fs.statSync(fullPath).size });
    }
  }
  
  return results;
}

const allHtml = findAllHtmlRecursive(buildDir, buildDir);
allHtml.sort((a, b) => b.size - a.size);

console.log('Path'.padEnd(55), 'Size (bytes)'.padEnd(15), 'Size (KB)');
console.log('-'.repeat(75));
for (let i = 0; i < Math.min(30, allHtml.length); i++) {
  const file = allHtml[i];
  const sizeKB = (file.size / 1024).toFixed(1);
  console.log(file.path.padEnd(55), `${file.size}`.padEnd(15), `${sizeKB} KB`);
}

console.log(`\n\nTotal HTML files: ${allHtml.length}`);
console.log(`Average size: ${(allHtml.reduce((sum, f) => sum + f.size, 0) / allHtml.length / 1024).toFixed(1)} KB`);
console.log(`Median -> check 15th file: ${allHtml[14]?.size ? (allHtml[14].size / 1024).toFixed(1) : 'N/A'} KB`);

// Size distribution
console.log('\n\n=== SIZE DISTRIBUTION ===\n');
const ranges = [
  { label: '< 100 KB', min: 0, max: 102400 },
  { label: '100-250 KB', min: 102400, max: 256000 },
  { label: '250-500 KB', min: 256000, max: 512000 },
  { label: '500-750 KB', min: 512000, max: 768000 },
  { label: '750 KB - 1 MB', min: 768000, max: 1048576 },
  { label: '> 1 MB', min: 1048576, max: Infinity },
];

for (const range of ranges) {
  const count = allHtml.filter(f => f.size >= range.min && f.size < range.max).length;
  console.log(`${range.label}:`.padEnd(20), count);
}