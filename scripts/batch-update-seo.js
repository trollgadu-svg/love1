/**
 * LoveVerse Batch SEO Update Script
 * Adds OG images, Twitter cards, and canonical URLs to all pages
 */

const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, '..', 'src', 'app');

// OG image mapping - path prefix to OG image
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
  'date-ideas/paris': '/og/home-og.jpg',
  'date-ideas/santorini': '/og/home-og.jpg',
  'love-stories/college-love-stories': '/og/loveverse-og.jpg',
  'love-stories/emotional-love-stories': '/og/loveverse-og.jpg',
  'love-stories/heartbreak-stories': '/og/loveverse-og.jpg',
  'love-stories/long-distance-love-stories': '/og/loveverse-og.jpg',
  'love-stories/proposal-stories': '/og/loveverse-og.jpg',
  'love-stories/real-love-stories': '/og/loveverse-og.jpg',
  'love-stories/romantic-love-stories': '/og/loveverse-og.jpg',
  'love-stories/soulmate-stories': '/og/loveverse-og.jpg',
  'travel/honeymoon-destinations': '/og/honeymoon-destinations.jpg',
  'proposal-ideas': '/og/proposal-ideas.jpg',
  'proposal-ideas/adventure-proposals': '/og/romantic-proposals.jpg',
  'proposal-ideas/beach-proposals': '/og/beach-proposals.jpg',
  'proposal-ideas/destination-proposals': '/og/proposal-destinations.jpg',
  'proposal-ideas/romantic-proposals': '/og/romantic-proposals.jpg',
  'proposal-ideas/surprise-proposals': '/og/romantic-proposals.jpg',
  'share-your-story': '/og/loveverse-og.jpg',
  'contact-us-surprise': '/og/loveverse-og.jpg',
};

// Title descriptions to extract from file or fallback
const PAGE_DESCRIPTIONS = {
  'about': 'Discover the story behind LoveVerse, a premium platform for creating unforgettable romantic moments, proposals, and memories.',
  'contact': 'Get in touch with LoveVerse for questions, feedback, partnerships, or support. We typically respond within 1-2 hours.',
  'faq': 'Find answers to frequently asked questions about LoveVerse, including proposals, love letters, surprises, and romantic experiences.',
  'disclaimer': 'LoveVerse disclaimer and legal information regarding our romantic proposal ideas, love quotes, and relationship content.',
  'privacy-policy': 'LoveVerse privacy policy explaining how we collect, use, and protect your personal information.',
  'terms-and-conditions': 'LoveVerse terms and conditions governing the use of our romantic proposal and relationship platform.',
  'sitemap': 'Browse the complete LoveVerse sitemap to explore romantic proposals, love quotes, date ideas, gifts, and travel destinations.',
  'gifts': 'Discover the perfect romantic gift for your loved one from our curated collection of thoughtful presents.',
  'gifts/under-500': 'Find romantic gifts under $500. Thoughtful presents for your loved one without breaking the bank.',
  'gifts/under-1000': 'Discover premium romantic gifts under $1000. Thoughtful presents for every budget.',
  'gifts/under-2000': 'Explore luxury romantic gifts under $2000. Premium presents for your special someone.',
  'gifts/under-5000': 'Discover exquisite romantic gifts under $5000. Luxury presents for unforgettable moments.',
  'gifts/under-10000': 'Explore ultra-luxury romantic gifts under $10000. The ultimate expression of love.',
  'gifts/gifts-for-husband': 'Find the perfect gift for your husband. Thoughtful presents to show your love and appreciation.',
  'gifts/gifts-for-wife': 'Discover romantic gifts for your wife. Thoughtful presents to make her feel special.',
  'gifts/romantic-surprise-box-ideas': 'Explore creative romantic surprise box ideas to delight your partner with thoughtful curated gifts.',
  'gifts/soulmate-gifts': 'Find meaningful gifts for your soulmate that celebrate your unique connection and love.',
  'date-ideas': 'Discover creative and romantic date ideas for couples. From intimate dinners to adventurous outings.',
  'date-ideas/bali': 'Explore the most romantic things to do in Bali for couples. From sunset dinners to temple visits.',
  'date-ideas/paris': 'Discover the most romantic date ideas in Paris. From Eiffel Tower picnics to Seine river cruises.',
  'date-ideas/santorini': 'Explore romantic date ideas in Santorini. From sunset views to wine tasting experiences.',
  'love-stories/college-love-stories': 'Read heartwarming college love stories that celebrate young romance and unforgettable campus memories.',
  'love-stories/emotional-love-stories': 'Discover deeply emotional love stories that touch the heart and celebrate the power of true love.',
  'love-stories/heartbreak-stories': 'Read moving heartbreak and healing stories about love, loss, and finding strength to love again.',
  'love-stories/long-distance-love-stories': 'Explore inspiring long-distance love stories that prove love knows no distance.',
  'love-stories/proposal-stories': 'Read beautiful proposal stories from real couples who found the perfect way to say forever.',
  'love-stories/real-love-stories': 'Discover authentic real love stories from couples around the world who found their happily ever after.',
  'love-stories/romantic-love-stories': 'Read enchanting romantic love stories that celebrate the magic and beauty of true love.',
  'love-stories/soulmate-stories': 'Explore soul-stirring soulmate stories about couples destined to find each other.',
  'travel/honeymoon-destinations': 'Explore the most magical honeymoon destinations for newlyweds seeking romantic getaways.',
  'proposal-ideas': 'Discover the most romantic proposal ideas to create the perfect moment when you pop the question.',
  'proposal-ideas/adventure-proposals': 'Explore thrilling adventure proposal ideas for couples who love excitement and the great outdoors.',
  'proposal-ideas/beach-proposals': 'Discover romantic beach proposal ideas with stunning sunset views and ocean backdrops.',
  'proposal-ideas/destination-proposals': 'Explore dreamy destination proposal ideas in the world most beautiful locations.',
  'proposal-ideas/romantic-proposals': 'Find heartfelt and romantic proposal ideas that will make your moment truly unforgettable.',
  'proposal-ideas/surprise-proposals': 'Discover creative surprise proposal ideas that will leave your partner speechless with joy.',
  'share-your-story': 'Share your beautiful love story with the LoveVerse community and inspire couples around the world.',
  'contact-us-surprise': 'Get in touch with LoveVerse about creating your personalized romantic surprise or proposal.',
};

// Pages that have metadata already but missing OG/Twitter/Canonical - fix these
const PAGES_NEEDING_OG_FIX = [
  'src/app/about/page.tsx',
  'src/app/contact/page.tsx',
  'src/app/date-ideas/page.tsx',
  'src/app/date-ideas/bali/page.tsx',
  'src/app/date-ideas/paris/page.tsx',
  'src/app/date-ideas/santorini/page.tsx',
  'src/app/disclaimer/page.tsx',
  'src/app/faq/page.tsx',
  'src/app/gifts/page.tsx',
  'src/app/gifts/gifts-for-husband/page.tsx',
  'src/app/gifts/gifts-for-wife/page.tsx',
  'src/app/gifts/romantic-surprise-box-ideas/page.tsx',
  'src/app/gifts/soulmate-gifts/page.tsx',
  'src/app/gifts/under-500/page.tsx',
  'src/app/gifts/under-1000/page.tsx',
  'src/app/gifts/under-2000/page.tsx',
  'src/app/gifts/under-5000/page.tsx',
  'src/app/gifts/under-10000/page.tsx',
  'src/app/love-stories/college-love-stories/page.tsx',
  'src/app/love-stories/emotional-love-stories/page.tsx',
  'src/app/love-stories/heartbreak-stories/page.tsx',
  'src/app/love-stories/long-distance-love-stories/page.tsx',
  'src/app/love-stories/proposal-stories/page.tsx',
  'src/app/love-stories/real-love-stories/page.tsx',
  'src/app/love-stories/romantic-love-stories/page.tsx',
  'src/app/love-stories/soulmate-stories/page.tsx',
  'src/app/privacy-policy/page.tsx',
  'src/app/sitemap/page.tsx',
  'src/app/terms-and-conditions/page.tsx',
  'src/app/travel/honeymoon-destinations/page.tsx',
];

// Metadata-only pages that need OG/Twitter/Canonical added to their metadata objects
// These have `export const metadata: Metadata = { ... }` without OG/Twitter/Canonical
function getPathFromFile(filePath) {
  const relative = path.relative(path.join(__dirname, '..'), filePath).replace(/\\/g, '/');
  return relative.replace('src/app/', '').replace('/page.tsx', '');
}

function getRouteFromPath(filePath) {
  const route = filePath
    .replace(/\\/g, '/')
    .replace(/^.*\/src\/app\//, '')
    .replace(/\/page\.tsx$/, '');
  return route;
}

// Fix pages that have metadata but missing OG/Twitter/Canonical
function fixExistingMetadata(filePath) {
  const fullPath = path.join(__dirname, '..', filePath);
  if (!fs.existsSync(fullPath)) {
    console.log(`  SKIP (not found): ${filePath}`);
    return false;
  }
  
  let content = fs.readFileSync(fullPath, 'utf-8');
  const route = getRouteFromPath(fullPath);
  const pathKey = route.replace(/\/page\/\d+$/, '').replace(/\/\[.*?\]/g, ''); // Handle pagination
  const ogImage = OG_IMAGES[pathKey] || OG_IMAGES[route] || '/og/loveverse-og.jpg';
  const canonical = `https://loveverse.com/${route}`;
  
  // Already has everything
  const hasOG = content.includes('openGraph:');
  const hasTwitter = content.includes('twitter:') && content.includes('summary_large_image');
  const hasCanonical = content.includes('alternates:');
  
  if (hasOG && hasTwitter && hasCanonical) {
    console.log(`  OK (complete): ${filePath}`);
    return false;
  }
  
  // Build the metadata additions
  let insertBlock = '';
  
  if (!hasOG) {
    insertBlock += `  openGraph: {
    title: metadata.title || undefined,
    description: metadata.description || undefined,
    type: "website",
    locale: "en_US",
    siteName: "LoveVerse",
    url: "${canonical}",
    images: [{ url: "${ogImage}", width: 1200, height: 630, alt: "LoveVerse" }],
  },`;
  }
  
  if (!hasTwitter) {
    if (insertBlock) insertBlock += '\n  ';
    insertBlock += `  twitter: {
    card: "summary_large_image",
    title: metadata.title || undefined,
    description: metadata.description || undefined,
    images: ["${ogImage}"],
  },`;
  }
  
  if (!hasCanonical) {
    if (insertBlock) insertBlock += '\n  ';
    insertBlock += `  alternates: {
    canonical: "${canonical}",
  },`;
  }
  
  // Find the metadata object end and add the new fields before the closing brace
  // Pattern: export const metadata: Metadata = { ... };
  const metadataMatch = content.match(/export const metadata: Metadata = \{/);
  if (!metadataMatch) {
    console.log(`  FAIL (no metadata): ${filePath}`);
    return false;
  }
  
  // Find the closing of the metadata object
  let braceCount = 0;
  let startIndex = metadataMatch.index + metadataMatch[0].length;
  let insertIndex = -1;
  
  for (let i = startIndex; i < content.length; i++) {
    if (content[i] === '{') braceCount++;
    else if (content[i] === '}') {
      braceCount--;
      if (braceCount === 0) {
        insertIndex = i;
        break;
      }
    }
  }
  
  if (insertIndex === -1) {
    console.log(`  FAIL (parse error): ${filePath}`);
    return false;
  }
  
  // Check what comes after the closing brace
  const afterBrace = content.substring(insertIndex + 1).trim();
  if (afterBrace.startsWith(',')) {
    // Remove trailing comma before semicolon
    content = content.substring(0, insertIndex) + content.substring(insertIndex + 1);
    // Re-find insert position
    for (let i = startIndex; i < content.length; i++) {
      if (content[i] === '{') braceCount++;
      else if (content[i] === '}') {
        braceCount--;
        if (braceCount === 0) {
          insertIndex = i;
          break;
        }
      }
    }
  }
  
  // Insert the new fields before the closing brace
  content = content.substring(0, insertIndex) + '\n' + insertBlock + '\n' + content.substring(insertIndex);
  
  fs.writeFileSync(fullPath, content, 'utf-8');
  console.log(`  UPDATED: ${filePath}`);
  return true;
}

// Add full metadata to pages missing it entirely
function addMetadataToPage(filePath) {
  const fullPath = path.join(__dirname, '..', filePath);
  if (!fs.existsSync(fullPath)) {
    console.log(`  SKIP (not found): ${filePath}`);
    return false;
  }
  
  let content = fs.readFileSync(fullPath, 'utf-8');
  const route = getRouteFromPath(fullPath);
  const pathKey = route.replace(/\/page\/\d+$/, '');
  const ogImage = OG_IMAGES[pathKey] || OG_IMAGES[route] || '/og/loveverse-og.jpg';
  const canonical = `https://loveverse.com/${route}`;
  
  // Check it still doesn't have metadata
  if (content.includes('export const metadata') || content.includes('export function generateMetadata') || content.includes('export async function generateMetadata')) {
    console.log(`  SKIP (already has metadata): ${filePath}`);
    return false;
  }
  
  // Create a title from the route
  const parts = route.split('/');
  let pageTitle = parts[parts.length - 1]
    .replace(/-/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase())
    .replace(/\[.*?\]/g, '');
  
  if (!pageTitle) {
    pageTitle = 'LoveVerse';
  }
  
  const desc = PAGE_DESCRIPTIONS[route] || PAGE_DESCRIPTIONS[pathKey] || `Explore ${pageTitle} on LoveVerse - your destination for romantic experiences, proposal ideas, and love inspiration.`;
  
  // Find the default export and add metadata before it
  const defaultExportMatch = content.match(/export default function/);
  if (!defaultExportMatch) {
    console.log(`  FAIL (no export): ${filePath}`);
    return false;
  }
  
  const metadataBlock = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "${pageTitle} - LoveVerse",
  description: "${desc}",
  openGraph: {
    title: "${pageTitle} - LoveVerse",
    description: "${desc}",
    type: "website",
    locale: "en_US",
    siteName: "LoveVerse",
    url: "${canonical}",
    images: [{ url: "${ogImage}", width: 1200, height: 630, alt: "${pageTitle}" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "${pageTitle} - LoveVerse",
    description: "${desc}",
    images: ["${ogImage}"],
  },
  alternates: {
    canonical: "${canonical}",
  },
};

`;
  
  // Insert at top after any existing imports
  const importEnd = content.lastIndexOf('import ');
  if (importEnd >= 0) {
    // Find end of import block
    const afterLastImport = content.indexOf('\n', importEnd);
    const afterImportLine = content.indexOf('\n', afterLastImport + 1);
    
    // Check if there's a "use client" directive
    if (content.startsWith('"use client') || content.startsWith("'use client")) {
      const nextLine = content.indexOf('\n');
      content = content.substring(0, nextLine + 1) + metadataBlock + content.substring(nextLine + 1);
    } else {
      // Insert after imports, before the export
      let insertPos = 0;
      let maxPos = defaultExportMatch.index;
      
      // Find the last blank line before export default
      for (let i = maxPos - 1; i >= 0; i--) {
        if (content[i] === '\n' && i + 1 < maxPos && content[i + 1] === '\n') {
          insertPos = i + 1;
          break;
        }
      }
      
      content = content.substring(0, insertPos) + metadataBlock + content.substring(insertPos);
    }
  } else {
    // No imports, just add at the top
    content = metadataBlock + content;
  }
  
  fs.writeFileSync(fullPath, content, 'utf-8');
  console.log(`  ADDED METADATA: ${filePath}`);
  return true;
}

// Fix pages with OG/Twitter/Canonical issues  
function processPages() {
  console.log('\n=== FIXING PAGES WITH EXISTING METADATA ===\n');
  let fixed = 0;
  let skipped = 0;
  
  for (const p of PAGES_NEEDING_OG_FIX) {
    if (fixExistingMetadata(p)) {
      fixed++;
    } else {
      skipped++;
    }
  }
  
  console.log(`\nFixed: ${fixed}, Skipped: ${skipped}`);
  
  // Now add metadata to pages that are missing it entirely
  const pagesMissingMetadata = [
    'src/app/page.tsx',
    'src/app/dashboard/page.tsx',
    'src/app/login/page.tsx',
    'src/app/register/page.tsx',
    'src/app/my-proposals/page.tsx',
    'src/app/love-games/page.tsx',
    'src/app/love-games/couple-quiz/page.tsx',
    'src/app/love-games/love-calculator/page.tsx',
    'src/app/love-games/love-challenge/page.tsx',
    'src/app/love-stories/submit/page.tsx',
    'src/app/love-tools/love-bombing-test/page.tsx',
    'src/app/love-tools/love-language-quiz/page.tsx',
    'src/app/love-tools/red-flag-test/page.tsx',
    'src/app/love-tools/relationship-compatibility-test/page.tsx',
    'src/app/love-tools/soulmate-calculator/page.tsx',
    'src/app/love-tools/zodiac-compatibility-calculator/page.tsx',
    'src/app/proposal-ideas/adventure-proposals/page.tsx',
    'src/app/proposal-ideas/beach-proposals/page.tsx',
    'src/app/proposal-ideas/destination-proposals/page.tsx',
    'src/app/proposal-ideas/romantic-proposals/page.tsx',
    'src/app/proposal-ideas/surprise-proposals/page.tsx',
  ];
  
  console.log('\n=== ADDING METADATA TO PAGES MISSING IT ===\n');
  let added = 0;
  let skipped2 = 0;
  
  for (const p of pagesMissingMetadata) {
    if (addMetadataToPage(p)) {
      added++;
    } else {
      skipped2++;
    }
  }
  
  console.log(`\nAdded: ${added}, Skipped: ${skipped2}`);
  console.log(`\nTotal updated: ${fixed + added}\n`);
}

processPages();