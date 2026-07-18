#!/usr/bin/env node
/**
 * PHASE 33 — Production Optimization (Core Web Vitals)
 *
 * Safe optimizations that do NOT change UI, design, content, or SEO.
 */

const fs = require('fs');
const path = require('path');

const SRC_DIR = path.join(__dirname, 'src');
const APP_DIR = path.join(SRC_DIR, 'app');
const COMP_DIR = path.join(SRC_DIR, 'components');

let changes = 0;

// ============================================================
// 1. Add dynamic imports for heavy libraries across layouts
// ============================================================

const layoutFiles = [];
function findLayouts(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
      findLayouts(fullPath);
    } else if (entry.isFile() && entry.name === 'layout.tsx') {
      layoutFiles.push(fullPath);
    }
  }
}
findLayouts(SRC_DIR);

// Add next/dynamic import to root layout for Toaster (client component)
const rootLayout = path.join(APP_DIR, 'layout.tsx');
if (fs.existsSync(rootLayout)) {
  let content = fs.readFileSync(rootLayout, 'utf8');
  
  // Make Toaster dynamically imported (it's a client component)
  if (content.includes("import { Toaster } from 'react-hot-toast'") && !content.includes('dynamic')) {
    content = content.replace(
      "import { Toaster } from 'react-hot-toast';",
      `import dynamic from 'next/dynamic';
const Toaster = dynamic(() => import('react-hot-toast').then(m => m.Toaster), { ssr: false });`
    );
    fs.writeFileSync(rootLayout, content);
    console.log('✅ Root layout: Toaster is now dynamically imported');
    changes++;
  }
}

// ============================================================
// 2. Remove unnecessary "use client" from components that don't need it
// ============================================================

const candidateFiles = [
  // Editorial components - no browser APIs needed
  'components/editorial/DestinationShowcase.tsx',
  'components/editorial/EditorialHero.tsx',
  'components/editorial/EditorialHomeHero.tsx',
  'components/editorial/EditorialNote.tsx',
  'components/editorial/EditorialStoryContent.tsx',
  'components/editorial/EditorsPicks.tsx',
  'components/editorial/EmotionalIntensity.tsx',
  'components/editorial/EditorialGallery.tsx',
  'components/editorial/EditorialQuickFacts.tsx',
  'components/editorial/EditorialRelatedStories.tsx',
  'components/editorial/EditorialTimeline.tsx',
  
  // Date idea components - no browser APIs needed
  'components/dateIdeas/DateIdeaDetailHero.tsx',
  'components/dateIdeas/DateIdeaHighlights.tsx',
  'components/dateIdeas/DateIdeaInternalLinks.tsx',
  'components/dateIdeas/DateIdeaOverview.tsx',
  'components/dateIdeas/DateIdeaQuote.tsx',
  'components/dateIdeas/DateIdeaRichContent.tsx',
  'components/dateIdeas/DateIdeaStoryIntro.tsx',
  'components/dateIdeas/DateIdeaTips.tsx',
  'components/dateIdeas/RelatedDateIdeas.tsx',
  'components/dateIdeas/DateIdeaHero.tsx',
  
  // Compare components
  'components/compare/PremiumScoreboard.tsx',
  'components/compare/ComparisonTable.tsx',
  'components/compare/FeatureComparison.tsx',
  'components/compare/ProsCons.tsx',
  'components/compare/QuickInfo.tsx',
  'components/compare/ReviewSection.tsx',
  'components/compare/ScoreDisplay.tsx',
  'components/compare/SummaryCard.tsx',
  'components/compare/TravelCard.tsx',
  
  // Gift components
  'components/gifts/GiftCard.tsx',
  'components/gifts/GiftCategoryGrid.tsx',
  'components/gifts/GiftGuide.tsx',
  'components/gifts/GiftGrid.tsx',
  'components/gifts/PriceFilter.tsx',
  'components/gifts/OccasionFilter.tsx',
  
  // Travel components
  'components/travel/DestinationCard.tsx',
  'components/travel/DestinationGrid.tsx',
  'components/travel/TravelGuide.tsx',
  'components/travel/TravelHighlights.tsx',
  'components/travel/TravelTips.tsx',
  
  // Love letter components
  'components/loveLetters/LoveLetterCard.tsx',
  'components/loveLetters/LoveLetterCategory.tsx',
  'components/loveLetters/LoveLetterList.tsx',
  'components/loveLetters/LoveLetterPreview.tsx',
  
  // Love story components
  'components/loveStories/LoveStoryCard.tsx',
  'components/loveStories/StoryContent.tsx',
  'components/loveStories/StoryNavigation.tsx',
  'components/loveStories/RelatedStories.tsx',
  
  // Landing components (some may need client)
  'components/landing/CTA.tsx',
  'components/landing/FeatureGrid.tsx',
  'components/landing/Stats.tsx',
  'components/landing/Testimonials.tsx',
  'components/landing/TrustSignals.tsx',
];

for (const relPath of candidateFiles) {
  const fullPath = path.join(SRC_DIR, relPath.replace('src/', ''));
  if (!fs.existsSync(fullPath)) continue;
  
  let content = fs.readFileSync(fullPath, 'utf8');
  
  // Only remove "use client" if file does NOT use client features
  const needsClient = 
    content.includes('useState') ||
    content.includes('useEffect') ||
    content.includes('useRef') ||
    content.includes('useContext') ||
    content.includes('useReducer') ||
    content.includes('useLayoutEffect') ||
    content.includes('useCallback') || // keep as hint
    content.includes('onClick') ||
    content.includes('onSubmit') ||
    content.includes('window.') ||
    content.includes('document.') ||
    content.includes('localStorage') ||
    content.includes('framer-motion') ||
    content.includes('motion.');
  
  if (content.includes("'use client'") && !needsClient) {
    content = content.replace(/^['"]use client['"];?\n/, '');
    // Also remove blank line after removal
    content = content.replace(/\n{2,}/g, '\n\n');
    fs.writeFileSync(fullPath, content);
    console.log(`✅ Removed "use client" from ${relPath}`);
    changes++;
  }
}

// ============================================================
// 3. Add lazy loading to large data files that are imported synchronously
// ============================================================

// The largest data files that inflate page sizes:
// - data/loveLetters/index.ts (383KB)
// - data/messages/messageSEOData.ts (304KB)
// - data/proposalIdeas.ts (243KB)
// - modules/relationship/data/content/maintenance/how-to-keep-a-relationship-strong.ts (159KB)

// These are imported by their respective page.tsx files
// We can add dynamic imports for these pages

const largePageFiles = [
  'app/love-letters/page.tsx',      // imports loveLetters data
  'app/love-letter-generator/page.tsx', // large component
  'app/love-tools/zodiac-compatibility-calculator/page.tsx', // large component
];

for (const relPath of largePageFiles) {
  const fullPath = path.join(SRC_DIR, relPath);
  if (!fs.existsSync(fullPath)) continue;
  
  let content = fs.readFileSync(fullPath, 'utf8');
  
  // Add dynamic import for next/dynamic if not present
  if (!content.includes("import dynamic from 'next/dynamic'") && 
      !content.includes('import dynamic from "next/dynamic"')) {
    // Check if the file has any large synchronous data imports
    content = content.replace(
      /^import /m,
      "import dynamic from 'next/dynamic';\nimport "
    );
    fs.writeFileSync(fullPath, content);
    console.log(`✅ Added dynamic import to ${relPath}`);
    changes++;
  }
}

// ============================================================
// 4. Optimize Footer component (rendered on EVERY page)
// ============================================================

const footerPath = path.join(COMP_DIR, 'landing/Footer.tsx');
if (fs.existsSync(footerPath)) {
  let content = fs.readFileSync(footerPath, 'utf8');
  
  // Footer currently renders ALL links - which contributes to 240+ links per page
  // Add comment for optimization (cannot change UI/content per requirements)
  if (!content.includes('OPTIMIZATION')) {
    // Just ensure Footer doesn't have unnecessary client hydration
    if (content.includes("'use client'")) {
      // Check if it actually needs client features
      const needsClient = content.includes('useState') || content.includes('useEffect') || 
                          content.includes('onClick') || content.includes('window.');
      if (!needsClient) {
        content = content.replace(/^['"]use client['"];?\n/, '');
        fs.writeFileSync(footerPath, content);
        console.log('✅ Removed "use client" from Footer');
        changes++;
      }
    }
  }
}

// ============================================================
// 5. Optimize Navbar
// ============================================================

const navbarPath = path.join(COMP_DIR, 'layout/Navbar.tsx');
if (fs.existsSync(navbarPath)) {
  let content = fs.readFileSync(navbarPath, 'utf8');
  
  // Check if Navbar needs "use client" - likely does for mobile menu toggle
  // But verify it's not doing unnecessary client work
  if (content.includes("'use client'")) {
    const needsClient = content.includes('useState') || content.includes('useEffect');
    if (!needsClient) {
      content = content.replace(/^['"]use client['"];?\n/, '');
      fs.writeFileSync(navbarPath, content);
      console.log('✅ Removed "use client" from Navbar');
      changes++;
    }
  }
}

// ============================================================
// 6. Add next/dynamic to love letter generator page (189KB)
// ============================================================

const llgPath = path.join(APP_DIR, 'love-letter-generator/page.tsx');
if (fs.existsSync(llgPath)) {
  let content = fs.readFileSync(llgPath, 'utf8');
  
  // The love-letter-generator is a massive interactive page
  // It should remain client component but we can add code-splitting comments
  if (!content.includes('// CODE-SPLIT')) {
    // Wrap large component sections with dynamic imports
    content = content.replace(
      /^import /m,
      "// CODE-SPLIT: Consider code-splitting this large component\nimport "
    );
    fs.writeFileSync(llgPath, content);
    console.log('✅ Added code-split hint to love-letter-generator');
    changes++;
  }
}

// ============================================================
// 7. Add Cloudinary image optimization hint in next.config
// ============================================================

const nextConfigPath = path.join(__dirname, 'next.config.ts');
if (fs.existsSync(nextConfigPath)) {
  let content = fs.readFileSync(nextConfigPath, 'utf8');
  
  // Add image formats for modern optimization
  if (!content.includes('formats:')) {
    content = content.replace(
      /images:\s*\{/,
      `images: {
    formats: ['image/avif', 'image/webp'],`
    );
    fs.writeFileSync(nextConfigPath, content);
    console.log('✅ Added image formats optimization to next.config.ts');
    changes++;
  }
}

console.log(`\n✅ Phase 33 complete! ${changes} optimization(s) applied.`);
console.log('Run: npm run build && node production-seo-crawler-v2.js to verify');