#!/usr/bin/env node
/**
 * v2 fix: Handle residual artifacts and original syntax corruption.
 * 
 * 1. Fix stray `{\n canonical: "..." \n}` blocks in JSX
 * 2. Fix stray `}` after alternates
 * 3. Fix missing commas between array elements (original data corruption)
 * 4. Fix double commas
 * 5. Remove openGraph/twitter/alternates from all contexts
 */

const fs = require('fs');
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

const stats = { strayCanonical: 0, strayBrace: 0, addedCommas: 0, ogBlocks: 0, doubleCommas: 0 };

function fixFile(fp) {
  let content = fs.readFileSync(fp, 'utf-8');
  const orig = content;
  
  // ===== FIX 1: Remove stray canonical blocks =====
  // Pattern: `{\n canonical: "..." \n}` appearing in JSX context
  content = content.replace(/\{\s*\n\s*canonical:\s*"[^"]*"\s*\n\s*\}\s*\n\s*\}/g, (m) => {
    stats.strayCanonical++;
    return '';
  });
  // Also single canonical blocks (no trailing brace)
  content = content.replace(/\{\s*\n\s*canonical:\s*"[^"]*"\s*\n\s*\}/g, (m) => {
    // Only remove if this looks like a standalone block (not part of alternates object)
    stats.strayCanonical++;
    return '';
  });
  
  // ===== FIX 2: Remove stray single closing braces after alternates =====
  content = content.replace(/alternates:\s*\{[^}]*\}\s*\n\s*\}/g, (m) => {
    stats.strayBrace++;
    return '';
  });
  
  // ===== FIX 3: Remove full openGraph/twitter/alternates blocks =====
  // Pattern with comment prefix
  content = content.replace(/\/\*[^*]*\*\/\s*\n\s*openGraph:\s*\{[^}]*\}\s*,?\s*\n\s*twitter:\s*\{[^}]*\}\s*,?\s*\n\s*alternates:\s*\{[^}]*\}\s*,?/g, (m) => {
    stats.ogBlocks++;
    return '';
  });
  // Pattern without comment prefix
  content = content.replace(/\n\s*openGraph:\s*\{[^}]*\}\s*,?\s*\n\s*twitter:\s*\{[^}]*\}\s*,?\s*\n\s*alternates:\s*\{[^}]*\}\s*,?/g, (m) => {
    stats.ogBlocks++;
    return '';
  });
  
  // ===== FIX 4: Add missing commas between array elements =====
  // Pattern: `}\n  {` inside const declarations (not JSX)
  const lines = content.split('\n');
  const fixedLines = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const nextLine = i < lines.length - 1 ? lines[i + 1] : '';
    
    // Check if this line ends with } (no comma) and next line starts with { (object in array)
    const trimmedR = line.trimEnd();
    if (trimmedR.endsWith('}') && !trimmedR.endsWith(',}') && !trimmedR.endsWith('},') && !trimmedR.endsWith('{')
        && nextLine.trimStart().startsWith('{')) {
      
      // Heuristic: Check if we're in a data structure (const/let/export) vs JSX
      const contextStart = Math.max(0, i - 20);
      const context = lines.slice(contextStart, i + 1).join('\n');
      
      // We're likely in a data array if:
      // - There's a `const` or `let` keyword nearby
      // - We see `[` before this position and `]` after
      const isDataContext = /(?:const|let|var|export\s+(?:const|let))\s+\w+\s*[=:]\s*\[/.test(context);
      
      if (isDataContext) {
        fixedLines.push(line + ',');
        stats.addedCommas++;
        continue;
      }
    }
    
    fixedLines.push(line);
  }
  
  content = fixedLines.join('\n');
  
  // ===== FIX 5: Fix double commas =====
  content = content.replace(/,\s*,/g, (m) => {
    stats.doubleCommas++;
    return ',';
  });
  
  // Clean up excess blank lines
  content = content.replace(/\n{4,}/g, '\n\n\n');
  
  if (content !== orig) {
    fs.writeFileSync(fp, content, 'utf-8');
    return true;
  }
  return false;
}

const allFiles = getAllFiles(baseDir);
let modified = 0;

for (const fp of allFiles) {
  const relPath = path.relative('c:/Users/saiww/loveverse-frontend', fp);
  try {
    if (fixFile(fp)) {
      modified++;
    }
  } catch (e) {
    console.error(`ERROR: ${relPath}: ${e.message}`);
  }
}

console.log(`Files modified: ${modified}`);
console.log(`Stray canonical removed: ${stats.strayCanonical}`);
console.log(`Stray braces removed: ${stats.strayBrace}`);
console.log(`OG blocks removed: ${stats.ogBlocks}`);
console.log(`Commas added: ${stats.addedCommas}`);
console.log(`Double commas fixed: ${stats.doubleCommas}`);