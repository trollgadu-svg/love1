/**
 * LoveVerse Final SEO Update
 * Handles both patterns: `export const metadata: Metadata = {` and `export const metadata = {`
 * Adds OG images, Twitter cards, and canonical URLs
 */

const fs = require('fs');
const path = require('path');

const OG_IMAGES = {
  'about': '/og/about-og.jpg',
  'contact': '/og/contact-og.jpg',
  'faq': '/og/loveverse-og.jpg',
  'disclaimer': '/og/loveverse-og.jpg',
  'privacy-policy': '/og/loveverse-og.jpg',
  'terms-and-conditions': '/og/loveverse-og.jpg',
  'sitemap': '/og/loveverse-og.jpg',
  'gifts': '/og/home-og.jpg',
  'gifts/under-500': '/og/home-og.jpg',
  'gifts/under-1000': '/og/home-og.jpg',
  'gifts/under-2000': '/og/home-og.jpg',
  'gifts/under-5000': '/og/home-og.jpg',
  'gifts/under-10000': '/og/home-og.jpg',
  'gifts/gifts-for-husband': '/og/home-og.jpg',
  'gifts/gifts-for-wife': '/og/home-og.jpg',
  'gifts/romantic-surprise-box-ideas': '/og/home-og.jpg',
  'gifts/soulmate-gifts': '/og/home-og.jpg',
  'date-ideas': '/og/home-og.jpg',
  'date-ideas/bali': '/og/home-og.jpg',
  'date-ideas/bangalore': '/og/home-og.jpg',
  'date-ideas/delhi': '/og/home-og.jpg',
  'date-ideas/goa': '/og/home-og.jpg',
  'date-ideas/hyderabad': '/og/home-og.jpg',
  'date-ideas/mumbai': '/og/home-og.jpg',
  'date-ideas/paris': '/og/home-og.jpg',
  'date-ideas/santorini': '/og/home-og.jpg',
  'love-stories/college-love-stories': '/og/love-quotes.jpg',
  'love-stories/emotional-love-stories': '/og/love-quotes.jpg',
  'love-stories/heartbreak-stories': '/og/love-quotes.jpg',
  'love-stories/long-distance-love-stories': '/og/love-quotes.jpg',
  'love-stories/proposal-stories': '/og/love-quotes.jpg',
  'love-stories/real-love-stories': '/og/love-quotes.jpg',
  'love-stories/romantic-love-stories': '/og/love-quotes.jpg',
  'love-stories/soulmate-stories': '/og/love-quotes.jpg',
  'travel/honeymoon-destinations': '/og/honeymoon-destinations.jpg',
  'proposal-ideas': '/og/proposal-ideas.jpg',
  'proposal-ideas/adventure-proposals': '/og/romantic-proposals.jpg',
  'proposal-ideas/beach-proposals': '/og/beach-proposals.jpg',
  'proposal-ideas/destination-proposals': '/og/proposal-destinations.jpg',
  'proposal-ideas/romantic-proposals': '/og/romantic-proposals.jpg',
  'proposal-ideas/surprise-proposals': '/og/romantic-proposals.jpg',
  'share-your-story': '/og/loveverse-og.jpg',
  'contact-us-surprise': '/og/loveverse-og.jpg',
  'love-games/couple-quiz': '/og/home-og.jpg',
  'love-games/love-calculator': '/og/love-calculator.jpg',
  'love-games/love-challenge': '/og/home-og.jpg',
  'love-tools/love-bombing-test': '/og/relationship-compatibility-test.jpg',
  'love-tools/love-language-quiz': '/og/relationship-compatibility-test.jpg',
  'love-tools/red-flag-test': '/og/relationship-compatibility-test.jpg',
  'love-tools/relationship-compatibility-test': '/og/relationship-compatibility-test.jpg',
  'love-tools/soulmate-calculator': '/og/soulmate-calculator.jpg',
  'love-tools/zodiac-compatibility-calculator': '/og/zodiac-compatibility.jpg',
};

const PAGE_TITLES = {
  'love-stories/college-love-stories': 'College Love Stories',
  'love-stories/emotional-love-stories': 'Emotional Love Stories',
  'love-stories/heartbreak-stories': 'Heartbreak Stories',
  'love-stories/long-distance-love-stories': 'Long Distance Love Stories',
  'love-stories/proposal-stories': 'Proposal Stories',
  'love-stories/real-love-stories': 'Real Love Stories',
  'love-stories/romantic-love-stories': 'Romantic Love Stories',
  'love-stories/soulmate-stories': 'Soulmate Stories',
  'travel/honeymoon-destinations': 'Honeymoon Destinations',
  'date-ideas': 'Date Ideas',
  'date-ideas/bali': 'Bali Date Ideas',
  'date-ideas/paris': 'Paris Date Ideas',
  'date-ideas/santorini': 'Santorini Date Ideas',
  'love-games/couple-quiz': 'Couple Quiz',
  'love-games/love-calculator': 'Love Calculator',
  'love-games/love-challenge': 'Love Challenge',
  'love-tools/love-bombing-test': 'Love Bombing Test',
  'love-tools/love-language-quiz': 'Love Language Quiz',
  'love-tools/red-flag-test': 'Red Flag Test',
  'love-tools/relationship-compatibility-test': 'Relationship Compatibility Test',
  'love-tools/soulmate-calculator': 'Soulmate Calculator',
  'love-tools/zodiac-compatibility-calculator': 'Zodiac Compatibility Calculator',
};

const PAGE_DESCRIPTIONS = {
  'date-ideas': 'Discover 100+ romantic date ideas for couples including luxury dates, anniversary ideas, indoor date nights, outdoor adventures, beach dates, road trips and unforgettable experiences.',
  'date-ideas/bali': 'Explore the most romantic date ideas in Bali - from sunset dinners at Jimbaran Bay to temple visits in Ubud. Perfect for couples seeking tropical romance.',
  'date-ideas/paris': 'Discover the most romantic date ideas in Paris - from Eiffel Tower picnics to Seine river cruises. Create unforgettable memories in the City of Love.',
  'date-ideas/santorini': 'Explore romantic date ideas in Santorini - from sunset views in Oia to wine tasting at local vineyards. The ultimate Greek island romance.',
  'love-stories/college-love-stories': 'Read heartwarming college love stories that celebrate young romance and unforgettable campus memories. 150+ stories of youthful love.',
  'love-stories/emotional-love-stories': 'Discover deeply emotional love stories that touch the heart and celebrate the power of true love overcoming all obstacles.',
  'love-stories/heartbreak-stories': 'Read moving heartbreak and healing stories about love, loss, and finding the strength to love again. Real stories of resilience.',
  'love-stories/long-distance-love-stories': 'Explore inspiring long-distance love stories that prove love knows no distance. Real couples who made it work against all odds.',
  'love-stories/proposal-stories': 'Read beautiful proposal stories from real couples who found the perfect way to say forever. Get inspired for your own proposal.',
  'love-stories/real-love-stories': 'Discover authentic real love stories from couples around the world who found their happily ever after in the most unexpected ways.',
  'love-stories/romantic-love-stories': 'Read enchanting romantic love stories that celebrate the magic and beauty of true love. Perfect for hopeless romantics.',
  'love-stories/soulmate-stories': 'Explore soul-stirring soulmate stories about couples destined to find each other. Stories that prove some connections are written in the stars.',
  'travel/honeymoon-destinations': 'Explore the most magical honeymoon destinations for newlyweds. From tropical beaches to European cities, find your perfect romantic escape.',
  'love-games/couple-quiz': 'Take fun couple quizzes and love games together. Test your relationship knowledge and discover new things about each other.',
  'love-games/love-calculator': 'Calculate your love compatibility with our fun love calculator. Enter names and discover your love percentage score.',
  'love-games/love-challenge': 'Take on fun love challenges with your partner. Strengthen your relationship with exciting couple activities.',
  'love-tools/love-bombing-test': 'Take our love bombing test to identify signs of love bombing in relationships. Understand manipulative relationship patterns.',
  'love-tools/love-language-quiz': 'Discover your love language with our free quiz. Learn how you and your partner give and receive love best.',
  'love-tools/red-flag-test': 'Take our relationship red flag test to identify potential warning signs in your relationship. Build healthier connections.',
  'love-tools/relationship-compatibility-test': 'Test your relationship compatibility with our comprehensive quiz. Discover your strengths and areas for growth as a couple.',
  'love-tools/soulmate-calculator': 'Calculate your soulmate connection with our unique soulmate calculator. Discover the depth of your bond.',
  'love-tools/zodiac-compatibility-calculator': 'Find your perfect zodiac match with our astrology compatibility calculator. Discover love and relationship insights based on star signs.',
};

function getRoute(filePath) {
  return filePath.replace(/\\/g, '/').replace(/^.*\/src\/app\//, '').replace(/\/page\.tsx$/, '');
}

function fixPage(filePath) {
  const fullPath = path.join(__dirname, '..', filePath);
  if (!fs.existsSync(fullPath)) { console.log(`  NOT FOUND: ${filePath}`); return false; }
  
  let content = fs.readFileSync(fullPath, 'utf-8');
  const route = getRoute(filePath);
  const baseKey = route.replace(/\/page\/\d+$/, '');
  const ogImage = OG_IMAGES[route] || OG_IMAGES[baseKey] || '/og/loveverse-og.jpg';
  const canonical = `https://loveverse.com/${route}`;
  
  const hasOG = content.includes('openGraph:');
  const hasTwitter = content.includes('twitter:');
  const hasCanonical = content.includes('alternates:');
  
  if (hasOG && hasTwitter && hasCanonical) {
    console.log(`  ALREADY COMPLETE: ${filePath}`);
    return false;
  }
  
  // Find metadata object - try both patterns
  let metadataStart;
  let metadataStartStr;
  
  const pat1 = content.match(/export const metadata: Metadata = \{/);
  const pat2 = content.match(/export const metadata = \{/);
  
  if (pat1) {
    metadataStart = pat1;
    metadataStartStr = 'export const metadata: Metadata = {';
  } else if (pat2) {
    metadataStart = pat2;
    metadataStartStr = 'export const metadata = {';
  } else {
    // No metadata at all - add full block
    return addFullMetadata(content, filePath, route, ogImage, canonical);
  }
  
  // Find closing brace of metadata
  let braceCount = 0;
  let startIndex = metadataStart.index + metadataStart[0].length;
  let insertIndex = -1;
  
  for (let i = startIndex; i < content.length; i++) {
    if (content[i] === '{') braceCount++;
    else if (content[i] === '}') {
      if (braceCount === 0) { insertIndex = i; break; }
      braceCount--;
    }
  }
  
  if (insertIndex === -1) { console.log(`  PARSE ERROR: ${filePath}`); return false; }
  
  // Build additions
  let additions = '';
  if (!hasOG) {
    additions += `  openGraph: {\n`;
    additions += `    title: metadata.title,\n`;
    additions += `    description: metadata.description,\n`;
    additions += `    type: "website",\n`;
    additions += `    locale: "en_US",\n`;
    additions += `    siteName: "LoveVerse",\n`;
    additions += `    url: "${canonical}",\n`;
    additions += `    images: [{ url: "${ogImage}", width: 1200, height: 630, alt: "LoveVerse" }],\n`;
    additions += `  },`;
  }
  if (!hasTwitter) {
    if (additions) additions += '\n';
    additions += `  twitter: {\n`;
    additions += `    card: "summary_large_image",\n`;
    additions += `    title: metadata.title,\n`;
    additions += `    description: metadata.description,\n`;
    additions += `    images: ["${ogImage}"],\n`;
    additions += `  },`;
  }
  if (!hasCanonical) {
    if (additions) additions += '\n';
    additions += `  alternates: {\n`;
    additions += `    canonical: "${canonical}",\n`;
    additions += `  },`;
  }
  
  // If no additions needed (already complete after re-check)
  if (!additions) { console.log(`  ALREADY COMPLETE: ${filePath}`); return false; }
  
  content = content.substring(0, insertIndex) + '\n' + additions + '\n' + content.substring(insertIndex);
  fs.writeFileSync(fullPath, content, 'utf-8');
  console.log(`  UPDATED: ${filePath}`);
  return true;
}

function addFullMetadata(content, filePath, route, ogImage, canonical) {
  const parts = route.split('/');
  let pageTitle = PAGE_TITLES[route] || parts[parts.length-1].replace(/-/g,' ').replace(/\b\w/g,l=>l.toUpperCase());
  const desc = PAGE_DESCRIPTIONS[route] || `Explore ${pageTitle} on LoveVerse - your destination for romantic experiences and love inspiration.`;
  
  const metadataBlock = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "${pageTitle}",
  description: "${desc}",
  openGraph: {
    title: "${pageTitle}",
    description: "${desc}",
    type: "website",
    locale: "en_US",
    siteName: "LoveVerse",
    url: "${canonical}",
    images: [{ url: "${ogImage}", width: 1200, height: 630, alt: "${pageTitle}" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "${pageTitle}",
    description: "${desc}",
    images: ["${ogImage}"],
  },
  alternates: {
    canonical: "${canonical}",
  },
};

`;
  
  // Insert after "use client" or after imports/at top
  if (content.startsWith('"use client') || content.startsWith("'use client")) {
    const nl = content.indexOf('\n');
    content = content.substring(0, nl + 1) + metadataBlock + content.substring(nl + 1);
  } else {
    // Try to find a good insertion point
    const exportMatch = content.match(/export default function/);
    if (exportMatch) {
      let insertPos = 0;
      for (let i = exportMatch.index - 1; i >= 0; i--) {
        if (content[i] === '\n' && i + 1 < exportMatch.index) {
          insertPos = i + 1;
          break;
        }
      }
      content = content.substring(0, insertPos) + metadataBlock + content.substring(insertPos);
    } else {
      content = metadataBlock + content;
    }
  }
  
  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`  ADDED FULL: ${filePath}`);
  return true;
}

// Pages to fix
const pages = [
  'src/app/date-ideas/page.tsx',
  'src/app/date-ideas/bali/page.tsx',
  'src/app/date-ideas/paris/page.tsx',
  'src/app/date-ideas/santorini/page.tsx',
  'src/app/love-stories/college-love-stories/page.tsx',
  'src/app/love-stories/emotional-love-stories/page.tsx',
  'src/app/love-stories/heartbreak-stories/page.tsx',
  'src/app/love-stories/long-distance-love-stories/page.tsx',
  'src/app/love-stories/proposal-stories/page.tsx',
  'src/app/love-stories/real-love-stories/page.tsx',
  'src/app/love-stories/romantic-love-stories/page.tsx',
  'src/app/love-stories/soulmate-stories/page.tsx',
  'src/app/travel/honeymoon-destinations/page.tsx',
  'src/app/contact-us-surprise/page.tsx',
  'src/app/share-your-story/page.tsx',
  'src/app/proposal-ideas/page.tsx',
  'src/app/proposal-ideas/page/1/page.tsx',
  'src/app/proposal-ideas/page/2/page.tsx',
  'src/app/proposal-ideas/page/3/page.tsx',
];

console.log('\n=== FINAL SEO UPDATE PASS ===\n');
let count = 0;
let skip = 0;
for (const p of pages) {
  if (fixPage(p)) count++; else skip++;
}
console.log(`\nUpdated: ${count}, Skipped: ${skip}\n`);