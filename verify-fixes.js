const fs = require('fs');
const files = [
  'src/app/about/page.tsx',
  'src/app/contact/page.tsx', 
  'src/app/date-ideas/page.tsx',
  'src/app/gifts/page.tsx',
  'src/app/gifts/under-500/page.tsx',
  'src/app/gifts/under-1000/page.tsx',
  'src/app/gifts/under-2000/page.tsx',
  'src/app/gifts/under-5000/page.tsx',
  'src/app/gifts/under-10000/page.tsx',
  'src/app/gifts/valentines-day-gifts/page.tsx',
  'src/app/gifts/romantic-surprise-box-ideas/page.tsx',
  'src/app/travel/page.tsx',
  'src/app/travel/honeymoon-destinations/page.tsx',
  'src/app/love-tools/page.tsx',
  'src/app/love-games/page.tsx',
  'src/app/love-letter-generator/layout.tsx',
  'src/app/love-letters/page.tsx',
  'src/app/share-your-story/page.tsx',
  'src/app/couple-adventures/page.tsx',
  'src/app/couple-adventures/date-roulette/page.tsx',
  'src/app/company/page.tsx',
  'src/app/sitemap/page.tsx',
  'src/app/love-letters/proposal-love-letters/page.tsx',
  'src/app/love-letters/valentines-love-letters/page.tsx',
  'src/app/relationship-advisor/page.tsx',
];

files.forEach(f => {
  try {
    const c = fs.readFileSync(f, 'utf8');
    // Find the metadata title line
    const lines = c.split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes('title:') && (lines[i].includes('getSEOTitle') || lines[i].includes('"') || lines[i].includes("'"))) {
        console.log(f.split('/').pop() + ': ' + lines[i].trim());
        break;
      }
    }
  } catch(e) {
    console.log(f.split('/').pop() + ': ERROR ' + e.message);
  }
});