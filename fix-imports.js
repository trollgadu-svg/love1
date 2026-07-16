#!/usr/bin/env node

/**
 * Fix Import Statements Script
 * 
 * Fixes malformed imports created by the previous deployment script
 */

const fs = require('fs');
const path = require('path');

let fixCount = 0;
let errorCount = 0;

console.log('Fixing malformed import statements...\n');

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

pageFiles.forEach((filePath, index) => {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;
    
    // Fix the malformed import pattern: import type { Metadata }\nimport { getSEOTitle } from '@/lib/seo-utils'; from "next";
    if (content.includes(`import { getSEOTitle } from '@/lib/seo-utils'; from "next"`)) {
      content = content.replace(
        `import type { Metadata }\nimport { getSEOTitle } from '@/lib/seo-utils'; from "next";`,
        `import type { Metadata } from "next";\nimport { getSEOTitle } from '@/lib/seo-utils';`
      );
      changed = true;
      fixCount++;
      console.log(`✓ Fixed: ${path.dirname(filePath)}`);
    }
    
    if (changed) {
      fs.writeFileSync(filePath, content, 'utf8');
    }
  } catch (error) {
    errorCount++;
    console.log(`✗ Error in ${path.dirname(filePath)}: ${error.message}`);
  }
});

console.log(`\n✅ Fixed ${fixCount} files`);
if (errorCount > 0) {
  console.log(`⚠ Errors: ${errorCount}`);
}

process.exit(errorCount > 0 ? 1 : 0);
