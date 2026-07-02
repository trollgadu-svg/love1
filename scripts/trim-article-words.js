const fs = require('fs');
const path = require('path');

const articlesDir = 'src/modules/relationship/data/content';
const files = [];

function findFiles(dir) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const full = path.join(dir, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      findFiles(full);
    } else if (item.endsWith('.ts') && !item.includes('.d.ts')) {
      files.push(full);
    }
  }
}

findFiles(articlesDir);

let totalTrimmed = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  const original = content;
  
  // Find content sections and trim long paragraphs
  const sectionRegex = /content:\s*`([^`]*)`/gs;
  
  content = content.replace(sectionRegex, (match, sectionContent) => {
    const words = sectionContent.split(/\s+/).filter(w => w.length > 0);
    if (words.length > 900) { // Target ~800-900 words per section to stay in 3000-3500 total
      const trimmed = words.slice(0, 900).join(' ');
      return `content: \`${trimmed}\``;
    }
    return match;
  });
  
  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log(`Trimmed: ${path.relative(process.cwd(), file)}`);
    totalTrimmed++;
  }
}

console.log(`\nTotal files trimmed: ${totalTrimmed}`);