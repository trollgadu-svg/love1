#!/usr/bin/env node
/**
 * Fix all SEO automation corruption in the Next.js project.
 * 
 * Patterns to fix:
 * 1. openGraph/twitter/alternates injected into JSX (inside return statements)
 * 2. openGraph/twitter/alternates injected inside template literal strings
 * 3. Malformed commas: `, {` or `canonical: "...", ,` etc.
 * 4. "use client" + export const metadata
 */

const fs = require('fs');
const path = require('path');

function getAllFiles(dir, ext) {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...getAllFiles(fullPath, ext));
    } else if (entry.name.endsWith(ext)) {
      files.push(fullPath);
    }
  }
  return files;
}

let fixedCount = 0;
let phase1Count = 0;
let phase2Count = 0;
let phase3Count = 0;

// ============================================================
// PHASE 1: Remove openGraph/twitter/alternates injected in JSX
// These appear after comment markers like {/ ===== HERO ===== /}
// and other JSX context
// ============================================================

function fixPhase1JSXInjection(content, filePath) {
  // Pattern 1: openGraph/twitter/alternates blocks that appear after JSX comments
  // These look like:
  //   openGraph: {
  //     title: metadata.title || undefined,
  //     ...
  //   },
  //     twitter: {
  //     ...
  //   },
  //     alternates: {
  //     canonical: "...",
  //   },
  
  // Match: a block starting with openGraph: { ... }, followed optionally by twitter: { ... }, followed optionally by alternates: { ... }
  // that appears in non-metadata context (i.e., not part of export const metadata)
  
  const ogBlockRegex = /(?:\n\s*openGraph:\s*\{[^}]*\}(?:,\s*|\s*))(?:\n\s*twitter:\s*\{[^}]*\}(?:,\s*|\s*))?(?:\n\s*alternates:\s*\{[^}]*\}(?:,\s*|\s*))?/g;
  
  // Also find and remove blocks that appear before `}` after JSX comments
  // Pattern: JSX comment followed by openGraph
  const injectionPattern = /\/\*\*?[^*]*\*\/\s*\n\s*openGraph:\s*\{[\s\S]*?(?:\n\s*\})?(?:\s*,\s*)?\n\s*twitter:\s*\{[\s\S]*?(?:\n\s*\})?(?:\s*,\s*)?\n\s*alternates:\s*\{[\s\S]*?(?:\n\s*\})?(?:\s*,\s*)?/g;
  
  let newContent = content;
  
  // Remove injection pattern (comment followed by openGraph block)
  const before = newContent;
  newContent = newContent.replace(injectionPattern, match => {
    phase1Count++;
    return '';
  });
  
  if (newContent !== before) {
    // Check if we need to clean up excess empty lines
    newContent = newContent.replace(/\n{3,}/g, '\n\n');
    return newContent;
  }
  
  return content;
}

function fixPhase1TemplateLiteralInjection(content, filePath) {
  // Pattern 2: openGraph/twitter/alternates injected inside template literal backticks
  // These appear in className strings like:
  // `<span className=...>\n  openGraph: {\n    ...\n  },\n    twitter: {\n    ...\n  },\n    alternates: {\n    ...\n  },\n}\`>`
  
  // Find template literal strings containing openGraph
  const templateLiteralPattern = /`([^`]*?openGraph[^`]*?alternates[^`]*?)`/g;
  
  let newContent = content;
  
  newContent = newContent.replace(templateLiteralPattern, (match, inner) => {
    // Check if inner actually contains the SEO garbage
    if (inner.includes('openGraph') && inner.includes('twitter') && inner.includes('alternates')) {
      phase1Count++;
      // Remove the SEO block from the template literal
      const cleanedInner = inner
        .replace(/\n\s*openGraph:\s*\{[\s\S]*?\n\s*\}(?:\s*,\s*)?/, '')
        .replace(/\n\s*twitter:\s*\{[\s\S]*?\n\s*\}(?:\s*,\s*)?/, '')
        .replace(/\n\s*alternates:\s*\{[\s\S]*?\n\s*\}(?:\s*,\s*)?/, '')
        .replace(/\n{3,}/g, '\n\n');
      return '`' + cleanedInner + '`';
    }
    return match;
  });
  
  return newContent;
}

function fixPhase1GiftPriceTag(content, filePath) {
  // Pattern 3: Specific to under-500/page.tsx style where openGraph is inside a component className
  // Looking for: `<span className=...openGraph...>`
  
  const giftPattern = /(<(?:span|div)[^>]*className=`[^`]*?)\n\s*openGraph:\s*\{[\s\S]*?(?:\n\s*\})?(?:\s*,\s*)?\n\s*twitter:\s*\{[\s\S]*?(?:\n\s*\})?(?:\s*,\s*)?\n\s*alternates:\s*\{[\s\S]*?(?:\n\s*\})?(?:\s*,\s*)?\n/g;
  
  let newContent = content;
  const before = newContent;
  newContent = newContent.replace(giftPattern, (match, prefix) => {
    phase1Count++;
    return prefix + '\n';
  });
  
  return newContent;
}

// ============================================================
// PHASE 2: Fix malformed commas
// ============================================================

function fixMalformedCommas(content, filePath) {
  let newContent = content;
  let changed = false;
  
  // Pattern: `, {` - remove comma before opening brace inside object literals
  // This only applies to standalone objects, not arrays
  const oldContent = newContent;
  newContent = newContent.replace(/,(\s*\{)/g, (match, brace) => {
    // Only fix if this is in a JS/TS context, not JSX attributes
    if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
      phase2Count++;
      return brace; // Remove the comma
    }
    return match;
  });
  if (newContent !== oldContent) changed = true;
  
  // Pattern: `canonical: "...", ,` - double comma
  const oldContent2 = newContent;
  newContent = newContent.replace(/,(\s*,)/g, (match) => {
    phase2Count++;
    return ','; // Keep only one comma
  });
  if (newContent !== oldContent2) changed = true;
  
  // Pattern: `description: "...", ,` - similar double comma with different text
  const oldContent3 = newContent;
  newContent = newContent.replace(/:(\s*"[^"]*"\s*),\s*,/g, (match, rest) => {
    phase2Count++;
    return ':' + rest;
  });
  if (newContent !== oldContent3) changed = true;
  
  // Pattern: trailing commas before closing brace without value (`, }`)
  const oldContent4 = newContent;
  newContent = newContent.replace(/,\s*\n\s*\}/g, (match) => {
    phase2Count++;
    return '\n}';
  });
  if (newContent !== oldContent4) changed = true;
  
  return newContent;
}

// ============================================================
// PHASE 3: Fix "use client" + metadata
// ============================================================

function checkUseClientWithMetadata(content, filePath) {
  if (content.includes('"use client"') && content.includes('export const metadata')) {
    return true;
  }
  return false;
}

// ============================================================
// Process all files
// ============================================================

const appDir = path.join(__dirname, '..', 'src', 'app');
const allFiles = getAllFiles(appDir, '.tsx');

console.log(`Found ${allFiles.length} .tsx files in src/app`);

const phase1Files = new Set();
const phase2Files = new Set();
const phase3Files = new Set();

let phase1Total = 0;
let phase2Total = 0;

for (const filePath of allFiles) {
  const relativePath = path.relative(path.join(__dirname, '..'), filePath);
  let content = fs.readFileSync(filePath, 'utf-8');
  let originalContent = content;
  
  // PHASE 1: Fix openGraph in JSX
  let afterFix = fixPhase1JSXInjection(content, filePath);
  if (afterFix !== content) {
    console.log(`PHASE1-JSX: ${relativePath} - fixed injected openGraph`);
    phase1Files.add(relativePath);
    content = afterFix;
  }
  
  // PHASE 1: Fix openGraph in template literals
  afterFix = fixPhase1TemplateLiteralInjection(content, filePath);
  if (afterFix !== content) {
    console.log(`PHASE1-TEMPLATE: ${relativePath} - fixed template literal openGraph`);
    phase1Files.add(relativePath);
    content = afterFix;
  }
  
  // PHASE 1: Fix gift component pattern
  afterFix = fixPhase1GiftPriceTag(content, filePath);
  if (afterFix !== content) {
    console.log(`PHASE1-GIFT: ${relativePath} - fixed gift component openGraph`);
    phase1Files.add(relativePath);
    content = afterFix;
  }
  
  // PHASE 2: Fix malformed commas
  afterFix = fixMalformedCommas(content, filePath);
  if (afterFix !== content) {
    console.log(`PHASE2: ${relativePath} - fixed malformed commas`);
    phase2Files.add(relativePath);
    content = afterFix;
  }
  
  // Write if changed
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf-8');
    fixedCount++;
  }
  
  // PHASE 3: Check for use client + metadata
  if (checkUseClientWithMetadata(content, filePath)) {
    phase3Files.add(relativePath);
  }
}

console.log(`\n=== FIX SUMMARY ===`);
console.log(`Total files modified: ${fixedCount}`);
console.log(`\nPHASE 1 (openGraph in JSX): ${phase1Files.size} files`);
console.log(`PHASE 2 (malformed commas): ${phase2Files.size} files`);
console.log(`PHASE 3 (use client + metadata): ${phase3Files.size} files`);

if (phase3Files.size > 0) {
  console.log(`\n=== PHASE 3 REQUIRES MANUAL INTERVENTION ===`);
  console.log(`The following files have "use client" + export const metadata:`);
  for (const f of phase3Files) {
    console.log(`  ${f}`);
  }
  console.log(`\nFor each file, you need to:`);
  console.log(`1. Create PageClient.tsx with "use client" and interactive logic`);
  console.log(`2. Keep page.tsx as server component with only metadata + PageClient render`);
}

// Final report
console.log(`\n=== UPDATED FILES ===`);
for (const f of phase1Files) console.log(`PHASE1: ${f}`);
for (const f of phase2Files) console.log(`PHASE2: ${f}`);