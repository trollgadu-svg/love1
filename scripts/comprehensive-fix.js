#!/usr/bin/env node
/**
 * Comprehensive fix for all SEO corruption damage.
 * 
 * 1. Restore commas removed between array elements (first script damage)
 * 2. Remove injected openGraph/twitter/alternates from JSX (Phase 1)
 * 3. Remove openGraph blocks from template literals (Phase 1)
 * 4. Fix malformed commas (Phase 2)
 * 5. Detect "use client" + metadata (Phase 3)
 */

const fs = require('fs');
const path = require('path');
const baseDir = 'c:/Users/saiww/loveverse-frontend';
const appDir = path.join(baseDir, 'src', 'app');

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

const stats = { restoredCommas: 0, removedOG: 0, fixedTemplates: 0, fixedDoubleCommas: 0, phase3: 0 };

function fixFile(fp) {
  const relPath = path.relative(baseDir, fp);
  let content = fs.readFileSync(fp, 'utf-8');
  let changed = false;
  
  // ==============================================================
  // FIX 1: Restore commas between array items
  // Pattern: `}\n  {` -> `},\n  {`  (when inside an array declaration)
  // But NOT: `} \n {` inside JSX expressions like {condition && ...}
  // ==============================================================
  
  // Only restore commas where closing brace is followed by newline + indent + opening brace
  // AND that pattern is inside an array context (not JSX)
  // Strategy: Find lines like `}\n  {` or `}\n    {` or `}\n        {`
  // and check if the `{` is part of an object literal, not JSX
  const lines = content.split('\n');
  const newLines = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const nextLine = i < lines.length - 1 ? lines[i + 1] : '';
    
    // Check if current line ends with '}' (not preceded by a comma)
    // and next line starts with spaces + '{' (object literal in array)
    const trimmed = line.trimEnd();
    if (trimmed.endsWith('}') && !trimmed.endsWith(',}') && !trimmed.endsWith('},') 
        && trimmed !== '}' && !trimmed.includes('{') // skip single-brace lines
        && nextLine.trimStart().startsWith('{') 
        && nextLine.trimStart() !== '{') {
      
      // Check context: we should be inside an array/object, not JSX
      // Count braces up to this point to ensure we're in a data context
      const contextBefore = lines.slice(0, i + 1).join('\n');
      const contextAfter = lines.slice(i + 1).join('\n');
      
      // Check if we're in a variable/export declaration context
      // Look for const/let/var/export keywords before this position
      const beforeChunk = lines.slice(Math.max(0, i - 15), i + 1).join('\n');
      
      // Heuristic: if there's a `const`, `export const`, or data array marker nearby,
      // it's likely an array element separator
      const isArrayContext = /(?:const|let|var|export\s+(?:const|let))\s+\w+\s*[=:]\s*\[/.test(beforeChunk)
        || /=\s*\[/.test(beforeChunk) && /\]/.test(contextAfter);
      
      if (isArrayContext) {
        newLines.push(line + ','); // Add comma
        stats.restoredCommas++;
        changed = true;
        continue;
      }
    }
    
    newLines.push(line);
  }
  
  content = newLines.join('\n');
  
  // ==============================================================
  // FIX 2: Remove injected openGraph/twitter/alternates from JSX
  // Pattern: comment + openGraph{...} + twitter{...} + alternates{...}
  // ==============================================================
  
  const ogBlockRegex = /\/\*[^*]*\*\/\s*\n\s*openGraph:\s*\{[\s\S]*?\n\s*twitter:\s*\{[\s\S]*?\n\s*alternates:\s*\{[\s\S]*?\n\s*\}/g;
  let newContent = content.replace(ogBlockRegex, (match) => {
    stats.removedOG++;
    changed = true;
    return '';
  });
  
  // Also handle patterns without comment prefix (just the raw block)
  const rawBlockRegex = /\n\s*openGraph:\s*\{[\s\S]*?\n\s*twitter:\s*\{[\s\S]*?\n\s*alternates:\s*\{[\s\S]*?\n\s*\}/g;
  newContent = newContent.replace(rawBlockRegex, (match) => {
    stats.removedOG++;
    changed = true;
    return '';
  });
  
  // Remove stray alternates blocks that might remain
  const strayAlternates = /\n\s*alternates:\s*\{[\s\S]*?\n\s*\}/g;
  newContent = newContent.replace(strayAlternates, (match) => {
    stats.removedOG++;
    changed = true;
    return '';
  });
  
  content = newContent;
  
  // ==============================================================
  // FIX 3: Remove openGraph from template literals
  // ==============================================================
  
  const templateRegex = /`([^`]*?)openGraph:\s*\{[\s\S]*?alternates:\s*\{[\s\S]*?\n\s*\}/g;
  newContent = content.replace(templateRegex, (match, prefix) => {
    stats.fixedTemplates++;
    changed = true;
    // Keep only content before the SEO block
    const lines = prefix.split('\n');
    const cleanLines = [];
    for (const line of lines) {
      if (line.trimStart().startsWith('openGraph:')) break;
      if (line.trimStart().startsWith('twitter:')) break;
      if (line.trimStart().startsWith('alternates:')) break;
      cleanLines.push(line);
    }
    return '`' + cleanLines.join('\n');
  });
  
  content = newContent;
  
  // ==============================================================
  // FIX 4: Fix double commas (`, ,`)
  // ==============================================================
  
  newContent = content.replace(/,\s*,/g, (match) => {
    stats.fixedDoubleCommas++;
    changed = true;
    return ',';
  });
  
  content = newContent;
  
  // Clean up excess blank lines
  content = content.replace(/\n{4,}/g, '\n\n\n');
  
  // ==============================================================
  // Check for Phase 3 pattern
  // ==============================================================
  
  const hasP3 = content.includes('"use client"') && content.includes('export const metadata');
  
  if (changed) {
    fs.writeFileSync(fp, content, 'utf-8');
  }
  
  return { changed, hasP3 };
}

const allFiles = getAllFiles(appDir);
console.log(`Scanning ${allFiles.length} files...\n`);

const modifiedFiles = [];
const p3Files = [];

for (const fp of allFiles) {
  const relPath = path.relative(baseDir, fp);
  try {
    const result = fixFile(fp);
    if (result.changed) {
      modifiedFiles.push(relPath);
    }
    if (result.hasP3) {
      p3Files.push(relPath);
    }
  } catch (e) {
    console.error(`ERROR: ${relPath}: ${e.message}`);
  }
}

console.log(`\n========================================`);
console.log(`FIX SUMMARY`);
console.log(`========================================`);
console.log(`Files modified: ${modifiedFiles.length}`);
console.log(``);
console.log(`FIX 1 (restored commas): ${stats.restoredCommas} instances`);
console.log(`FIX 2 (removed OG blocks): ${stats.removedOG} instances`);
console.log(`FIX 3 (template literals): ${stats.fixedTemplates} instances`);
console.log(`FIX 4 (double commas): ${stats.fixedDoubleCommas} instances`);
console.log(``);
console.log(`PHASE 3 CLIENT COMPONENTS: ${p3Files.length} files`);
console.log(``);
console.log(`=== MODIFIED FILES ===`);
for (const f of modifiedFiles) console.log(`  ${f}`);
console.log(``);
console.log(`=== PHASE 3 FILES (need splitting) ===`);
for (const f of p3Files) console.log(`  ${f}`);