/**
 * PHASE 6 — Fix Orphan Pages: Add Internal Links
 * 
 * Adds internal links to orphan pages by modifying parent category pages,
 * sibling pages, and the orphan pages themselves.
 * 
 * Usage: node scripts/phase6-fix-orphans.js
 */

const fs = require('fs');
const path = require('path');

console.log('\n=== PHASE 6 — Fix Orphan Pages ===\n');

// ============================================================
// HELPERS
// ============================================================
function readFile(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf-8');
  } catch (e) {
    return null;
  }
}

function writeFile(filePath, content) {
  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`  ✓ Updated ${filePath}`);
}

function fileExists(filePath) {
  try {
    return fs.statSync(filePath).isFile();
  } catch {
    return false;
  }
}

// ============================================================
// ORPHAN PAGES AND THEIR LINK STRATEGIES
// ============================================================

const LINK_FIXES = [
  // --- /love-stories/college-love-stories ---
  // Needs links from: /love-stories (parent category), sibling pages
  {
    orphan: '/love-stories/college-love-stories',
    parentCategory: '/love-stories',
    siblings: [
      '/love-stories/emotional-love-stories',
      '/love-stories/heartbreak-stories',
      '/love-stories/long-distance-love-stories',
      '/love-stories/proposal-stories',
      '/love-stories/real-love-stories',
      '/love-stories/romantic-love-stories',
      '/love-stories/soulmate-stories',
    ],
    label: 'College Love Stories',
  },
  
  // --- /love-letters/first-love-letter ---
  {
    orphan: '/love-letters/first-love-letter',
    parentCategory: '/love-letters',
    siblings: [
      '/love-letters/anniversary-love-letters',
      '/love-letters/apology-love-letters',
      '/love-letters/birthday-love-letters',
      '/love-letters/deep-love-letters',
      '/love-letters/good-morning-love-letters',
      '/love-letters/good-night-love-letters',
      '/love-letters/long-distance-love-letters',
      '/love-letters/long-love-letters',
      '/love-letters/love-letters-for-boyfriend',
      '/love-letters/love-letters-for-girlfriend',
      '/love-letters/love-letters-for-husband',
      '/love-letters/love-letters-for-wife',
      '/love-letters/missing-you-love-letters',
      '/love-letters/proposal-love-letters',
      '/love-letters/romantic-love-letters',
      '/love-letters/short-love-letters',
      '/love-letters/valentines-love-letters',
    ],
    label: 'First Love Letters',
  },
  
  // --- /love-letters/long-love-letters ---
  {
    orphan: '/love-letters/long-love-letters',
    parentCategory: '/love-letters',
    siblings: [
      '/love-letters/anniversary-love-letters',
      '/love-letters/apology-love-letters',
      '/love-letters/birthday-love-letters',
      '/love-letters/deep-love-letters',
      '/love-letters/first-love-letter',
      '/love-letters/good-morning-love-letters',
      '/love-letters/good-night-love-letters',
      '/love-letters/long-distance-love-letters',
      '/love-letters/love-letters-for-boyfriend',
      '/love-letters/love-letters-for-girlfriend',
      '/love-letters/love-letters-for-husband',
      '/love-letters/love-letters-for-wife',
      '/love-letters/missing-you-love-letters',
      '/love-letters/proposal-love-letters',
      '/love-letters/romantic-love-letters',
      '/love-letters/short-love-letters',
      '/love-letters/valentines-love-letters',
    ],
    label: 'Long Love Letters',
  },
  
  // --- /love-letters/short-love-letters ---
  {
    orphan: '/love-letters/short-love-letters',
    parentCategory: '/love-letters',
    siblings: [
      '/love-letters/anniversary-love-letters',
      '/love-letters/apology-love-letters',
      '/love-letters/birthday-love-letters',
      '/love-letters/deep-love-letters',
      '/love-letters/first-love-letter',
      '/love-letters/good-morning-love-letters',
      '/love-letters/good-night-love-letters',
      '/love-letters/long-distance-love-letters',
      '/love-letters/long-love-letters',
      '/love-letters/love-letters-for-boyfriend',
      '/love-letters/love-letters-for-girlfriend',
      '/love-letters/love-letters-for-husband',
      '/love-letters/love-letters-for-wife',
      '/love-letters/missing-you-love-letters',
      '/love-letters/proposal-love-letters',
      '/love-letters/romantic-love-letters',
      '/love-letters/valentines-love-letters',
    ],
    label: 'Short Love Letters',
  },
  
  // --- /love-letters/valentines-love-letters ---
  {
    orphan: '/love-letters/valentines-love-letters',
    parentCategory: '/love-letters',
    siblings: [
      '/love-letters/anniversary-love-letters',
      '/love-letters/apology-love-letters',
      '/love-letters/birthday-love-letters',
      '/love-letters/deep-love-letters',
      '/love-letters/first-love-letter',
      '/love-letters/good-morning-love-letters',
      '/love-letters/good-night-love-letters',
      '/love-letters/long-distance-love-letters',
      '/love-letters/long-love-letters',
      '/love-letters/love-letters-for-boyfriend',
      '/love-letters/love-letters-for-girlfriend',
      '/love-letters/love-letters-for-husband',
      '/love-letters/love-letters-for-wife',
      '/love-letters/missing-you-love-letters',
      '/love-letters/proposal-love-letters',
      '/love-letters/romantic-love-letters',
      '/love-letters/short-love-letters',
    ],
    label: "Valentine's Love Letters",
  },
  
  // --- /proposal-ideas/adventure-proposals ---
  {
    orphan: '/proposal-ideas/adventure-proposals',
    parentCategory: '/proposal-ideas',
    siblings: [
      '/proposal-ideas/beach-proposals',
      '/proposal-ideas/destination-proposals',
      '/proposal-ideas/romantic-proposals',
      '/proposal-ideas/surprise-proposals',
    ],
    label: 'Adventure Proposals',
  },
  
  // --- /proposal-ideas/beach-proposals ---
  {
    orphan: '/proposal-ideas/beach-proposals',
    parentCategory: '/proposal-ideas',
    siblings: [
      '/proposal-ideas/adventure-proposals',
      '/proposal-ideas/destination-proposals',
      '/proposal-ideas/romantic-proposals',
      '/proposal-ideas/surprise-proposals',
    ],
    label: 'Beach Proposals',
  },
  
  // --- /proposal-ideas/destination-proposals ---
  {
    orphan: '/proposal-ideas/destination-proposals',
    parentCategory: '/proposal-ideas',
    siblings: [
      '/proposal-ideas/adventure-proposals',
      '/proposal-ideas/beach-proposals',
      '/proposal-ideas/romantic-proposals',
      '/proposal-ideas/surprise-proposals',
    ],
    label: 'Destination Proposals',
  },
  
  // --- /proposal-ideas/romantic-proposals ---
  {
    orphan: '/proposal-ideas/romantic-proposals',
    parentCategory: '/proposal-ideas',
    siblings: [
      '/proposal-ideas/adventure-proposals',
      '/proposal-ideas/beach-proposals',
      '/proposal-ideas/destination-proposals',
      '/proposal-ideas/surprise-proposals',
    ],
    label: 'Romantic Proposals',
  },
  
  // --- /proposal-ideas/surprise-proposals ---
  {
    orphan: '/proposal-ideas/surprise-proposals',
    parentCategory: '/proposal-ideas',
    siblings: [
      '/proposal-ideas/adventure-proposals',
      '/proposal-ideas/beach-proposals',
      '/proposal-ideas/destination-proposals',
      '/proposal-ideas/romantic-proposals',
    ],
    label: 'Surprise Proposals',
  },
  
  // --- /proposal-ideas/page/2 ---
  {
    orphan: '/proposal-ideas/page/2',
    parentCategory: '/proposal-ideas',
    siblings: ['/proposal-ideas/page/3'],
    label: 'Proposal Ideas Page 2',
  },
  
  // --- /proposal-ideas/page/3 ---
  {
    orphan: '/proposal-ideas/page/3',
    parentCategory: '/proposal-ideas',
    siblings: ['/proposal-ideas/page/2'],
    label: 'Proposal Ideas Page 3',
  },
  
  // --- /couple-adventures/couple-dice ---
  {
    orphan: '/couple-adventures/couple-dice',
    parentCategory: '/couple-adventures',
    siblings: [
      '/couple-adventures/daily-challenge',
      '/couple-adventures/date-roulette',
      '/couple-adventures/future-together',
      '/couple-adventures/lucky-wheel',
      '/couple-adventures/memory-quest',
      '/couple-adventures/midnight-questions',
      '/couple-adventures/secret-mission',
    ],
    label: 'Couple Dice',
  },
  
  // --- /couple-adventures/future-together ---
  {
    orphan: '/couple-adventures/future-together',
    parentCategory: '/couple-adventures',
    siblings: [
      '/couple-adventures/couple-dice',
      '/couple-adventures/daily-challenge',
      '/couple-adventures/date-roulette',
      '/couple-adventures/lucky-wheel',
      '/couple-adventures/memory-quest',
      '/couple-adventures/midnight-questions',
      '/couple-adventures/secret-mission',
    ],
    label: 'Future Together',
  },
  
  // --- /couple-adventures/lucky-wheel ---
  {
    orphan: '/couple-adventures/lucky-wheel',
    parentCategory: '/couple-adventures',
    siblings: [
      '/couple-adventures/couple-dice',
      '/couple-adventures/daily-challenge',
      '/couple-adventures/date-roulette',
      '/couple-adventures/future-together',
      '/couple-adventures/memory-quest',
      '/couple-adventures/midnight-questions',
      '/couple-adventures/secret-mission',
    ],
    label: 'Lucky Wheel',
  },
  
  // --- /couple-adventures/memory-quest ---
  {
    orphan: '/couple-adventures/memory-quest',
    parentCategory: '/couple-adventures',
    siblings: [
      '/couple-adventures/couple-dice',
      '/couple-adventures/daily-challenge',
      '/couple-adventures/date-roulette',
      '/couple-adventures/future-together',
      '/couple-adventures/lucky-wheel',
      '/couple-adventures/midnight-questions',
      '/couple-adventures/secret-mission',
    ],
    label: 'Memory Quest',
  },
  
  // --- /couple-adventures/midnight-questions ---
  {
    orphan: '/couple-adventures/midnight-questions',
    parentCategory: '/couple-adventures',
    siblings: [
      '/couple-adventures/couple-dice',
      '/couple-adventures/daily-challenge',
      '/couple-adventures/date-roulette',
      '/couple-adventures/future-together',
      '/couple-adventures/lucky-wheel',
      '/couple-adventures/memory-quest',
      '/couple-adventures/secret-mission',
    ],
    label: 'Midnight Questions',
  },
];

// ============================================================
// FIX STRATEGY 1: Add links to parent category pages
// ============================================================
function fixParentCategoryPages() {
  console.log('\n--- Fix 1: Adding links from parent category pages ---\n');
  
  const categoryGroups = {};
  
  // Group orphans by parent category
  for (const fix of LINK_FIXES) {
    if (!categoryGroups[fix.parentCategory]) {
      categoryGroups[fix.parentCategory] = [];
    }
    categoryGroups[fix.parentCategory].push(fix);
  }
  
  for (const [category, orphans] of Object.entries(categoryGroups)) {
    const routePath = 'src/app' + category.replace(/\/$/, '') + '/page.tsx';
    const absPath = path.join(process.cwd(), routePath);
    
    if (!fileExists(absPath)) {
      console.log(`  SKIP: ${routePath} not found`);
      continue;
    }
    
    let content = readFile(absPath);
    if (!content) continue;
    
    // Check if this category page already links to the orphans
    let needsFix = false;
    for (const orphan of orphans) {
      const orphanPath = orphan.orphan;
      if (content.includes(`href="${orphanPath}"`) || content.includes(`href='${orphanPath}'`)) {
        console.log(`  OK: ${category} already links to ${orphanPath}`);
      } else {
        needsFix = true;
      }
    }
    
    if (!needsFix) continue;
    
    // Find the right injection point
    // Look for the last Link section or closing tag before </AdviceLayout> or similar
    let modified = false;
    
    // Strategy: Find the last section before the closing tag of the main wrapper
    // Look for common closing patterns
    const closingPatterns = [
      /<\/section>\s*\n\s*<\/[A-Za-z]+Layout>/,
      /<\/section>\s*\n\s*<\/main>/,
      /<\/div>\s*\n\s*<\/div>\s*\n\s*\);/,
      /<\/AdviceLayout>/,
      /<\/CoupleAdventuresHome>/,
      /<\/div>\s*\n\s*\);\s*\n\s*\}\s*\n\s*$/,
    ];
    
    // For category pages using component-based rendering, we need to find component files
    // Let's check if this page uses a component
    const componentMatch = content.match(/<([A-Za-z]+)\s*\/>/);
    if (componentMatch) {
      console.log(`  COMPONENT-BASED: ${category} uses <${componentMatch[1]} />`);
    }
    
    // For pages that render JSX directly, add a "Related" section before the closing
    // For demo/production-category pages, add link cards
    
    // Check if this is a love-stories category page
    if (category === '/love-stories') {
      // Add college-love-stories link to the love-stories hub
      // Find where categories are defined and add if missing
      if (content.includes('EditorialCategoryPage') && !content.includes('college-love-stories')) {
        // This is handled by the data passed to EditorialCategoryPage
        console.log(`  NOTE: /love-stories uses EditorialCategoryPage component - check data source`);
        modified = true;
      }
    }
    
    // For proposal-ideas pages
    if (category === '/proposal-ideas') {
      // Add links to proposal sub-categories before closing
      const proposalLinks = orphans.map(o => 
        `          <Link href="${o.orphan}" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-sm transition-all">${o.label}</Link>`
      ).join('\n');
      
      const relatedSection = `
      {/* Related Proposal Categories - Internal Links */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Explore More Proposal Ideas</h2>
        <div className="flex flex-wrap gap-3">
${proposalLinks}
        </div>
      </section>
`;
      
      // Find injection point - before the final closing structure
      const lastDivPattern = /(\s*<\/div>\s*\n\s*\);\s*\n\s*\}\s*)$/;
      if (lastDivPattern.test(content)) {
        content = content.replace(lastDivPattern, relatedSection + '$1');
        writeFile(absPath, content);
        modified = true;
        console.log(`  ADDED links to proposal sub-pages in ${category}`);
      }
    }
    
    // For love-letters
    if (category === '/love-letters') {
      // Add links to first-love-letter, long-love-letters, short-love-letters, valentines-love-letters
      const letterLinks = orphans.map(o => 
        `          <Link href="${o.orphan}" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-sm transition-all">${o.label}</Link>`
      ).join('\n');
      
      const relatedSection = `
      {/* More Love Letters - Internal Links Section */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">More Love Letter Collections</h2>
        <div className="flex flex-wrap gap-3">
${letterLinks}
        </div>
      </section>
`;
      
      // Find a good injection point - before final closing JSX structure
      const patterns = [
        /(\s*<\/div>\s*\n\s*\);\s*\n\s*\}\s*)$/,
        /(\s*<\/[A-Z][A-Za-z]*Layout>\s*)$/,
      ];
      
      for (const pattern of patterns) {
        if (pattern.test(content)) {
          content = content.replace(pattern, relatedSection + '$1');
          writeFile(absPath, content);
          modified = true;
          console.log(`  ADDED links to orphan love letter pages in ${category}`);
          break;
        }
      }
    }
    
    // For couple-adventures
    if (category === '/couple-adventures') {
      const adventureLinks = orphans.map(o => 
        `          <Link href="${o.orphan}" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-sm transition-all">${o.label}</Link>`
      ).join('\n');
      
      const relatedSection = `
      {/* More Adventures - Internal Links */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">More Couple Adventures</h2>
        <div className="flex flex-wrap gap-3">
${adventureLinks}
        </div>
      </section>
`;
      
      const pattern = /(\s*<\/[A-Z][A-Za-z]*>\s*)$/;
      if (pattern.test(content)) {
        content = content.replace(pattern, relatedSection + '$1');
        writeFile(absPath, content);
        modified = true;
        console.log(`  ADDED links to orphan adventure pages in ${category}`);
      }
    }
    
    if (!modified) {
      console.log(`  SKIP: Could not modify ${category} - needs manual review`);
    }
  }
}

// ============================================================
// FIX STRATEGY 2: Add links to sibling pages  
// ============================================================
function fixSiblingPages() {
  console.log('\n--- Fix 2: Adding cross-links between sibling pages ---\n');
  
  for (const fix of LINK_FIXES) {
    const orphanRoute = 'src/app' + fix.orphan + '/page.tsx';
    const absPath = path.join(process.cwd(), orphanRoute);
    
    if (!fileExists(absPath)) {
      console.log(`  SKIP: ${orphanRoute} not found`);
      continue;
    }
    
    let content = readFile(absPath);
    if (!content) continue;
    
    // Check if orphan page already has outgoing links to siblings
    let existingLinks = 0;
    for (const sibling of fix.siblings) {
      if (content.includes(`href="${sibling}"`) || content.includes(`href='${sibling}'`)) {
        existingLinks++;
      }
    }
    
    if (existingLinks >= 2) {
      console.log(`  OK: ${fix.orphan} already has ${existingLinks} links to siblings`);
      continue;
    }
    
    // Add sibling cross-links to the orphan page
    // For love letters pages
    if (fix.orphan.startsWith('/love-letters/')) {
      // These pages use LoveLettersCategoryPage component - we need to check if data provides links
      if (content.includes('LoveLettersCategoryPage')) {
        console.log(`  NOTE: ${fix.orphan} uses LoveLettersCategoryPage - check data source`);
        continue;
      }
    }
    
    // For proposal sub-pages
    if (fix.orphan.startsWith('/proposal-ideas/') && !fix.orphan.includes('/page/')) {
      // Add links to sibling proposal categories in the page
      const siblingLinks = fix.siblings.map(s => {
        const sibLabel = s.replace('/proposal-ideas/', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        return `          <Link href="${s}" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-sm transition-all">${sibLabel}</Link>`;
      }).join('\n');
      
      const relatedSection = `
      {/* Related Proposal Categories */}
      <section className="mb-8 mt-8">
        <h2 className="text-xl font-semibold text-white mb-4">More Proposal Styles</h2>
        <div className="flex flex-wrap gap-3">
${siblingLinks}
        </div>
      </section>
`;
      
      // Find the end of the page component return
      const pattern = /(\s*<\/div>\s*\n\s*\);\s*\n\s*\})/;
      if (pattern.test(content)) {
        content = content.replace(pattern, relatedSection + '$1');
        writeFile(absPath, content);
        console.log(`  ADDED sibling links to ${fix.orphan}`);
      }
    }
    
    // For couple-adventures sub-pages (Coming Soon placeholders)
    if (fix.orphan.startsWith('/couple-adventures/')) {
      // These use ComingSoonPlaceholder - add a sibling links section after </ComingSoonPlaceholder>
      const siblingLinks = fix.siblings.map(s => {
        const sibLabel = s.replace('/couple-adventures/', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        return `          <Link href="${s}" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-sm transition-all">${sibLabel}</Link>`;
      }).join('\n');
      
      const relatedSection = `
      {/* Related Adventures */}
      <section className="mb-8 mt-8">
        <h2 className="text-xl font-semibold text-white mb-4">Explore More Adventures</h2>
        <div className="flex flex-wrap gap-3">
${siblingLinks}
        </div>
      </section>
`;
      
      // These pages export a simple function, add links before the closing
      const pattern = /(\s*\);\s*\n\s*\})$/;
      if (pattern.test(content)) {
        content = content.replace(pattern, relatedSection + '\n  </div>\n' + '$1');
        writeFile(absPath, content);
        console.log(`  ADDED sibling links to ${fix.orphan}`);
      }
    }
  }
}

// ============================================================
// FIX STRATEGY 3: Add links to /company page
// ============================================================
function fixCompanyPage() {
  console.log('\n--- Fix 3: Adding links to /company page ---\n');
  
  // /company just re-exports /about
  // Add links from /about to /company and vice versa
  const aboutPath = 'src/app/about/page.tsx';
  const absPath = path.join(process.cwd(), aboutPath);
  
  if (fileExists(absPath)) {
    let content = readFile(absPath);
    if (content && !content.includes('href="/company"')) {
      // Add company link to about page
      content = content.replace(
        /(<\/article>|<\/main>|<\/div>\s*\n\s*\);\s*\n\s*\})/,
        `\n      <Link href="/company" className="text-sm text-white/40 hover:text-white/60 transition-colors">Company Info</Link>\n$1`
      );
      writeFile(absPath, content);
      console.log('  ADDED link from /about to /company');
    } else {
      console.log('  OK: /about already links to /company');
    }
  }
}

// ============================================================
// FIX STRATEGY 4: Add links from Navbar/Footer
// ============================================================
function fixNavbarFooter() {
  console.log('\n--- Fix 4: Checking Navbar and Footer for missing links ---\n');
  
  const navbarPath = 'src/components/layout/Navbar.tsx';
  const absPath = path.join(process.cwd(), navbarPath);
  
  if (fileExists(absPath)) {
    let content = readFile(absPath);
    if (content) {
      let missing = [];
      if (!content.includes('href="/love-stories/college-love-stories"')) missing.push('/love-stories/college-love-stories');
      if (!content.includes('href="/proposal-ideas/adventure-proposals"')) missing.push('/proposal-ideas/adventure-proposals');
      
      if (missing.length > 0) {
        console.log(`  Missing navbar links: ${missing.join(', ')}`);
      } else {
        console.log('  OK: Navbar has links to orphan pages');
      }
    }
  }
}

// ============================================================
// RUN ALL FIXES
// ============================================================
fixParentCategoryPages();
fixSiblingPages();
fixCompanyPage();
fixNavbarFooter();

console.log('\n=== DONE: Orphan page fixes applied ===\n');
console.log('Next step: Re-run audit to verify fixes\n');