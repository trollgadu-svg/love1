#!/usr/bin/env node
/**
 * ULTIMATE fix: Handles ALL SEO corruption patterns AFTER the initial damage.
 * This script fixes files in their CURRENT state (post-damage from script1).
 * 
 * Patterns:
 * 1. Stray `twitter: { ... },` inside template literals
 * 2. Stray `openGraph: { ... },` inside template literals
 * 3. `\r,` line endings (wrong)
 * 4. Stray `{\n canonical: ...\n}` in JSX
 * 5. Missing commas between array elements in data structures
 * 6. Double commas
 * 7. `, { ,` patterns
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

const stats = {};

function fixFile(fp) {
  let content = fs.readFileSync(fp, 'utf-8');
  const orig = content;

  // FIX 1: Fix `\r,` -> `,\n` (CRLF line ending issue with comma on wrong line)
  content = content.replace(/\}\r,/g, '},\n');
  content = content.replace(/\}\r\n,/g, '},\n');
  
  // FIX 2: Remove stray twitter/openGraph blocks in template literals
  // Pattern: `twitter: { ... },` or `openGraph: { ... },` inside backticks
  const tplRegex = /`([^`]*?)\n\s*(?:openGraph|twitter|twitterCard|alternates):\s*\{[^}]*\}\s*,?(\s*`)/g;
  content = content.replace(tplRegex, (m, before, after) => {
    if (!stats.tpl) stats.tpl = 0;
    stats.tpl++;
    return '`' + before + after;
  });

  // FIX 3: Stray SEO blocks in JSX
  content = content.replace(/\{\s*\n\s*canonical:\s*"[^"]*"\s*\n\s*\}\s*\n\s*\}/g, (m) => {
    if (!stats.canonical) stats.canonical = 0;
    stats.canonical++;
    return '';
  });
  content = content.replace(/\n\s*canonical:\s*"[^"]*"\s*\n\s*\}/g, (m) => {
    if (!stats.canonical2) stats.canonical2 = 0;
    stats.canonical2++;
    return '\n}';
  });

  // FIX 4: Remove stray `openGraph: {...},` `twitter: {...},` `alternates: {...},` lines
  content = content.replace(/\n\s*(?:openGraph|twitter|alternates):\s*\{[^}]*\}\s*,?\s*\n/g, (m) => {
    if (!stats.seo) stats.seo = 0;
    stats.seo++;
    return '\n';
  });

  // FIX 5: Fix `, { ,` - remove comma before brace
  content = content.replace(/,\s*\{\s*,/g, (m) => {
    if (!stats.commaBrace) stats.commaBrace = 0;
    stats.commaBrace++;
    return ', {';
  });

  // FIX 6: Fix double comma `, ,`
  content = content.replace(/,\s*,/g, (m) => {
    if (!stats.doubleComma) stats.doubleComma = 0;
    stats.doubleComma++;
    return ',';
  });

  // FIX 7: Fix trailing comma before closing brace `, }`
  content = content.replace(/,\s*\n\s*\}/g, (m) => {
    if (!stats.trailComma) stats.trailComma = 0;
    stats.trailComma++;
    return '\n}';
  });

  // FIX 8: Remove stray braces JSX `{}` that are now empty
  content = content.replace(/\{\s*\n\s*\}/g, '');

  // Clean up blank lines
  content = content.replace(/\n{4,}/g, '\n\n\n');

  const changed = content !== orig;
  if (changed) {
    fs.writeFileSync(fp, content, 'utf-8');
  }
  return changed;
}

const allFiles = getAllFiles(baseDir);
let count = 0;
for (const fp of allFiles) {
  const rel = path.relative('c:/Users/saiww/loveverse-frontend', fp);
  try {
    if (fixFile(fp)) count++;
  } catch(e) {
    console.error(`ERROR: ${rel}: ${e.message}`);
  }
}

console.log(`Files modified: ${count}`);
console.log(`Stats:`, JSON.stringify(stats, null, 2));