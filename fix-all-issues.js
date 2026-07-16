#!/usr/bin/env node

/**
 * Comprehensive Fix Script
 * 
 * Fixes all remaining issues from the deployment
 */

const fs = require('fs');
const path = require('path');

let fixCount = 0;

console.log('Fixing all remaining deployment issues...\n');

// Files with known issues that need fixing
const filesToFix = [
  'src/app/quotes/page.tsx',
  'src/app/gifts/valentines-day-gifts/page.tsx',
  'src/app/love-letters/valentines-love-letters/page.tsx'
];

filesToFix.forEach(filePath => {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Fix 1: Remove duplicate title: lines
    content = content.replace(/title:\s*\n\s*title:\s*"/, 'title: optimizedTitle || "');
    
    // Fix 2: Fix quotes in string by using backticks if needed
    // Replace double title declarations
    content = content.replace(/(\s+)title:\s*\n\s*title:\s*"([^"]+)"/, 
      `$1title: optimizedTitle || "$2"`);
    
    // Fix 3: Add getSEOTitle import if missing
    if (!content.includes('getSEOTitle')) {
      if (content.includes('import { Metadata }')) {
        content = content.replace(
          `import { Metadata }`,
          `import { Metadata } from 'next';\nimport { getSEOTitle } from '@/lib/seo-utils'`
        );
      } else if (content.includes(`import { Metadata } from 'next'`)) {
        content = content.replace(
          `import { Metadata } from 'next'`,
          `import { Metadata } from 'next';\nimport { getSEOTitle } from '@/lib/seo-utils'`
        );
      }
    }
    
    // Fix 4: Add const optimizedTitle line if missing
    if (!content.includes('const optimizedTitle = getSEOTitle(__filename)')) {
      const metadataMatch = content.match(/export\s+const\s+metadata\s*:/);
      if (metadataMatch) {
        const metadataPos = content.indexOf(metadataMatch[0]);
        const lineStart = content.lastIndexOf('\n', metadataPos) + 1;
        const indentation = content.slice(lineStart, metadataPos).match(/^\s*/)[0];
        content = content.slice(0, lineStart) + 
                  `${indentation}const optimizedTitle = getSEOTitle(__filename);\n` +
                  content.slice(lineStart);
      }
    }
    
    fs.writeFileSync(filePath, content, 'utf8');
    fixCount++;
    console.log(`✓ Fixed: ${filePath}`);
    
  } catch (error) {
    console.log(`✗ Error fixing ${filePath}: ${error.message}`);
  }
});

console.log(`\n✅ Fixed ${fixCount} problematic files`);
