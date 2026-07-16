/**
 * Fix fallback titles for pages where getSEOTitle(__filename) falls through to the default
 * 
 * These pages have metadata.title like:
 *   getSEOTitle(__filename) || "Current Fallback"
 * 
 * We update the fallback to better SEO-optimized titles.
 */

const fs = require('fs');
const path = require('path');

const fixes = {
  // ===== HIGH PRIORITY — Wrong/misleading fallbacks =====
  'src/app/about/page.tsx': {
    oldFallback: 'Romantic Love Stories | Forever Memories & Journeys | LoveVerse',
    newFallback: 'About LoveVerse | Our Mission to Help Couples Create Beautiful Memories',
  },
  'src/app/contact/page.tsx': {
    oldFallback: 'Contact Us | LoveVerse – Get In Touch & Support | LoveVerse',
    newFallback: 'Contact LoveVerse | Customer Support & Romantic Surprise Assistance',
  },
  'src/app/date-ideas/page.tsx': {
    oldFallback: '150+ Romantic Date Ideas For Couples (2026) | LoveVerse',
    newFallback: '150+ Romantic Date Ideas for Couples (2026) | LoveVerse',
  },
  'src/app/gifts/page.tsx': {
    oldFallback: 'Luxury Romantic Gifts (2026) | 101 Premium Ideas | LoveVerse',
    newFallback: '101 Romantic Gift Ideas for Couples (2026) | LoveVerse',
  },
  'src/app/gifts/under-500/page.tsx': {
    oldFallback: '35 Best Romantic Gifts Under ₹500 ($6) That Feel Luxury & Thoughtful (2026 Guide)',
    newFallback: 'Best Romantic Gifts Under ₹500 (2026) | LoveVerse',
  },
  'src/app/gifts/under-1000/page.tsx': {
    oldFallback: '35 Romantic Gifts Under ₹1,000 ($12) That Feel Premium and Thoughtful | LoveVerse',
    newFallback: 'Best Romantic Gifts Under ₹1,000 (2026) | LoveVerse',
  },
  'src/app/gifts/under-2000/page.tsx': {
    oldFallback: '35 Romantic Gifts Under ₹2,000 ($24) for Girlfriend & Boyfriend [2026]',
    newFallback: 'Best Romantic Gifts Under ₹2,000 (2026) | LoveVerse',
  },
  'src/app/gifts/under-5000/page.tsx': {
    oldFallback: "35+ Best Premium Gifts Under ₹5,000 ($60) (2026) | LoveVerse",
    newFallback: 'Best Premium Gifts Under ₹5,000 (2026) | LoveVerse',
  },
  'src/app/gifts/under-10000/page.tsx': {
    oldFallback: '35+ Ultimate Luxury Gifts Under ₹10,000 ($120) for Girlfriend & Boyfriend [2026]',
    newFallback: 'Best Luxury Gifts Under ₹10,000 (2026) | LoveVerse',
  },
  'src/app/gifts/valentines-day-gifts/page.tsx': {
    oldFallback: '101 Best Valentine\'s Day Gifts (2026): Romantic, Luxury & Personalized Ideas | LoveVerse',
    newFallback: '101 Best Valentine\'s Day Gifts for Couples (2026) | LoveVerse',
  },
  'src/app/gifts/romantic-surprise-box-ideas/page.tsx': {
    oldFallback: '101 Romantic Surprise Box Ideas (2026): DIY, Luxury & Personalized Gift Boxes | LoveVerse',
    newFallback: '101 Romantic Surprise Box Ideas for Couples (2026) | LoveVerse',
  },
  'src/app/relationship-advisor/page.tsx': {
    oldFallback: 'LoveVerse Relationship Advisor',
    newFallback: 'LoveVerse Relationship Advisor | Personalized Couples Guidance',
  },
  'src/app/travel/page.tsx': {
    oldFallback: 'Best Destination Proposal Ideas (2026) | Exotic Locations | LoveVerse',
    newFallback: 'Best Romantic Destinations & Honeymoon Guides for Couples (2026) | LoveVerse',
  },
  'src/app/travel/honeymoon-destinations/page.tsx': {
    oldFallback: 'Dream Honeymoon Destinations | LoveVerse',
    newFallback: 'Dream Honeymoon Destinations for Couples (2026) | LoveVerse',
  },
  'src/app/love-tools/page.tsx': {
    oldFallback: 'Free Compatibility Calculators | Relationship Tests | LoveVerse',
    newFallback: 'Love Tools (2026) - Free Relationship Tests, Quizzes & Calculators | LoveVerse',
  },
  'src/app/love-games/page.tsx': {
    oldFallback: '50+ Love Games for Couples (2026) | Free Quizzes & Challenges | LoveVerse',
    newFallback: 'Love Games for Couples (2026) - Free Online Romantic Games & Quizzes | LoveVerse',
  },
  'src/app/love-letter-generator/layout.tsx': {
    oldFallback: 'Love Letter Generator | Free Romantic Letters & Messages',
    newFallback: 'AI Love Letter Generator – Free Romantic Letter Writer (2026) | LoveVerse',
  },
  'src/app/love-letters/page.tsx': {
    oldFallback: 'The Ultimate Guide To Love Letters (2026) | Romantic Letter Examples, Templates & Messages',
    newFallback: 'Love Letters Guide (2026) - Examples, Templates & Romantic Messages | LoveVerse',
  },
  'src/app/share-your-story/page.tsx': {
    oldFallback: 'Romantic Love Stories | Forever Memories & Journeys | LoveVerse',
    newFallback: 'Share Your Love Story on LoveVerse | Couple Stories & Memories',
  },
  'src/app/couple-adventures/page.tsx': {
    oldFallback: 'Couple Adventures | LoveVerse',
    newFallback: 'Couple Adventures - Fun Games & Activities for Couples | LoveVerse',
  },
  'src/app/couple-adventures/date-roulette/page.tsx': {
    oldFallback: 'Date Roulette | LoveVerse',
    newFallback: 'Date Roulette - Fun Couples Game | LoveVerse',
  },
  'src/app/company/page.tsx': {
    oldFallback: 'Company | LoveVerse',
    newFallback: 'About LoveVerse Company | Our Story & Team',
  },
  'src/app/sitemap/page.tsx': {
    oldFallback: 'Sitemap | LoveVerse',
    newFallback: 'LoveVerse Sitemap | All Pages & Resources',
  },
  'src/app/love-letters/proposal-love-letters/page.tsx': {
    oldFallback: '75+ Proposal Love Letters & Romantic Proposal Messages (2026) | LoveVerse',
    newFallback: '75+ Proposal Love Letters & Romantic Messages (2026) | LoveVerse',
  },
  'src/app/love-letters/valentines-love-letters/page.tsx': {
    oldFallback: '100+ Valentine\'s Love Letters – Romantic Valentine Messages (2026) | LoveVerse',
    newFallback: '100+ Valentine\'s Love Letters for Couples (2026) | LoveVerse',
  },
};

let fixed = 0;
let skipped = 0;

for (const [filePath, { oldFallback, newFallback }] of Object.entries(fixes)) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Escape special regex characters in oldFallback
    const escapedOld = oldFallback.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    
    if (content.includes(oldFallback)) {
      content = content.replace(oldFallback, newFallback);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ FIXED: ${filePath}`);
      console.log(`   "${oldFallback}"`);
      console.log(`   → "${newFallback}"\n`);
      fixed++;
    } else {
      console.log(`⚠️ SKIPPED (not found): ${filePath}`);
      console.log(`   Looking for: "${oldFallback}"\n`);
      skipped++;
    }
  } catch (err) {
    console.log(`❌ ERROR: ${filePath} — ${err.message}\n`);
    skipped++;
  }
}

console.log('══════════════════════════════════════════════════');
console.log(`Fixed: ${fixed}`);
console.log(`Skipped: ${skipped}`);