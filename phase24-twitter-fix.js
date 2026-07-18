/**
 * Fix Twitter card titles that were incorrectly extracted
 * Twitter titles should match their metadata titles
 */
const fs = require('fs');
const path = require('path');
const APP_DIR = path.join(__dirname, 'src/app');

const pages = [];

function scan(dir, rel = '') {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    const r = rel ? rel + '/' + entry.name : entry.name;
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('[') && !entry.name.startsWith('_')) scan(full, r);
    } else if (entry.name === 'page.tsx' || entry.name === 'layout.tsx') {
      const parts = r.split('/');
      if (!parts.some(p => p.startsWith('[') && p.endsWith(']'))) {
        const content = fs.readFileSync(full, 'utf-8');
        pages.push({ fullPath: full, relPath: r, content });
      }
    }
  }
}
scan(APP_DIR);

let fixed = 0;

for (const page of pages) {
  const content = page.content;
  
  // Find the metadata title
  const mm = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)/);
  if (!mm) continue;
  
  const metaSection = content.substring(mm.index);
  
  // Get metadata title - prefer optimizedTitle pattern
  let metaTitle = '';
  const otMatch = metaSection.match(/optimizedTitle\s*\|\|\s*["']([^"']+)["']/);
  if (otMatch) metaTitle = otMatch[1];
  else {
    const tMatch = metaSection.match(/title:\s*(?:"([^"]+)"|'([^']+)')/);
    if (tMatch) metaTitle = tMatch[1] || tMatch[2];
  }
  
  if (!metaTitle) continue;
  
  // Find twitter block
  const twMatch = content.match(/twitter\s*:\s*\{/);
  if (!twMatch) continue;
  
  let braceCount = 1;
  let twEnd = twMatch.index + twMatch[0].length;
  while (braceCount > 0 && twEnd < content.length) {
    if (content[twEnd] === '{') braceCount++;
    if (content[twEnd] === '}') braceCount--;
    twEnd++;
  }
  
  const twBlock = content.substring(twMatch.index, twEnd);
  
  // Check if twitter title matches metadata title
  const twTitleMatch = twBlock.match(/title:\s*(?:"([^"]+)"|'([^']+)')/);
  if (twTitleMatch) {
    const twTitle = twTitleMatch[1] || twTitleMatch[2];
    if (twTitle !== metaTitle) {
      // Fix the twitter title
      const fixedContent = content.substring(0, twMatch.index + twMatch[0].length) + 
        twBlock.substring(twMatch[0].length).replace(
          /title:\s*(?:"[^"]*"|'[^']*')/,
          'title: ' + JSON.stringify(metaTitle)
        ) +
        content.substring(twEnd);
      
      fs.writeFileSync(page.fullPath, fixedContent, 'utf-8');
      console.log('[FIX] ' + page.relPath + ' - twitter title: "' + twTitle + '" -> "' + metaTitle + '"');
      fixed++;
    }
  }
}

console.log('\nFixed ' + fixed + ' twitter titles');