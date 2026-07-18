/**
 * PHASE 24 — Open Graph Image Fix
 * 
 * Fixes all Open Graph issues found by audit-og-images.js:
 * 1. Adds missing OG blocks to pages
 * 2. Completes partial OG blocks (title, description, url, images, type, siteName)
 * 3. Ensures every image has url, width, height, alt
 * 4. Ensures twitter.images matches openGraph.images
 * 5. Uses valid existing OG images from /og/ directory
 * 6. Falls back to default og image where needed
 */

const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, 'src/app');
const OG_DIR = path.join(__dirname, 'public/og');
const SITE_URL = 'https://myloveverse.com';

// Read all existing OG images
const existingOgImages = new Set();
if (fs.existsSync(OG_DIR)) {
  const files = fs.readdirSync(OG_DIR);
  files.forEach(f => {
    // Skip directories
    const fullPath = path.join(OG_DIR, f);
    if (fs.statSync(fullPath).isFile()) {
      existingOgImages.add(f);
    }
  });
}

// Check subdirectories
function scanOgSubdirs(dir, prefix = '') {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanOgSubdirs(fullPath, `${prefix}${entry.name}/`);
    } else if (entry.isFile()) {
      existingOgImages.add(`${prefix}${entry.name}`);
    }
  }
}
scanOgSubdirs(OG_DIR);

console.log(`Found ${existingOgImages.size} existing OG images`);

// Map routes to their expected canonical OG image
function getOgImageForRoute(route) {
  // Try to find a matching image in /og/ directory
  const routeName = route.replace(/^\//, '').replace(/\/$/, '').replace(/\//g, '-');
  const routeParts = route.replace(/^\//, '').split('/');
  const firstSegment = routeParts[0];
  
  // Direct match
  const extensions = ['.jpg', '.png', '.webp'];
  for (const ext of extensions) {
    if (existingOgImages.has(`${routeName}${ext}`)) {
      return `/og/${routeName}${ext}`;
    }
  }
  
  // Check with -og suffix for messages
  for (const ext of extensions) {
    if (existingOgImages.has(`${routeName}-og${ext}`)) {
      return `/og/${routeName}-og${ext}`;
    }
  }
  
  // Check first segment match
  if (firstSegment) {
    for (const ext of extensions) {
      if (existingOgImages.has(`${firstSegment}${ext}`)) {
        return `/og/${firstSegment}${ext}`;
      }
    }
  }
  
  // Check love-tools variants
  if (route.startsWith('/love-tools/')) {
    const tool = routeParts[1];
    if (tool) {
      for (const ext of extensions) {
        if (existingOgImages.has(`${tool}${ext}`)) {
          return `/og/${tool}${ext}`;
        }
      }
    }
  }
  
  // Check categories in love-tools
  if (route.startsWith('/love-tools/categories/')) {
    const category = routeParts[2];
    if (category) {
      // Try various names
      const names = [
        `${category}-tests`,
        `${category}-calculators`,
        `love-${category}`,
        category
      ];
      for (const name of names) {
        for (const ext of extensions) {
          if (existingOgImages.has(`${name}${ext}`)) {
            return `/og/${name}${ext}`;
          }
        }
      }
    }
  }
  
  // Default fallback
  return '/og/loveverse-og.jpg';
}

// Generate description based on route
function getDescriptionForRoute(route) {
  const descriptions = {
    '/': 'Discover romantic proposal ideas, love games, relationship tests, date ideas, gifts, quotes, travel inspiration and unforgettable experiences for couples.',
    '/about': 'Discover the story behind LoveVerse - a premium platform dedicated to helping couples create unforgettable romantic moments, proposals, and memories.',
    '/contact': 'Get in touch with LoveVerse for questions, feedback, partnerships, or support. Our team typically responds within 1-2 hours.',
    '/company': 'Learn about LoveVerse - our mission to help couples create beautiful memories through curated romantic experiences and heartfelt content.',
    '/date-ideas': 'Explore 150+ curated date ideas for couples including luxury experiences, anniversary dates, first dates, indoor & outdoor activities, travel dates, and unforgettable date night ideas.',
    '/disclaimer': 'Disclaimer information for LoveVerse - legal information and terms regarding the use of our romantic content and services.',
    '/faq': 'Frequently asked questions about LoveVerse - get answers about proposals, love letters, date ideas, gifts, and romantic experiences.',
    '/privacy-policy': 'Privacy Policy for LoveVerse - Your privacy matters. Learn how we collect, use, and protect your personal information.',
    '/terms-and-conditions': 'Terms & Conditions for LoveVerse - Legal agreement governing the use of our platform and services.',
    '/gifts': 'Discover 101+ romantic gift ideas for couples. Thoughtful presents for every occasion including birthdays, anniversaries, Valentine\'s Day, and more.',
    '/gifts/gifts-for-husband': 'Find the perfect romantic gifts for your husband. Thoughtful present ideas for birthdays, anniversaries, and special occasions.',
    '/gifts/gifts-for-wife': 'Discover romantic and thoughtful gifts for your wife. Perfect presents for anniversaries, birthdays, and special moments.',
    '/gifts/under-500': 'Discover romantic gifts under ₹500. Budget-friendly presents that show your love without breaking the bank.',
    '/gifts/under-1000': 'Explore romantic gifts under ₹1,000. Affordable yet thoughtful presents for your special someone.',
    '/gifts/under-2000': 'Find romantic gifts under ₹2,000. Quality presents that express your love at a great value.',
    '/gifts/under-5000': 'Discover premium gifts under ₹5,000. Thoughtful romantic presents at an accessible price point.',
    '/gifts/under-10000': 'Explore luxury gifts under ₹10,000. Premium romantic presents for special occasions.',
    '/gifts/romantic-surprise-box-ideas': 'Discover creative romantic surprise box ideas. DIY gift boxes filled with love for your partner.',
    '/gifts/soulmate-gifts': 'Find meaningful soulmate gifts that celebrate your deep connection. Perfect presents for your true love.',
    '/gifts/wedding-gifts': 'Discover the best wedding gifts for couples. Luxury, personalized and thoughtful present ideas for newlyweds.',
    '/gifts/birthday-gifts': 'Find the perfect romantic birthday gifts for your loved one. Thoughtful present ideas for every personality.',
    '/gifts/anniversary-gifts': 'Explore romantic anniversary gifts for couples. Meaningful presents to celebrate your love journey.',
    '/gifts/apology-gifts': 'Discover meaningful apology gifts to heal relationships. Thoughtful presents to say sorry and make amends.',
    '/gifts/christmas-gifts': 'Find romantic Christmas gifts for couples. Festive present ideas for a magical holiday season.',
    '/gifts/valentines-day-gifts': 'Explore the best Valentine\'s Day gifts for couples. Romantic presents to celebrate your love.',
    '/gifts/long-distance-gifts': 'Discover thoughtful long distance relationship gifts. Presents that bridge the miles between you.',
    '/gifts/luxury-romantic-gifts': 'Explore luxury romantic gifts for couples. Premium presents for those who appreciate the finer things.',
    '/gifts/experience-gifts-for-couples': 'Discover unforgettable experience gifts for couples. Create lasting memories together.',
    '/gifts/proposal-gifts': 'Find the perfect proposal gifts. Will you marry me? presents to make your moment unforgettable.',
    '/gifts/personalized-romantic-gifts': 'Discover personalized romantic gifts. Custom presents that show how much you care.',
    '/couple-adventures': 'Explore fun couple adventures and games. Strengthen your bond with exciting activities for two.',
    '/couple-adventures/couple-dice': 'Play couple dice - a fun game for couples. Roll the dice and discover new romantic adventures.',
    '/couple-adventures/daily-challenge': 'Take on daily couple challenges. Strengthen your relationship with fun activities every day.',
    '/couple-adventures/date-roulette': 'Use date roulette to pick your next romantic outing. Let fate decide your perfect date.',
    '/couple-adventures/future-together': 'Plan your future together with fun couple vision board activities. Dream and build your life together.',
    '/couple-adventures/lucky-wheel': 'Spin the lucky wheel for couple adventures. Discover fun activities for your next date night.',
    '/couple-adventures/memory-quest': 'Embark on a memory quest with your partner. Rediscover your favorite moments together.',
    '/couple-adventures/midnight-questions': 'Ask midnight questions to deepen your connection. Thoughtful conversation starters for couples.',
    '/couple-adventures/secret-mission': 'Go on secret missions for couples. Fun romantic challenges and surprises for two.',
    '/attachment-style/anxious': 'Learn about anxious attachment style. Understand the traits and how to build healthier relationships.',
    '/attachment-style/avoidant': 'Learn about avoidant attachment style. Understand the traits and how to build healthier relationships.',
    '/attachment-style/fearful-avoidant': 'Learn about fearful-avoidant attachment style. Understand the traits and how to build healthier relationships.',
    '/attachment-style/secure': 'Learn about secure attachment style. Understand the traits and how to build healthier relationships.',
    '/contact-us-surprise': 'Create a luxury cinematic surprise page for your loved one with LoveVerse. Send your romantic wishes beautifully.',
    '/love-stories/submit': 'Share your love story on LoveVerse. Submit your romantic journey and inspire other couples worldwide.',
  };
  
  return descriptions[route] || `Discover romantic content and experiences for couples on LoveVerse.`;
}

// Get title from route
function getTitleForRoute(route) {
  const titles = {
    '/about': 'About LoveVerse | Our Mission to Help Couples Create Beautiful Memories',
    '/contact': 'Contact LoveVerse | Customer Support & Romantic Surprise Assistance',
    '/company': 'LoveVerse Company | Our Story & Mission',
    '/date-ideas': '150+ Romantic Date Ideas for Couples | LoveVerse',
    '/disclaimer': 'Disclaimer | LoveVerse – Legal Information',
    '/faq': 'FAQ | LoveVerse – Frequently Asked Questions',
    '/privacy-policy': 'Privacy Policy | LoveVerse – Your Privacy Matters',
    '/terms-and-conditions': 'Terms & Conditions | LoveVerse – Legal Agreement',
  };
  return titles[route] || null;
}

// Build complete OG block
function buildOpenGraphBlock(route, title, description, imageUrl) {
  const canonicalUrl = `${SITE_URL}${route}`;
  const ogImage = imageUrl || getOgImageForRoute(route);
  
  return `    openGraph: {
      title: ${JSON.stringify(title)},
      description: ${JSON.stringify(description)},
      url: ${JSON.stringify(canonicalUrl)},
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: ${JSON.stringify(ogImage)},
          width: 1200,
          height: 630,
          alt: ${JSON.stringify(title)},
        },
      ],
    },`;
}

// Build Twitter block
function buildTwitterBlock(title, description, imageUrl) {
  const ogImage = imageUrl || '/og/loveverse-og.jpg';
  
  return `    twitter: {
      card: "summary_large_image",
      title: ${JSON.stringify(title)},
      description: ${JSON.stringify(description)},
      images: [${JSON.stringify(ogImage)}],
    },`;
}

function fixFile(filePath, relativePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  const originalContent = content;
  const route = '/' + relativePath.replace(/\/page\.tsx$/, '').replace(/\/layout\.tsx$/, '').replace(/\\/g, '/');
  
  // Skip pages that would inherit from a layout
  const fullPath = normalizePath(filePath);
  
  // Check if it's a page that has a parent layout with OG
  const isInSubdir = relativePath.includes('/');
  
  // Check if file already has OG block
  const hasOG = /openGraph\s*:\s*\{/.test(content);
  const hasTwitter = /twitter\s*:\s*\{/.test(content);
  const hasMetadataExport = /export\s+(const\s+metadata|async\s+function\s+generateMetadata)/.test(content);
  
  // Get title and description
  let title = getTitleForRoute(route);
  const desc = getDescriptionForRoute(route);
  
  // Extract existing title from metadata if present
  const titleMatch = content.match(/title:\s*(?:(?:"([^"]+)")|(?:'([^']+)')|(?:optimizedTitle\s*\|\|\s*(?:"([^"]+)"|'([^']+)')))/);
  if (titleMatch) {
    title = titleMatch[1] || titleMatch[2] || titleMatch[3] || titleMatch[4] || title;
  }
  
  // For pages that use optimizedTitle
  const optTitleMatch = content.match(/optimizedTitle\s*\|\|\s*["']([^"']+)["']/);
  if (optTitleMatch) {
    title = optTitleMatch[1];
  }
  
  if (!title) {
    // Generate title from route
    const parts = route.replace(/^\//, '').split('/').map(p => p.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()));
    title = parts.join(' | ') + ' | LoveVerse';
    if (title === ' | LoveVerse') title = 'LoveVerse - Romantic Love Experiences';
  }
  
  // Determine the right OG image
  let ogImage = getOgImageForRoute(route);
  
  // Check if the page metadata already has a specific OG image that exists
  if (hasOG) {
    const existingImgMatch = content.match(/images\s*:\s*\[\s*\{[^}]*url\s*:\s*["']([^"']+)["']/s);
    if (existingImgMatch) {
      const existingUrl = existingImgMatch[1];
      // If it's a local path, check if it exists
      if (existingUrl.startsWith('/')) {
        const localPath = path.join(__dirname, 'public', existingUrl.replace(/^\//, ''));
        if (fs.existsSync(localPath)) {
          ogImage = existingUrl; // Keep the existing valid image
        }
      } else if (existingUrl.startsWith('http')) {
        // External URLs are OK, keep them
        ogImage = existingUrl;
      }
    }
  }
  
  let changes = [];
  
  // CASE 1: No metadata export at all
  if (!hasMetadataExport) {
    // This is likely a page with no metadata - check if parent layout covers it
    // For love-tools tool pages, the layout.tsx already has OG - skip pages
    changes.push('NO_METADATA_EXPORT');
    return { file: relativePath, route, action: 'SKIPPED_NO_METADATA', changes };
  }
  
  // CASE 2: Has metadata but no OG block
  if (!hasOG) {
    // Find the end of the metadata export
    const metaMatch = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)/);
    if (!metaMatch) return { file: relativePath, route, action: 'SKIPPED_NO_METADATA', changes };
    
    const startIdx = metaMatch.index;
    let braceCount = 0;
    let metadataEnd = -1;
    let inMetadata = false;
    
    for (let i = startIdx; i < content.length; i++) {
      if (content[i] === '{') { braceCount++; inMetadata = true; }
      if (content[i] === '}') { 
        braceCount--; 
        if (inMetadata && braceCount === 0) { metadataEnd = i; break; }
      }
    }
    
    if (metadataEnd === -1) return { file: relativePath, route, action: 'SKIPPED_CANT_PARSE', changes };
    
    const metadataObj = content.substring(startIdx, metadataEnd + 1);
    
    // Insert OG and twitter blocks before the closing brace of metadata
    // First, insert twitter block
    const twitterBlock = buildTwitterBlock(title, desc, ogImage);
    // Then insert OG block  
    const ogBlock = buildOpenGraphBlock(route, title, desc, ogImage);
    
    // Find the last property in the metadata object
    const lastBrace = metadataObj.lastIndexOf('}');
    const metadataContent = metadataObj.substring(0, lastBrace).trimEnd();
    
    // Check what's already in the metadata
    const hasAlternates = /alternates\s*:/.test(metadataObj);
    
    let replacement = metadataContent;
    if (!replacement.endsWith(',') && !replacement.endsWith('{')) replacement += ',';
    replacement += '\n' + ogBlock + '\n' + twitterBlock + '\n  }';
    
    content = content.substring(0, startIdx) + 'export const metadata: Metadata = {' + replacement.substring(metadataObj.indexOf('{') + 1);
    
    changes.push('ADDED_FULL_OG_BLOCK', 'ADDED_TWITTER_BLOCK');
    console.log(`[ADD] ${relativePath} - Added OG + Twitter blocks`);
  }
  // CASE 3: Has OG but incomplete
  else if (hasOG) {
    // Extract the OG block
    const ogMatch = content.match(/openGraph\s*:\s*\{/);
    if (!ogMatch) return { file: relativePath, route, action: 'SKIPPED_CANT_PARSE_OG', changes };
    
    const ogStart = ogMatch.index;
    let braceCount = 1;
    let ogEnd = ogMatch.index + ogMatch[0].length;
    while (braceCount > 0 && ogEnd < content.length) {
      if (content[ogEnd] === '{') braceCount++;
      if (content[ogEnd] === '}') braceCount--;
      ogEnd++;
    }
    const ogBlock = content.substring(ogStart, ogEnd);
    
    // Check what's missing
    const missing = [];
    if (!/title\s*:/.test(ogBlock)) missing.push('title');
    if (!/description\s*:/.test(ogBlock)) missing.push('description');
    if (!/url\s*:/.test(ogBlock)) missing.push('url');
    if (!/images\s*:/.test(ogBlock)) missing.push('images');
    if (!/type\s*:/.test(ogBlock)) missing.push('type');
    if (!/siteName\s*:/.test(ogBlock)) missing.push('siteName');
    
    if (missing.length > 0) {
      // Build the complete OG block
      const newOgBlock = buildOpenGraphBlock(route, title, desc, ogImage);
      content = content.substring(0, ogStart) + newOgBlock + content.substring(ogEnd);
      changes.push(...missing.map(m => `FIXED_OG_${m.toUpperCase()}`));
      console.log(`[FIX OG] ${relativePath} - Added missing: ${missing.join(', ')}`);
    }
    
    // Now check Twitter
    if (!hasTwitter) {
      const twitterBlock = buildTwitterBlock(title, desc, ogImage);
      
      // Insert after OG block or at end of metadata
      const metaEndMatch = content.match(/}\s*;?\s*$/);
      if (metaEndMatch) {
        const insertPos = metaEndMatch.index;
        // Check if there's a closing } before the ;
        let beforeSemi = content.substring(0, insertPos).trimEnd();
        if (!beforeSemi.endsWith(',') && !beforeSemi.endsWith('{')) beforeSemi += ',';
        content = beforeSemi + '\n' + twitterBlock + '\n' + content.substring(insertPos);
        changes.push('ADDED_TWITTER');
        console.log(`[ADD TW] ${relativePath} - Added Twitter card`);
      }
    } else {
      // Fix twitter images to match OG
      const twitterMatch = content.match(/twitter\s*:\s*\{/);
      if (twitterMatch) {
        const twStart = twitterMatch.index;
        braceCount = 1;
        let twEnd = twStart + twitterMatch[0].length;
        while (braceCount > 0 && twEnd < content.length) {
          if (content[twEnd] === '{') braceCount++;
          if (content[twEnd] === '}') braceCount--;
          twEnd++;
        }
        const twBlock = content.substring(twStart, twEnd);
        
        // Check if twitter images match OG
        if (!/images\s*:/.test(twBlock)) {
          // Add images to twitter
          const twContent = twBlock.substring(0, twBlock.lastIndexOf('}')).trimEnd();
          if (!twContent.endsWith(',') && !twContent.endsWith('{')) twContent += ',';
          const newTwBlock = twContent + `\n      images: [${JSON.stringify(ogImage)}],\n    }`;
          content = content.substring(0, twStart) + newTwBlock + content.substring(twEnd);
          changes.push('FIXED_TWITTER_IMAGES');
          console.log(`[FIX TW] ${relativePath} - Added twitter images`);
        }
      }
    }
  }
  
  // Write changes if any
  if (content !== originalContent && changes.length > 0) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`[SAVED] ${relativePath}`);
  }
  
  return { file: relativePath, route, action: 'FIXED', changes };
}

function normalizePath(p) {
  return p.replace(/\\/g, '/');
}

function fixAllFiles(dir, baseRel = '') {
  const results = [];
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return results;
  }
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relPath = baseRel ? `${baseRel}/${entry.name}` : entry.name;
    
    if (entry.isDirectory()) {
      if (entry.name.startsWith('[') && entry.name.endsWith(']')) continue;
      if (entry.name.startsWith('_')) continue;
      results.push(...fixAllFiles(fullPath, relPath));
    } else if (entry.isFile() && (entry.name === 'page.tsx' || entry.name === 'layout.tsx')) {
      const pathParts = relPath.split('/');
      const hasDynamicParent = pathParts.some(p => p.startsWith('[') && p.endsWith(']'));
      if (!hasDynamicParent) {
        const result = fixFile(fullPath, relPath);
        results.push(result);
      }
    }
  }
  
  return results;
}

console.log('=== Phase 24: Open Graph Image Fix ===\n');

const results = fixAllFiles(APP_DIR);

const fixed = results.filter(r => r.changes && r.changes.length > 0);
const skipped = results.filter(r => r.action?.startsWith('SKIPPED'));

console.log('\n=== Summary ===');
console.log(`Total files processed: ${results.length}`);
console.log(`Files fixed: ${fixed.length}`);
console.log(`Skipped: ${skipped.length}`);

// Generate fix report
fs.writeFileSync(
  path.join(__dirname, 'open-graph-fix-phase24.json'),
  JSON.stringify({
    timestamp: new Date().toISOString(),
    totalFilesProcessed: results.length,
    filesFixed: fixed.length,
    filesSkipped: skipped.length,
    fixes: fixed.map(r => ({
      file: r.file,
      route: r.route,
      changes: r.changes
    })),
    skipped: skipped.map(r => ({
      file: r.file,
      route: r.route,
      reason: r.action
    }))
  }, null, 2)
);

console.log('\nSaved: open-graph-fix-phase24.json');
console.log('\n=== Fix Complete ===');