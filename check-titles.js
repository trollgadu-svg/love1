const fs = require('fs');
const pages = [
  'src/app/gifts/page.tsx',
  'src/app/gifts/gifts-for-boyfriend/page.tsx',
  'src/app/gifts/gifts-for-husband/page.tsx',
  'src/app/gifts/gifts-for-wife/page.tsx',
  'src/app/gifts/luxury-romantic-gifts/page.tsx',
  'src/app/gifts/personalized-romantic-gifts/page.tsx',
  'src/app/gifts/under-10000/page.tsx',
  'src/app/gifts/under-500/page.tsx',
  'src/app/love-letters/page.tsx',
  'src/app/love-letters/proposal-love-letters/page.tsx',
  'src/app/love-letters/romantic-love-letters/page.tsx',
  'src/app/love-letters/short-love-letters/page.tsx',
  'src/app/love-letters/deep-love-letters/page.tsx',
  'src/app/love-letters/long-love-letters/page.tsx',
  'src/app/love-stories/page.tsx',
  'src/app/love-stories/emotional-love-stories/page.tsx',
  'src/app/love-stories/romantic-love-stories/page.tsx',
  'src/app/love-tools/page.tsx',
  'src/app/love-tools/categories/compatibility-calculators/page.tsx',
  'src/app/love-tools/categories/compatibility-tests/page.tsx',
  'src/app/love-tools/categories/quizzes/page.tsx',
  'src/app/love-tools/categories/relationship-health/page.tsx',
  'src/app/travel/page.tsx',
  'src/app/travel/best-honeymoon-destinations/page.tsx',
  'src/app/travel/best-proposal-destinations/page.tsx',
  'src/app/travel/proposal-destinations/page.tsx',
  'src/app/travel/best-romantic-destinations/page.tsx',
  'src/app/travel/romantic-destinations/page.tsx',
  'src/app/company/page.tsx',
  'src/app/share-your-story/page.tsx',
  'src/app/contact/page.tsx',
  'src/app/contact-us-surprise/page.tsx',
  'src/app/compare/goa-vs-maldives/page.tsx',
  'src/app/compare/kashmir-vs-manali/page.tsx',
  'src/app/compare/maldives-vs-bali/page.tsx',
  'src/app/compare/paris-vs-santorini/page.tsx',
];
pages.forEach(p => {
  if (fs.existsSync(p)) {
    const c = fs.readFileSync(p, 'utf8');
    const t = c.match(/title:\s*['"]([^'"]+)['"]/);
    const d = c.match(/description:\s*['"]([^'"]{0,80})/);
    console.log(p + ' | title: ' + (t ? t[1].substring(0, 80) : 'NONE') + ' | desc: ' + (d ? d[1].substring(0, 80) : 'NONE'));
  } else {
    console.log(p + ' | MISSING');
  }
});