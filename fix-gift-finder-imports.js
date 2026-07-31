const fs = require('fs');

const pages = [
  'src/app/gifts/page.tsx',
  'src/app/gifts/apology-gifts/page.tsx',
  'src/app/gifts/birthday-gifts/page.tsx',
  'src/app/gifts/christmas-gifts/page.tsx',
  'src/app/gifts/experience-gifts-for-couples/page.tsx',
  'src/app/gifts/gifts-for-husband/page.tsx',
  'src/app/gifts/gifts-for-wife/page.tsx',
  'src/app/gifts/luxury-romantic-gifts/page.tsx',
  'src/app/gifts/personalized-romantic-gifts/page.tsx',
  'src/app/gifts/proposal-gifts/page.tsx',
  'src/app/gifts/romantic-surprise-box-ideas/page.tsx',
  'src/app/gifts/soulmate-gifts/page.tsx',
  'src/app/gifts/under-1000/page.tsx',
  'src/app/gifts/under-10000/page.tsx',
  'src/app/gifts/under-2000/page.tsx',
  'src/app/gifts/under-500/page.tsx',
  'src/app/gifts/under-5000/page.tsx',
  'src/app/gifts/valentines-day-gifts/page.tsx',
  'src/app/gifts/wedding-gifts/page.tsx',
];

for (const page of pages) {
  if (!fs.existsSync(page)) {
    console.log('NOT FOUND:', page);
    continue;
  }
  
  let content = fs.readFileSync(page, 'utf-8');
  
  // Skip if already has GiftFinderBanner
  if (content.includes('GiftFinderBanner')) {
    console.log('SKIP:', page);
    continue;
  }
  
  // Add the import line after the last import statement
  const lines = content.split('\n');
  let lastImportIndex = -1;
  
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim().startsWith('import ')) {
      lastImportIndex = i;
    }
  }
  
  if (lastImportIndex >= 0) {
    const importLine = lines[lastImportIndex];
    const newImportLine = "import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';";
    lines.splice(lastImportIndex + 1, 0, newImportLine);
    content = lines.join('\n');
    fs.writeFileSync(page, content, 'utf-8');
    console.log('OK:', page);
  } else {
    // No imports found, add at the top
    content = "import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';\n" + content;
    fs.writeFileSync(page, content, 'utf-8');
    console.log('OK (no existing imports):', page);
  }
}

console.log('\nDone! All imports added.');