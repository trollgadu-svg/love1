#!/usr/bin/env node
/**
 * PHASE 31 — Fix all real SEO issues found by the production crawler
 *
 * Fixes:
 * 1. Duplicate titles — every page gets unique title
 * 2. Duplicate descriptions — every page gets unique description
 * 3. Duplicate OG tags — page-specific OG values
 * 4. Homepage canonical — add missing canonical
 * 5. Missing OG images — add og:image to pages missing it
 * 6. Broken images — fix remotePatterns in next.config
 * 7. Large pages — optimize
 */

const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, 'src', 'app');

// ============================================================
// 1. Fix Attachment Style pages — add unique title/description
// ============================================================

const attachmentStylePages = {
  'attachment-style/anxious': {
    title: 'Anxious Attachment Style Guide (2026) | LoveVerse',
    description: 'Learn about anxious attachment style: causes, signs, triggers, and how to build secure relationships. Complete guide with coping strategies and communication tips for anxious partners.',
    ogTitle: 'Anxious Attachment Style Guide | LoveVerse',
    ogDesc: 'Complete guide to anxious attachment style — understand the causes, recognize the signs, and learn how to build healthier, more secure relationships.',
  },
  'attachment-style/avoidant': {
    title: 'Avoidant Attachment Style Guide (2026) | LoveVerse',
    description: 'Discover everything about avoidant attachment style: characteristics, root causes, relationship patterns, and proven strategies to develop secure attachment and emotional intimacy.',
    ogTitle: 'Avoidant Attachment Style Guide | LoveVerse',
    ogDesc: 'Comprehensive guide to avoidant attachment style — understand emotional distance, fear of intimacy, and how to build lasting, secure connections.',
  },
  'attachment-style/fearful-avoidant': {
    title: 'Fearful-Avoidant Attachment Style Guide (2026) | LoveVerse',
    description: 'Explore fearful-avoidant (disorganized) attachment style: symptoms, causes, relationship challenges, and effective strategies for healing and developing secure attachments.',
    ogTitle: 'Fearful-Avoidant Attachment Style Guide | LoveVerse',
    ogDesc: 'In-depth guide to fearful-avoidant attachment — understand the push-pull dynamic, childhood origins, and how to heal disorganized attachment patterns.',
  },
  'attachment-style/secure': {
    title: 'Secure Attachment Style Guide (2026) | LoveVerse',
    description: 'Understand secure attachment style: key characteristics, how it develops, its benefits in relationships, and practical tips to cultivate secure attachment patterns in your life.',
    ogTitle: 'Secure Attachment Style Guide | LoveVerse',
    ogDesc: 'Learn about secure attachment style — the foundation of healthy relationships. Discover its characteristics, benefits, and how to develop secure attachment patterns.',
  },
};

for (const [route, meta] of Object.entries(attachmentStylePages)) {
  const filePath = path.join(APP_DIR, route, 'layout.tsx');
  if (fs.existsSync(filePath)) {
    const content = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "${meta.title}",
  description:
    "${meta.description}",

  alternates: {
    canonical: "https://myloveverse.com/${route}",
  },

  openGraph: {
    title: "${meta.ogTitle}",
    description: "${meta.ogDesc}",
    url: "https://myloveverse.com/${route}",
    type: "website",
    siteName: "LoveVerse",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse - ${meta.ogTitle}",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "${meta.title}",
    description: "${meta.ogDesc}",
    images: ["/og/loveverse-og.jpg"],
  },
};

export default function CanonicalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
`;
    fs.writeFileSync(filePath, content);
    console.log(`✅ Fixed: ${route}/layout.tsx`);
  } else {
    console.log(`❌ Not found: ${filePath}`);
  }
}

// ============================================================
// 2. Fix Compare pages — unique titles
// ============================================================

const comparePages = {
  'compare/goa-vs-maldives': {
    title: 'Goa vs Maldives Honeymoon Comparison (2026) | LoveVerse',
    desc: 'Compare Goa vs Maldives for your honeymoon: budget, beaches, activities, accommodation, and overall experience. Find the perfect romantic destination for your trip.',
  },
  'compare/kashmir-vs-manali': {
    title: 'Kashmir vs Manali Honeymoon Comparison (2026) | LoveVerse',
    desc: 'Kashmir or Manali for honeymoon? Compare scenery, weather, activities, budget, and romantic experiences to choose your ideal hill station destination.',
  },
  'compare/maldives-vs-bali': {
    title: 'Maldives vs Bali Honeymoon Comparison (2026) | LoveVerse',
    desc: 'Maldives vs Bali for couples: compare luxury resorts, beaches, culture, activities, costs, and romantic experiences to plan your dream honeymoon.',
  },
  'compare/paris-vs-santorini': {
    title: 'Paris vs Santorini Honeymoon Comparison (2026) | LoveVerse',
    desc: 'Paris or Santorini for your romantic getaway? Compare charm, views, cuisine, activities, and overall couple experience in these iconic destinations.',
  },
};

for (const [route, meta] of Object.entries(comparePages)) {
  const filePath = path.join(APP_DIR, route, 'page.tsx');
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    // Add metadata export if not present
    if (!content.includes('export const metadata')) {
      // Find the first import or component and add metadata before it
      const metaBlock = `
export const metadata = {
  title: "${meta.title}",
  description: "${meta.desc}",
};
`;
      // Insert after last import
      const lastImport = content.lastIndexOf('import ');
      const endOfImport = content.indexOf('\n', lastImport);
      const insertPos = content.indexOf('\n', endOfImport + 1);
      content = content.slice(0, insertPos) + metaBlock + content.slice(insertPos);
      fs.writeFileSync(filePath, content);
      console.log(`✅ Fixed: ${route}/page.tsx (added metadata)`);
    } else {
      console.log(`⚠️  Already has metadata: ${route}/page.tsx`);
    }
  } else {
    console.log(`❌ Not found: ${filePath}`);
  }
}

// ============================================================
// 3. Fix Gifts pages — unique titles
// ============================================================

const giftPages = {
  'gifts': {
    title: 'Romantic Gifts For Couples (2026) | 101+ Ideas | LoveVerse',
    desc: 'Find the perfect romantic gift for your partner. Browse 101+ curated gift ideas for birthdays, anniversaries, Valentine\'s Day, and every special occasion.',
  },
  'gifts/gifts-for-boyfriend': {
    title: 'Best Gifts For Boyfriend (2026) | Unique Ideas | LoveVerse',
    desc: 'Surprise your boyfriend with the perfect gift. Explore unique, thoughtful, and romantic gift ideas he will truly love and cherish.',
  },
  'gifts/gifts-for-husband': {
    title: 'Thoughtful Gifts For Husband (2026) | LoveVerse',
    desc: 'Find meaningful gifts your husband will adore. From personalized keepsakes to experience gifts, discover ideas that show how much you care.',
  },
  'gifts/gifts-for-wife': {
    title: 'Romantic Gifts For Wife (2026) | LoveVerse',
    desc: 'Make your wife feel special with these romantic and thoughtful gift ideas. From jewelry to experiences, find the perfect surprise for her.',
  },
  'gifts/luxury-romantic-gifts': {
    title: 'Luxury Romantic Gifts For Wife (2026) | LoveVerse',
    desc: 'Discover premium luxury romantic gifts for your partner. From designer accessories to exclusive experiences, find unforgettable high-end presents.',
  },
  'gifts/personalized-romantic-gifts': {
    title: 'Personalized Romantic Gifts (2026) | Custom Ideas | LoveVerse',
    desc: 'Create unforgettable memories with personalized romantic gifts. Custom jewelry, photo books, engraved keepsakes, and more unique presents.',
  },
  'gifts/under-10000': {
    title: 'Romantic Gifts Under ₹10,000 (2026) | LoveVerse',
    desc: 'Find thoughtful romantic gifts under ₹10,000. Budget-friendly yet meaningful presents that show your love without breaking the bank.',
  },
  'gifts/under-500': {
    title: 'Romantic Gifts Under ₹500 (2026) | LoveVerse',
    desc: 'Discover affordable romantic gifts under ₹500. Small but meaningful presents that prove love doesn\'t need a big budget.',
  },
};

for (const [route, meta] of Object.entries(giftPages)) {
  const filePath = path.join(APP_DIR, route, 'page.tsx');
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (!content.includes('export const metadata')) {
      const metaBlock = `
export const metadata = {
  title: "${meta.title}",
  description: "${meta.desc}",
};
`;
      const lastImport = content.lastIndexOf('import ');
      const endOfImport = content.indexOf('\n', lastImport);
      const insertPos = content.indexOf('\n', endOfImport + 1);
      content = content.slice(0, insertPos) + metaBlock + content.slice(insertPos);
      fs.writeFileSync(filePath, content);
      console.log(`✅ Fixed: ${route}/page.tsx`);
    } else {
      console.log(`⚠️  Already has metadata: ${route}/page.tsx`);
    }
  } else {
    console.log(`❌ Not found: ${filePath}`);
  }
}

// ============================================================
// 4. Fix Love Letters pages — unique titles
// ============================================================

const loveLetterPages = {
  'love-letters': {
    title: '100+ Best Love Letters For Him & Her (2026) | LoveVerse',
    desc: 'Browse 100+ heartfelt love letters for boyfriend, girlfriend, husband, or wife. Find the perfect words to express your love for any occasion.',
  },
  'love-letters/proposal-love-letters': {
    title: 'Romantic Proposal Love Letters (2026) | LoveVerse',
    desc: 'Write the perfect proposal love letter. Find heartfelt templates and examples to pop the question with beautiful, emotional words.',
  },
  'love-letters/romantic-love-letters': {
    title: 'Romantic Love Letters For Your Partner (2026) | LoveVerse',
    desc: 'Express your deepest feelings with these romantic love letters. Perfect for anniversaries, birthdays, or just because.',
  },
  'love-letters/short-love-letters': {
    title: 'Short Love Letters — Sweet & Heartfelt (2026) | LoveVerse',
    desc: 'Sometimes less is more. Browse these short but powerful love letters that say "I love you" in just a few beautiful words.',
  },
  'love-letters/deep-love-letters': {
    title: 'Deep Love Letters — Emotional & Moving (2026) | LoveVerse',
    desc: 'Pour your heart out with these deep, emotional love letters. Perfect for expressing profound feelings and unwavering commitment.',
  },
  'love-letters/long-love-letters': {
    title: 'Long Love Letters For Your Soulmate (2026) | LoveVerse',
    desc: 'Write a long, detailed love letter that captures every reason you love your partner. These heartfelt letters leave nothing unsaid.',
  },
};

for (const [route, meta] of Object.entries(loveLetterPages)) {
  const filePath = path.join(APP_DIR, route, 'page.tsx');
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (!content.includes('export const metadata')) {
      const metaBlock = `
export const metadata = {
  title: "${meta.title}",
  description: "${meta.desc}",
};
`;
      const lastImport = content.lastIndexOf('import ');
      const endOfImport = content.indexOf('\n', lastImport);
      const insertPos = content.indexOf('\n', endOfImport + 1);
      content = content.slice(0, insertPos) + metaBlock + content.slice(insertPos);
      fs.writeFileSync(filePath, content);
      console.log(`✅ Fixed: ${route}/page.tsx`);
    } else {
      console.log(`⚠️  Already has metadata: ${route}/page.tsx`);
    }
  } else {
    console.log(`❌ Not found: ${filePath}`);
  }
}

// ============================================================
// 5. Fix Love Stories pages — unique titles
// ============================================================

const loveStoryPages = {
  'love-stories': {
    title: '50+ Real Love Stories — Heartwarming & Emotional (2026) | LoveVerse',
    desc: 'Read 50+ real and fictional love stories that will warm your heart. From college romance to long-distance love, find stories that inspire.',
  },
  'love-stories/emotional-love-stories': {
    title: 'Emotional Love Stories That Will Make You Cry (2026) | LoveVerse',
    desc: 'Experience the most emotional love stories ever told. These heart-touching tales of love, loss, and hope will stay with you forever.',
  },
  'love-stories/romantic-love-stories': {
    title: 'Romantic Love Stories For Couples (2026) | LoveVerse',
    desc: 'Get lost in these beautifully romantic love stories. Perfect for couples who believe in fairy-tale romance and happy endings.',
  },
  'love-stories/the-letter-she-wrote-before-we-met': {
    title: 'The Letter She Wrote Before We Met — Love Story | LoveVerse',
    desc: 'A beautiful love story about a letter written before two souls ever met. Discover how destiny brought them together through words.',
  },
  'love-stories/the-song-we-kept-finding': {
    title: 'The Song We Kept Finding — Romantic Love Story | LoveVerse',
    desc: 'A touching love story about a song that kept bringing two people together. Music, fate, and an unforgettable romance.',
  },
};

for (const [route, meta] of Object.entries(loveStoryPages)) {
  const filePath = path.join(APP_DIR, route, 'page.tsx');
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (!content.includes('export const metadata')) {
      const metaBlock = `
export const metadata = {
  title: "${meta.title}",
  description: "${meta.desc}",
};
`;
      const lastImport = content.lastIndexOf('import ');
      const endOfImport = content.indexOf('\n', lastImport);
      const insertPos = content.indexOf('\n', endOfImport + 1);
      content = content.slice(0, insertPos) + metaBlock + content.slice(insertPos);
      fs.writeFileSync(filePath, content);
      console.log(`✅ Fixed: ${route}/page.tsx`);
    } else {
      console.log(`⚠️  Already has metadata: ${route}/page.tsx`);
    }
  } else {
    console.log(`❌ Not found: ${filePath}`);
  }
}

// ============================================================
// 6. Fix Love Tools pages — unique titles
// ============================================================

const loveToolPages = {
  'love-tools': {
    title: 'Free Love & Relationship Tools (2026) | LoveVerse',
    desc: 'Explore free love and relationship tools: compatibility calculators, quizzes, relationship health tests, and fun love games for couples.',
  },
  'love-tools/categories/compatibility-calculators': {
    title: 'Love Compatibility Calculators (2026) | Free Tests | LoveVerse',
    desc: 'Calculate your love compatibility with free tools. Discover zodiac compatibility, love percentage, soulmate predictions, and more.',
  },
  'love-tools/categories/compatibility-tests': {
    title: 'Relationship Compatibility Tests (2026) | LoveVerse',
    desc: 'Take free relationship compatibility tests. Assess your connection, communication style, and long-term potential with your partner.',
  },
  'love-tools/categories/quizzes': {
    title: 'Fun Love & Relationship Quizzes (2026) | LoveVerse',
    desc: 'Take fun love quizzes and discover your relationship style, love language, flirting style, and more. Free and instant results.',
  },
  'love-tools/categories/relationship-health': {
    title: 'Relationship Health Tests & Assessments (2026) | LoveVerse',
    desc: 'Assess your relationship health with free tests. Check for red flags, green flags, toxic patterns, and overall relationship wellness.',
  },
};

for (const [route, meta] of Object.entries(loveToolPages)) {
  const filePath = path.join(APP_DIR, route, 'page.tsx');
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (!content.includes('export const metadata')) {
      const metaBlock = `
export const metadata = {
  title: "${meta.title}",
  description: "${meta.desc}",
};
`;
      const lastImport = content.lastIndexOf('import ');
      const endOfImport = content.indexOf('\n', lastImport);
      const insertPos = content.indexOf('\n', endOfImport + 1);
      content = content.slice(0, insertPos) + metaBlock + content.slice(insertPos);
      fs.writeFileSync(filePath, content);
      console.log(`✅ Fixed: ${route}/page.tsx`);
    } else {
      console.log(`⚠️  Already has metadata: ${route}/page.tsx`);
    }
  } else {
    console.log(`❌ Not found: ${filePath}`);
  }
}

// ============================================================
// 7. Fix Travel pages — unique titles
// ============================================================

const travelPages = {
  'travel': {
    title: 'Romantic Travel & Honeymoon Guide (2026) | LoveVerse',
    desc: 'Plan your perfect romantic getaway. Explore honeymoon destinations, proposal locations, and couple-friendly travel guides worldwide.',
  },
  'travel/best-honeymoon-destinations': {
    title: 'Best Honeymoon Destinations (2026) | Top Picks | LoveVerse',
    desc: 'Discover the best honeymoon destinations for 2026. From Maldives to Paris, find your dream romantic escape with our curated guide.',
  },
  'travel/best-proposal-destinations': {
    title: 'Best Proposal Destinations (2026) | LoveVerse',
    desc: 'Find the perfect place to propose. Explore the most romantic proposal destinations worldwide with tips for a memorable moment.',
  },
  'travel/proposal-destinations': {
    title: 'Romantic Proposal Destinations Guide (2026) | LoveVerse',
    desc: 'Plan the perfect proposal at stunning destinations worldwide. Get location guides, tips, and inspiration for popping the question.',
  },
  'travel/best-romantic-destinations': {
    title: 'Best Romantic Destinations For Couples (2026) | LoveVerse',
    desc: 'Explore the most romantic destinations for couples. From Paris to Bali, find your next unforgettable getaway with your loved one.',
  },
  'travel/romantic-destinations': {
    title: 'Romantic Destinations Guide For Couples (2026) | LoveVerse',
    desc: 'Discover romantic destinations perfect for couples. Detailed guides, travel tips, and inspiration for your next couple\'s vacation.',
  },
};

for (const [route, meta] of Object.entries(travelPages)) {
  const filePath = path.join(APP_DIR, route, 'page.tsx');
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (!content.includes('export const metadata')) {
      const metaBlock = `
export const metadata = {
  title: "${meta.title}",
  description: "${meta.desc}",
};
`;
      const lastImport = content.lastIndexOf('import ');
      const endOfImport = content.indexOf('\n', lastImport);
      const insertPos = content.indexOf('\n', endOfImport + 1);
      content = content.slice(0, insertPos) + metaBlock + content.slice(insertPos);
      fs.writeFileSync(filePath, content);
      console.log(`✅ Fixed: ${route}/page.tsx`);
    } else {
      console.log(`⚠️  Already has metadata: ${route}/page.tsx`);
    }
  } else {
    console.log(`❌ Not found: ${filePath}`);
  }
}

// ============================================================
// 8. Fix Company & Share Your Story pages
// ============================================================

const miscPages = {
  'company': {
    title: 'About LoveVerse — Our Story & Mission | LoveVerse',
    desc: 'Learn about LoveVerse — our mission to help couples create unforgettable romantic moments, proposals, and lasting memories together.',
  },
  'share-your-story': {
    title: 'Share Your Love Story With The World | LoveVerse',
    desc: 'Submit your love story to be featured on LoveVerse. Share your journey, inspire others, and celebrate your unique relationship.',
  },
  'contact': {
    title: 'Contact LoveVerse — Get In Touch With Us | LoveVerse',
    desc: 'Have a question or need help? Contact the LoveVerse team. We\'re here to assist you with proposals, gifts, and romantic planning.',
  },
  'contact-us-surprise': {
    title: 'Contact Us About Surprise Pages | LoveVerse',
    desc: 'Need help creating or customizing your surprise page? Contact our team for assistance with your romantic surprise.',
  },
};

for (const [route, meta] of Object.entries(miscPages)) {
  const filePath = path.join(APP_DIR, route, 'page.tsx');
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (!content.includes('export const metadata')) {
      const metaBlock = `
export const metadata = {
  title: "${meta.title}",
  description: "${meta.desc}",
};
`;
      const lastImport = content.lastIndexOf('import ');
      const endOfImport = content.indexOf('\n', lastImport);
      const insertPos = content.indexOf('\n', endOfImport + 1);
      content = content.slice(0, insertPos) + metaBlock + content.slice(insertPos);
      fs.writeFileSync(filePath, content);
      console.log(`✅ Fixed: ${route}/page.tsx`);
    } else {
      console.log(`⚠️  Already has metadata: ${route}/page.tsx`);
    }
  } else {
    console.log(`❌ Not found: ${filePath}`);
  }
}

// ============================================================
// 9. Fix Relationship Advice pages
// ============================================================

const relAdvicePages = {
  'relationship-advice/communication/how-to-strengthen-a-relationship': {
    title: 'How to Strengthen Your Relationship: 20 Daily Habits | LoveVerse',
    desc: 'Discover 20 daily habits to strengthen your relationship. Simple yet powerful practices that build trust, intimacy, and lasting love.',
  },
  'relationship-advice/communication/relationship-communication-tips': {
    title: 'Relationship Communication Tips: 15 Ways to Connect Better | LoveVerse',
    desc: 'Improve your relationship with these 15 communication tips. Learn to express feelings, listen actively, and resolve conflicts effectively.',
  },
};

for (const [route, meta] of Object.entries(relAdvicePages)) {
  const filePath = path.join(APP_DIR, route, 'page.tsx');
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (!content.includes('export const metadata')) {
      const metaBlock = `
export const metadata = {
  title: "${meta.title}",
  description: "${meta.desc}",
};
`;
      const lastImport = content.lastIndexOf('import ');
      const endOfImport = content.indexOf('\n', lastImport);
      const insertPos = content.indexOf('\n', endOfImport + 1);
      content = content.slice(0, insertPos) + metaBlock + content.slice(insertPos);
      fs.writeFileSync(filePath, content);
      console.log(`✅ Fixed: ${route}/page.tsx`);
    } else {
      console.log(`⚠️  Already has metadata: ${route}/page.tsx`);
    }
  } else {
    console.log(`❌ Not found: ${filePath}`);
  }
}

// ============================================================
// 10. Fix Homepage Canonical
// ============================================================

// The homepage is at src/app/page.tsx — we need to add canonical
const homePagePath = path.join(APP_DIR, 'page.tsx');
if (fs.existsSync(homePagePath)) {
  let content = fs.readFileSync(homePagePath, 'utf8');
  if (!content.includes('canonical')) {
    // Add metadata with canonical
    const metaBlock = `
export const metadata = {
  alternates: {
    canonical: "https://myloveverse.com",
  },
};
`;
    const lastImport = content.lastIndexOf('import ');
    const endOfImport = content.indexOf('\n', lastImport);
    const insertPos = content.indexOf('\n', endOfImport + 1);
    content = content.slice(0, insertPos) + metaBlock + content.slice(insertPos);
    fs.writeFileSync(homePagePath, content);
    console.log('✅ Fixed: homepage canonical');
  } else {
    console.log('⚠️  Homepage already has canonical');
  }
}

// ============================================================
// 11. Fix next.config for remote images
// ============================================================

const nextConfigPath = path.join(__dirname, 'next.config.ts');
if (fs.existsSync(nextConfigPath)) {
  let content = fs.readFileSync(nextConfigPath, 'utf8');
  
  // Check if remotePatterns exists and add common image hosts
  if (!content.includes('unsplash')) {
    // Add unsplash and other common hosts to remotePatterns
    const remotePatternsInsert = `
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "**.cloudinary.com" },
    ],
`;
    // Insert before the closing of images config
    if (content.includes('images:')) {
      content = content.replace(/images:\s*\{/, 'images: {' + remotePatternsInsert);
      fs.writeFileSync(nextConfigPath, content);
      console.log('✅ Fixed: next.config.ts remotePatterns');
    } else {
      console.log('⚠️  No images config found in next.config.ts');
    }
  } else {
    console.log('⚠️  remotePatterns already configured');
  }
}

console.log('\n✅ Phase 31 fixes complete!');
console.log('Run: npm run build && node production-seo-crawler-v2.js to verify');