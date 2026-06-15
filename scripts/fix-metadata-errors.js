const fs = require('fs');

const pages = [
  'src/app/love-tools/green-flag-test/page.tsx',
  'src/app/love-tools/love-bombing-test/page.tsx',
  'src/app/love-tools/love-language-quiz/page.tsx',
  'src/app/love-tools/red-flag-test/page.tsx',
  'src/app/love-tools/relationship-compatibility-test/page.tsx',
  'src/app/love-tools/soulmate-calculator/page.tsx',
  'src/app/love-tools/zodiac-compatibility-calculator/page.tsx'
];

for (const p of pages) {
  let content = fs.readFileSync(p, 'utf8');
  const lines = content.split('\n');
  const newLines = [];
  let skipMetadata = false;
  let inMetadata = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Skip import type { Metadata }
    if (line.includes('import type { Metadata } from')) {
      continue;
    }
    
    // Track and skip metadata export block
    if (line.includes('export const metadata: Metadata = {')) {
      inMetadata = true;
      continue;
    }
    if (inMetadata) {
      if (line.trim() === '};') {
        inMetadata = false;
        continue;
      }
      continue;
    }
    
    newLines.push(line);
  }

  // Clean up excess blank lines
  let result = newLines.join('\n');
  result = result.replace(/"use client";\n{3,}/g, '"use client";\n\n');
  
  fs.writeFileSync(p, result);
  console.log('Fixed: ' + p);
}
console.log('All done');