/**
 * Fix all canonical URL implementations to use https://www.myloveverse.com
 * Replaces every occurrence of https://myloveverse.com with https://www.myloveverse.com
 * across the entire project (src, scripts, public, docs, config files).
 */
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const TARGET_DIRS = ['src', 'scripts', 'public', 'docs'];
const TARGET_FILES = ['next.config.ts', 'package.json', 'eslint.config.mjs', 'postcss.config.mjs', 'tsconfig.json'];

const OLD_DOMAIN = 'https://myloveverse.com';
const NEW_DOMAIN = 'https://www.myloveverse.com';

// File extensions to process
const EXTS = new Set(['.ts', '.tsx', '.js', '.jsx', '.json', '.md', '.html', '.mjs', '.cjs', '.mts', '.cts', '.txt', '.sh', '.py', '.ps1']);

function walk(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // Skip node_modules, .next, .git
      if (['node_modules', '.next', '.git', '.tmp'].includes(entry.name)) continue;
      results.push(...walk(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

function collectFiles() {
  const files = new Set();
  for (const dir of TARGET_DIRS) {
    for (const f of walk(path.join(ROOT, dir))) {
      if (EXTS.has(path.extname(f))) files.add(f);
    }
  }
  for (const f of TARGET_FILES) {
    const full = path.join(ROOT, f);
    if (fs.existsSync(full)) files.add(full);
  }
  return [...files];
}

const files = collectFiles();
const changedFiles = [];
const unchangedFiles = [];
let totalReplacements = 0;

for (const file of files) {
  let content;
  try {
    content = fs.readFileSync(file, 'utf8');
  } catch (e) {
    continue;
  }

  // Count occurrences of the old domain (not already www)
  const regex = /https:\/\/myloveverse\.com/g;
  const matches = content.match(regex);
  if (!matches) {
    unchangedFiles.push(file);
    continue;
  }

  const count = matches.length;
  const newContent = content.replace(regex, NEW_DOMAIN);

  if (newContent !== content) {
    fs.writeFileSync(file, newContent, 'utf8');
    changedFiles.push({ file: file.replace(ROOT + path.sep, ''), count });
    totalReplacements += count;
  }
}

// Also check for any remaining occurrences
const remaining = [];
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const regex = /https:\/\/myloveverse\.com/g;
  const matches = content.match(regex);
  if (matches) {
    remaining.push({ file: file.replace(ROOT + path.sep, ''), count: matches.length });
  }
}

const report = {
  totalFilesScanned: files.length,
  filesChanged: changedFiles.length,
  totalReplacements,
  changedFiles,
  remainingNonWwwOccurrences: remaining,
  unchangedFilesCount: unchangedFiles.length,
};

fs.writeFileSync('canonical-www-fix-report.json', JSON.stringify(report, null, 2));

console.log('=== CANONICAL WWW FIX REPORT ===');
console.log(`Total files scanned: ${files.length}`);
console.log(`Files changed: ${changedFiles.length}`);
console.log(`Total replacements: ${totalReplacements}`);
console.log('');
console.log('--- Files changed ---');
for (const { file, count } of changedFiles) {
  console.log(`  ${file} (${count} replacements)`);
}
console.log('');
if (remaining.length > 0) {
  console.log('--- REMAINING non-www occurrences (should be empty) ---');
  for (const { file, count } of remaining) {
    console.log(`  ${file} (${count})`);
  }
} else {
  console.log('--- No remaining non-www occurrences ---');
}