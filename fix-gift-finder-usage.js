const fs = require('fs');

// Pages that already have GiftFinderBanner usage
const alreadyDone = [
  'src/app/gifts/gifts-for-girlfriend/page.tsx',
  'src/app/gifts/gifts-for-boyfriend/page.tsx',
  'src/app/gifts/long-distance-gifts/page.tsx',
  'src/app/gifts/anniversary-gifts/page.tsx',
];

const pages = [
  { path: 'src/app/gifts/page.tsx', heading: 'Can\'t Decide?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect romantic gift based on budget, personality, occasion, and relationship stage.' },
  { path: 'src/app/gifts/gifts-for-husband/page.tsx', heading: 'Still Not Sure What to Get Him?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift for your husband based on his personality, your budget, and the occasion.' },
  { path: 'src/app/gifts/gifts-for-wife/page.tsx', heading: 'Still Not Sure What to Get Her?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift for your wife based on her personality, your budget, and the occasion.' },
  { path: 'src/app/gifts/luxury-romantic-gifts/page.tsx', heading: 'Still Not Sure?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect luxury gift based on budget, personality, occasion, and relationship stage.' },
  { path: 'src/app/gifts/proposal-gifts/page.tsx', heading: 'Still Planning?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect proposal gift based on your relationship stage, personality, and budget.' },
  { path: 'src/app/gifts/apology-gifts/page.tsx', heading: 'Still Not Sure?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with a thoughtful apology gift based on the situation, your relationship stage, and budget.' },
  { path: 'src/app/gifts/personalized-romantic-gifts/page.tsx', heading: 'Still Not Sure?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect personalized gift based on personality, budget, occasion, and relationship stage.' },
  { path: 'src/app/gifts/soulmate-gifts/page.tsx', heading: 'Still Searching?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect soulmate gift based on personality, budget, and your relationship stage.' },
  { path: 'src/app/gifts/romantic-surprise-box-ideas/page.tsx', heading: 'Still Not Sure?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect surprise box idea based on personality, budget, and occasion.' },
  { path: 'src/app/gifts/birthday-gifts/page.tsx', heading: 'Still Not Sure What to Get?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect birthday gift based on personality, budget, and relationship stage.' },
  { path: 'src/app/gifts/christmas-gifts/page.tsx', heading: 'Still Not Sure?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect Christmas gift based on budget, personality, and relationship stage.' },
  { path: 'src/app/gifts/valentines-day-gifts/page.tsx', heading: 'Still Not Sure?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect Valentine\'s Day gift based on personality, budget, and relationship stage.' },
  { path: 'src/app/gifts/experience-gifts-for-couples/page.tsx', heading: 'Still Not Sure?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect experience gift based on your relationship stage, personality, and budget.' },
  { path: 'src/app/gifts/wedding-gifts/page.tsx', heading: 'Still Not Sure?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect wedding gift based on budget, relationship stage, and the couple\'s personality.' },
  { path: 'src/app/gifts/under-500/page.tsx', heading: 'Still Not Sure?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift under ₹500 based on personality, occasion, and relationship stage.' },
  { path: 'src/app/gifts/under-1000/page.tsx', heading: 'Still Not Sure?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift under ₹1,000 based on personality, occasion, and relationship stage.' },
  { path: 'src/app/gifts/under-2000/page.tsx', heading: 'Still Not Sure?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift under ₹2,000 based on personality, occasion, and relationship stage.' },
  { path: 'src/app/gifts/under-5000/page.tsx', heading: 'Still Not Sure?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift under ₹5,000 based on personality, occasion, and relationship stage.' },
  { path: 'src/app/gifts/under-10000/page.tsx', heading: 'Still Not Sure?', desc: 'Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift under ₹10,000 based on personality, occasion, and relationship stage.' },
];

for (const { path, heading, desc } of pages) {
  if (!fs.existsSync(path)) {
    console.log('NOT FOUND:', path);
    continue;
  }
  if (alreadyDone.includes(path)) {
    console.log('ALREADY DONE:', path);
    continue;
  }
  
  let content = fs.readFileSync(path, 'utf-8');
  
  if (!content.includes('GiftFinderBanner')) {
    console.log('MISSING IMPORT:', path);
    continue;
  }
  
  if (content.includes('<GiftFinderBanner')) {
    console.log('SKIP (already used):', path);
    continue;
  }
  
  // Insert before </main> tag
  const bannerJSX = `\n      {/* ═══ GIFT FINDER ═══ */}\n      <GiftFinderBanner heading="${heading}" description="${desc}" />\n`;
  
  content = content.replace('</main>', bannerJSX + '    </main>');
  
  fs.writeFileSync(path, content, 'utf-8');
  console.log('OK:', path);
}

console.log('\nDone!');