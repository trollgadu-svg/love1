#!/usr/bin/env node
/**
 * PRECISE fix for SEO automation corruption.
 * 
 * PATTERN 1: Remove openGraph/twitter/alternates blocks injected inside JSX return()
 * PATTERN 2: Remove openGraph/twitter/alternates blocks injected inside template literals
 * PATTERN 3: Remove "use client" + export const metadata -> split into page.tsx + PageClient.tsx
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

const appDir = path.join(__dirname, '..', 'src', 'app');
const allFiles = getAllFiles(appDir, '.tsx');

const phase1JSXFiles = [];
const phase1TemplateFiles = [];
const phase3Files = [];
let totalFixed = 0;

for (const filePath of allFiles) {
  const relativePath = path.relative(path.join(__dirname, '..'), filePath);
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // ============================================================
  // PATTERN 1: Remove openGraph blocks injected inside JSX return()
  // These appear after JSX comments like {/ ===== HERO ===== /}
  // The block looks like:
  //   openGraph: { ... },
  //   twitter: { ... },
  //   alternates: { canonical: "..." },
  // ============================================================
  
  // Find: JSX comment followed by openGraph: { ... multi-line block }
  const jsxInjectionRegex = /\/\*\*?[^*]*\*\/\s*\n\s*openGraph:\s*\{[\s\S]*?(?:\n\s*\})\s*,?\s*\n\s*twitter:\s*\{[\s\S]*?(?:\n\s*\})\s*,?\s*\n\s*alternates:\s*\{[\s\S]*?(?:\n\s*\})\s*,?/g;
  
  let newContent = content;
  const originalContent = newContent;
  
  let jsxMatches = 0;
  newContent = newContent.replace(jsxInjectionRegex, (match) => {
    jsxMatches++;
    return '';
  });
  
  // Also handle partial blocks where only alternates remains (like what happened after the first script ran)
  // Remove stray `{ canonical: "..." }` blocks that appear outside of objects
  const strayCanonicalRegex = /\{\s*\n\s*canonical:\s*"[^"]*"\s*\n\s*\}\s*\n\s*\}/g;
  newContent = newContent.replace(strayCanonicalRegex, '');
  
  if (jsxMatches > 0) {
    phase1JSXFiles.push({ file: relativePath, matches: jsxMatches });
    console.log(`PATTERN1: ${relativePath} - removed ${jsxMatches} injected openGraph blocks`);
  }
  
  // ============================================================
  // PATTERN 2: Remove openGraph blocks injected inside template literals
  // These appear inside backtick strings like:
  // `<span className=...>\n  openGraph: {...`
  // ============================================================
  
  const templateRegex = /`([^`]*?)openGraph:\s*\{[\s\S]*?alternates:\s*\{[\s\S]*?\n\s*\}(?:\s*,?\s*|\s*)\n([^`]*?)`/g;
  let tplMatches = 0;
  
  newContent = newContent.replace(templateRegex, (match, before, after) => {
    tplMatches++;
    // Clean up the template literal, keeping only text before/after the SEO block
    // Find actual content before the SEO block started
    let cleanedBefore = before.replace(/\n\s*openGraph[\s\S]*$/, '');
    // Trim trailing whitespace/newlines
    cleanedBefore = cleanedBefore.replace(/\s+$/, '');
    return '`' + cleanedBefore + '\n' + after + '`';
  });
  
  if (tplMatches > 0) {
    phase1TemplateFiles.push({ file: relativePath, matches: tplMatches });
    console.log(`PATTERN2: ${relativePath} - removed ${tplMatches} template literal openGraph blocks`);
  }
  
  // Clean up excess blank lines
  newContent = newContent.replace(/\n{4,}/g, '\n\n\n');
  
  // ============================================================
  // Write changes if modified
  // ============================================================
  
  if (newContent !== originalContent) {
    fs.writeFileSync(filePath, newContent, 'utf-8');
    totalFixed++;
  }
  
  // ============================================================
  // Phase 3 Detection: Check for "use client" + export const metadata
  // ============================================================
  
  if (content.includes('"use client"') && content.includes('export const metadata')) {
    phase3Files.push(relativePath);
    console.log(`PATTERN3: ${relativePath} - "use client" + export const metadata`);
  }
}

console.log(`\n========================================`);
console.log(`FIX SUMMARY`);
console.log(`========================================`);
console.log(`Total files modified: ${totalFixed}`);
console.log(`\nPATTERN 1 (openGraph in JSX return):`);
for (const f of phase1JSXFiles) console.log(`  - ${f.file} (${f.matches} block(s))`);
console.log(`\nPATTERN 2 (openGraph in template literal):`);
for (const f of phase1TemplateFiles) console.log(`  - ${f.file} (${f.matches} block(s))`);
console.log(`\nPATTERN 3 ("use client" + metadata detected in ${phase3Files.length} files):`);
for (const f of phase3Files) console.log(`  - ${f.file}`);