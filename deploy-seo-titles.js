#!/usr/bin/env node

/**
 * Automated SEO Title Deployment Script
 * 
 * This script automatically updates all page files to use getSEOTitle(__filename)
 * from seo-top-titles.json
 * 
 * Usage: node deploy-seo-titles.js
 */

const fs = require('fs');
const path = require('path');

// Load optimized titles
const seoData = JSON.parse(fs.readFileSync('seo-top-titles.json', 'utf8'));

// Map of file paths to optimized titles
const titleMap = {};
seoData.titles.forEach(entry => {
  const normalizedPath = entry.file.replace(/\\/g, '/');
  titleMap[normalizedPath] = entry.title;
});

let successCount = 0;
let skipCount = 0;
let errorCount = 0;
const errors = [];

console.log('╔════════════════════════════════════════════════════════════╗');
console.log('║     AUTOMATED SEO TITLE DEPLOYMENT SCRIPT                  ║');
console.log('║     Updating all page files with getSEOTitle()            ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

// Find all page.tsx files
function findPageFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      if (!file.startsWith('.') && file !== 'node_modules') {
        findPageFiles(filePath, fileList);
      }
    } else if (file === 'page.tsx') {
      fileList.push(filePath);
    }
  });
  
  return fileList;
}

const pageFiles = findPageFiles('src/app');
console.log(`📋 Found ${pageFiles.length} page files to process\n`);

pageFiles.forEach((filePath, index) => {
  try {
    const normalizedPath = filePath.replace(/\\/g, '/');
    const optimizedTitle = titleMap[normalizedPath];
    
    // Skip if no optimized title found
    if (!optimizedTitle) {
      skipCount++;
      console.log(`⊘ [${index + 1}/${pageFiles.length}] SKIP: ${path.dirname(filePath)}`);
      return;
    }
    
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;
    
    // Check if already has getSEOTitle
    if (content.includes('getSEOTitle')) {
      skipCount++;
      console.log(`⊘ [${index + 1}/${pageFiles.length}] SKIP (already updated): ${path.dirname(filePath)}`);
      return;
    }
    
    // Add import if not present
    if (!content.includes("import { getSEOTitle }")) {
      // Find the first import statement
      const importMatch = content.match(/import\s+{[^}]*}\s+from\s+['"][^'"]+['"]/);
      if (importMatch) {
        const insertPos = content.indexOf(importMatch[0]) + importMatch[0].length;
        content = content.slice(0, insertPos) + 
                  `\nimport { getSEOTitle } from '@/lib/seo-utils';` + 
                  content.slice(insertPos);
      } else if (content.includes('import type { Metadata }')) {
        const insertPos = content.indexOf('import type { Metadata }') + 
                         'import type { Metadata }'.length;
        content = content.slice(0, insertPos) + 
                  `\nimport { getSEOTitle } from '@/lib/seo-utils';` + 
                  content.slice(insertPos);
      }
    }
    
    // Add const optimizedTitle = getSEOTitle(__filename);
    // Find the line with export const metadata
    const metadataMatch = content.match(/export\s+const\s+metadata\s*:/);
    if (metadataMatch) {
      const insertPos = content.indexOf(metadataMatch[0]);
      const lineStart = content.lastIndexOf('\n', insertPos) + 1;
      
      const indentation = content.slice(lineStart, insertPos).match(/^\s*/)[0];
      
      // Check if getSEOTitle already defined
      if (!content.includes('const optimizedTitle = getSEOTitle(__filename)')) {
        content = content.slice(0, lineStart) + 
                  `${indentation}const optimizedTitle = getSEOTitle(__filename);\n` +
                  content.slice(lineStart);
      }
    }
    
    // Update title in metadata
    // Look for pattern: title: "..." or title: \n "..."
    const titleRegex = /title\s*:\s*["']([^"']+)["']/;
    if (titleRegex.test(content)) {
      content = content.replace(
        titleRegex,
        `title: optimizedTitle || "${optimizedTitle}"`
      );
    } else {
      // Try multiline pattern
      const multilineTitleRegex = /title\s*:\s*\n\s*["']([^"']+)["']/;
      if (multilineTitleRegex.test(content)) {
        content = content.replace(
          multilineTitleRegex,
          `title: optimizedTitle || "${optimizedTitle}"`
        );
      }
    }
    
    // Write back if changed
    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      successCount++;
      console.log(`✓ [${index + 1}/${pageFiles.length}] UPDATED: ${path.dirname(filePath)}`);
      console.log(`     Title: ${optimizedTitle.substring(0, 60)}...`);
    } else {
      skipCount++;
      console.log(`⊘ [${index + 1}/${pageFiles.length}] NO CHANGES: ${path.dirname(filePath)}`);
    }
    
  } catch (error) {
    errorCount++;
    errors.push({ file: filePath, error: error.message });
    console.log(`✗ [${index + 1}/${pageFiles.length}] ERROR: ${path.dirname(filePath)}`);
    console.log(`     ${error.message}`);
  }
});

// Summary
console.log(`\n\n╔════════════════════════════════════════════════════════════╗`);
console.log(`║                    DEPLOYMENT SUMMARY                      ║`);
console.log(`╚════════════════════════════════════════════════════════════╝\n`);

console.log(`Total Files Processed: ${pageFiles.length}`);
console.log(`✓ Successfully Updated: ${successCount}`);
console.log(`⊘ Skipped (no changes): ${skipCount}`);
console.log(`✗ Errors: ${errorCount}`);

if (errorCount > 0) {
  console.log(`\n⚠ Errors encountered:`);
  errors.forEach(e => {
    console.log(`  - ${e.file}: ${e.error}`);
  });
}

console.log(`\n✅ Deployment Status:`);
if (errorCount === 0) {
  console.log(`   All files processed successfully!`);
} else {
  console.log(`   Completed with ${errorCount} error(s) - review above`);
}

console.log(`\n📊 Next Steps:`);
console.log(`   1. Review updated files: git diff src/app`);
console.log(`   2. Run build test: npm run build`);
console.log(`   3. If successful, commit changes`);
console.log(`   4. Deploy to production`);
console.log(`   5. Monitor CTR in Google Search Console\n`);

// Return exit code
process.exit(errorCount > 0 ? 1 : 0);
