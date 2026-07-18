#!/usr/bin/env node
/**
 * PHASE 33 — Comprehensive Production Audit
 * 
 * Audits the entire codebase for optimization opportunities.
 * Generates a report before any changes are made.
 */

const fs = require('fs');
const path = require('path');

const SRC_DIR = path.join(__dirname, 'src');
const APP_DIR = path.join(SRC_DIR, 'app');
const COMP_DIR = path.join(SRC_DIR, 'components');

const report = {
  useClientFiles: [],
  heavyImports: {},
  largeDataFiles: [],
  componentSizes: [],
  totalFiles: 0,
  totalUseClient: 0,
};

function findFiles(dir, pattern) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory() && !entry.name.startsWith('node_modules') && !entry.name.startsWith('.next') && !entry.name.startsWith('.git')) {
        results.push(...findFiles(fullPath, pattern));
      } else if (entry.isFile() && entry.name.match(pattern)) {
        results.push(fullPath);
      }
    }
  } catch (e) {}
  return results;
}

// 1. Find all "use client" files
const tsxFiles = findFiles(SRC_DIR, /\.tsx$/);
report.totalFiles = tsxFiles.length;

for (const file of tsxFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const relPath = path.relative(SRC_DIR, file);
  
  // Check for "use client"
  if (content.includes("'use client'") || content.includes('"use client"')) {
    report.totalUseClient++;
    
    // Determine if it actually needs client features
    const needsState = content.includes('useState') || content.includes('useReducer');
    const needsEffect = content.includes('useEffect') || content.includes('useLayoutEffect');
    const needsBrowser = content.includes('window.') || content.includes('document.') || content.includes('localStorage');
    const needsEvents = content.includes('onClick') || content.includes('onSubmit') || content.includes('onChange');
    const needsRef = content.includes('useRef');
    const needsContext = content.includes('useContext');
    const needsAnimation = content.includes('framer-motion') || content.includes('motion.');
    
    const hasClientNeed = needsState || needsEffect || needsBrowser || needsEvents || needsRef || needsContext || needsAnimation;
    
    report.useClientFiles.push({
      file: relPath,
      sizeKB: Math.round(Buffer.byteLength(content, 'utf8') / 1024),
      needsState, needsEffect, needsBrowser, needsEvents, needsRef, needsContext, needsAnimation,
      hasClientNeed,
      canBeServer: !hasClientNeed,
    });
  }
  
  // Check for heavy imports
  const heavyLibs = ['framer-motion', 'three', '@react-three', 'react-confetti', 'lucide-react', 'react-icons'];
  for (const lib of heavyLibs) {
    if (content.includes(`from '${lib}'`) || content.includes(`from "${lib}"`)) {
      if (!report.heavyImports[lib]) report.heavyImports[lib] = [];
      report.heavyImports[lib].push(relPath);
    }
  }
  
  // Check file size
  const sizeKB = Buffer.byteLength(content, 'utf8') / 1024;
  if (sizeKB > 20) {
    report.componentSizes.push({ file: relPath, sizeKB: Math.round(sizeKB) });
  }
}

// 2. Find large data files
const dataFiles = findFiles(SRC_DIR, /\.(ts|js|json)$/);
for (const file of dataFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const sizeKB = Buffer.byteLength(content, 'utf8') / 1024;
  if (sizeKB > 50) {
    report.largeDataFiles.push({
      file: path.relative(SRC_DIR, file),
      sizeKB: Math.round(sizeKB),
    });
  }
}

// 3. Sort and display
report.useClientFiles.sort((a, b) => a.canBeServer === b.canBeServer ? 0 : a.canBeServer ? 1 : -1);
report.componentSizes.sort((a, b) => b.sizeKB - a.sizeKB);
report.largeDataFiles.sort((a, b) => b.sizeKB - a.sizeKB);

// 4. Generate report
console.log('========================================');
console.log('PHASE 33 — PRODUCTION AUDIT REPORT');
console.log('========================================');
console.log(`\nTotal .tsx files: ${report.totalFiles}`);
console.log(`Total "use client" files: ${report.totalUseClient}`);
console.log(`Can be Server Component: ${report.useClientFiles.filter(f => f.canBeServer).length}`);
console.log(`\n--- HEAVY IMPORTS ---`);
for (const [lib, files] of Object.entries(report.heavyImports)) {
  console.log(`\n${lib}: ${files.length} files`);
  files.slice(0, 5).forEach(f => console.log(`  ${f}`));
  if (files.length > 5) console.log(`  ... and ${files.length - 5} more`);
}

console.log(`\n--- LARGE DATA FILES (>50KB) ---`);
report.largeDataFiles.slice(0, 15).forEach(f => console.log(`  ${f.sizeKB}KB ${f.file}`));

console.log(`\n--- LARGE COMPONENTS (>20KB) ---`);
report.componentSizes.slice(0, 15).forEach(f => console.log(`  ${f.sizeKB}KB ${f.file}`));

console.log(`\n--- CANDIDATES FOR SERVER COMPONENT ---`);
report.useClientFiles.filter(f => f.canBeServer).slice(0, 20).forEach(f => {
  console.log(`  ${f.file} (${f.sizeKB}KB)`);
});

// Save report
fs.writeFileSync('phase33-audit-report.json', JSON.stringify(report, null, 2));
console.log('\n✅ Report saved to phase33-audit-report.json');