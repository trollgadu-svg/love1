/**
 * Fix www.www.myloveverse.com duplication caused by overly broad regex.
 * Replace www.www.myloveverse.com back to www.myloveverse.com
 */
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const TARGET_DIRS = ['src', 'scripts', 'public', 'docs'];
const EXTS = new Set(['.ts', '.tsx', '.js', '.jsx', '.json', '.md', '.html', '.mjs', '.cjs', '.mts', '.cts', '.txt', '.sh', '.py', '.ps1']);

function walk(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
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
  return [...files];
}

const files = collectFiles();
const changedFiles = [];
let totalReplacements = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  const original = content;

  // Fix www.www.myloveverse.com -> www.myloveverse.com
  content = content.replace(/www\.www\.myloveverse\.com/g, 'www.myloveverse.com');

  // Also fix any myloveverse.com that was missed in bare text contexts
  // But only in user-facing text (not emails, not https URLs, not indexnow host)
  // We need to handle text like "at myloveverse.com" -> "at www.myloveverse.com"
  // But NOT emails like hello@myloveverse.com, NOT host: "myloveverse.com"
  // We'll do a targeted pass only for share text / display text contexts

  if (content !== original) {
    const count = (original.match(/www\.www\.myloveverse\.com/g) || []).length;
    fs.writeFileSync(file, content, 'utf8');
    if (count > 0) {
      changedFiles.push({ file: file.replace(ROOT + path.sep, ''), count });
      totalReplacements += count;
    }
  }
}

// Now handle remaining bare myloveverse.com in user-facing text
// The earlier fix script replaced myloveverse.com -> www.myloveverse.com
// but the regex used `(?<!www\.)` recently so we need a targeted approach

const textFixFiles = [
  'src/app/attachment-style-test/page.tsx',
  'src/app/love-games/couple-quiz/page.tsx',
  'src/app/love-games/love-calculator/page.tsx',
  'src/app/love-tools/crush-compatibility-test/page.tsx',
  'src/app/love-tools/first-kiss-calculator/page.tsx',
  'src/app/love-tools/flirting-style-quiz/page.tsx',
  'src/app/love-tools/green-flag-test/page.tsx',
  'src/app/love-tools/love-bombing-test/page.tsx',
  'src/app/love-tools/love-language-quiz/page.tsx',
  'src/app/love-tools/love-percentage-calculator/page.tsx',
  'src/app/love-tools/marriage-compatibility-test/page.tsx',
  'src/app/love-tools/red-flag-test/page.tsx',
  'src/app/love-tools/relationship-compatibility-test/page.tsx',
  'src/app/love-tools/relationship-readiness-test/page.tsx',
  'src/app/love-tools/soulmate-calculator/page.tsx',
  'src/app/love-tools/toxic-relationship-test/ToxicRelationshipTestClient.tsx',
  'src/app/love-tools/zodiac-compatibility-calculator/page.tsx',
  'src/lib/story-helpers.ts',
];

let textFixCount = 0;
const textFixedFiles = [];

for (const rel of textFixFiles) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) continue;
  let content = fs.readFileSync(file, 'utf8');
  const original = content;

  // Replace `myloveverse.com` that is:
  // - Not preceded by @ (email)
  // - Not preceded by https:// (full URL)
  // - Not preceded by www. (already correct)
  // - Not inside host: "..." (IndexNow)
  // This handles share text like "at myloveverse.com" -> "at www.myloveverse.com"
  content = content.replace(/(?<!@)(?<!https:\/\/)(?<!www\.)myloveverse\.com/g, 'www.myloveverse.com');

  if (content !== original) {
    const count = (original.match(/(?<!@)(?<!https:\/\/)(?<!www\.)myloveverse\.com/g) || []).length;
    fs.writeFileSync(file, content, 'utf8');
    textFixedFiles.push({ file: rel, count });
    textFixCount += count;
  }
}

// Restore indexnow host if it got changed
const indexnowFile = path.join(ROOT, 'src/lib/indexnow.ts');
let indexnowContent = fs.readFileSync(indexnowFile, 'utf8');
indexnowContent = indexnowContent.replace(/host:\s*"www\.myloveverse\.com"/, 'host: "myloveverse.com"');
fs.writeFileSync(indexnowFile, indexnowContent, 'utf8');

console.log('=== WWW DUPLICATION FIX REPORT ===');
console.log(`Files fixed for www.www: ${changedFiles.length}`);
console.log(`Total www.www replacements: ${totalReplacements}`);
for (const { file, count } of changedFiles) {
  console.log(`  ${file} (${count})`);
}
console.log('');
console.log(`Files fixed for bare domain text: ${textFixedFiles.length}`);
console.log(`Total bare domain text replacements: ${textFixCount}`);
for (const { file, count } of textFixedFiles) {
  console.log(`  ${file} (${count})`);
}