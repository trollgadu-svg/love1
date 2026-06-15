#!/usr/bin/env node
/**
 * PRECISE fix: ONLY removes openGraph/twitter/alternates injected into JSX.
 * Does NOT touch commas or any other code.
 */

const fs = require('fs');

function loadFile(p) {
  try { return fs.readFileSync(p, 'utf-8'); } catch(e) { return null; }
}

function saveFile(p, c) {
  fs.writeFileSync(p, c, 'utf-8');
}

// ================================================================
// Pattern A: Comment-block then openGraph/twitter/alternates block
// These appear in JSX return() after {/* ===== HERO ===== */}
// ================================================================

function removePatternA(content) {
  // Matches:
  //       {/* ===== HERO ===== */
  //   openGraph: {
  //     title: ...,
  //     ...
  //   },
  //     twitter: {
  //     card: ...,
  //     ...
  //   },
  //     alternates: {
  //     canonical: "...",
  //   },
  // }
  
  const regex = /\/\*\*?[^*]*\*\/\s*\r?\n\s*openGraph:\s*\{[\s\S]*?\n\s*twitter:\s*\{[\s\S]*?\n\s*alternates:\s*\{[\s\S]*?\n\s*\}/g;
  return content.replace(regex, '');
}

// ================================================================
// Pattern B: openGraph block inside a template literal className
// ================================================================

function removePatternB(content) {
  // Find template literals containing openGraph...alternates
  const regex = /`([^`]*?)openGraph:\s*\{[\s\S]*?alternates:\s*\{[\s\S]*?\n\s*\}/g;
  
  return content.replace(regex, (match, before) => {
    // Find the last "real" content before the SEO block
    // Keep the opening backtick and content before the SEO injection
    const lines = before.split('\n');
    // Remove lines from openGraph onwards
    const cleanedLines = [];
    for (const line of lines) {
      if (line.trim().startsWith('openGraph:')) break;
      if (line.trim().startsWith('twitter:')) break;
      if (line.trim().startsWith('alternates:')) break;
      cleanedLines.push(line);
    }
    return '`' + cleanedLines.join('\n');
  });
}

// ================================================================
// Files known to have Pattern A (openGraph after JSX comment)
// ================================================================
const patternAFiles = [
  'src/app/about/page.tsx',
  'src/app/contact/page.tsx',
  'src/app/disclaimer/page.tsx',
  'src/app/privacy-policy/page.tsx',
  'src/app/terms-and-conditions/page.tsx',
  'src/app/gifts/under-10000/page.tsx',
];

// ================================================================
// Files known to have Pattern B (openGraph inside template literal)
// ================================================================
const patternBFiles = [
  'src/app/gifts/under-500/page.tsx',
  'src/app/gifts/under-1000/page.tsx',
  'src/app/gifts/under-2000/page.tsx',
];

console.log('=== PHASE 1: Removing openGraph/twitter/alternates from JSX ===\n');

let totalFixed = 0;

// Fix Pattern A files
for (const relPath of patternAFiles) {
  const fullPath = `c:/Users/saiww/loveverse-frontend/${relPath}`;
  const content = loadFile(fullPath);
  if (!content) {
    console.log(`SKIP (not found): ${relPath}`);
    continue;
  }
  
  const fixed = removePatternA(content);
  if (fixed !== content) {
    saveFile(fullPath, fixed);
    totalFixed++;
    console.log(`FIXED: ${relPath}`);
  } else {
    console.log(`NO CHANGE: ${relPath}`);
  }
}

// Fix Pattern B files
for (const relPath of patternBFiles) {
  const fullPath = `c:/Users/saiww/loveverse-frontend/${relPath}`;
  const content = loadFile(fullPath);
  if (!content) {
    console.log(`SKIP (not found): ${relPath}`);
    continue;
  }
  
  const fixed = removePatternB(content);
  if (fixed !== content) {
    saveFile(fullPath, fixed);
    totalFixed++;
    console.log(`FIXED: ${relPath}`);
  } else {
    console.log(`NO CHANGE: ${relPath}`);
  }
}

// Also check all files for any other occurrences
const path = require('path');
const baseDir = 'c:/Users/saiww/loveverse-frontend/src/app';

function getAllFiles(dir) {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...getAllFiles(fp));
    else if (entry.name.endsWith('.tsx')) files.push(fp);
  }
  return files;
}

const allTsx = getAllFiles(baseDir);
let additionalFixes = 0;

for (const fp of allTsx) {
  const relPath = path.relative('c:/Users/saiww/loveverse-frontend', fp);
  if (patternAFiles.includes(relPath) || patternBFiles.includes(relPath)) continue;
  
  const content = loadFile(fp);
  if (!content) continue;
  
  const afterA = removePatternA(content);
  const afterB = removePatternB(afterA);
  
  if (afterB !== content) {
    saveFile(fp, afterB);
    additionalFixes++;
    console.log(`ADDITIONAL FIX: ${relPath}`);
  }
}

console.log(`\n=== SUMMARY ===`);
console.log(`Known files fixed: ${totalFixed}`);
console.log(`Additional files fixed: ${additionalFixes}`);
console.log(`Total: ${totalFixed + additionalFixes}`);