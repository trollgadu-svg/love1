/**
 * Fix remaining user-facing text occurrences of myloveverse.com
 * that should display with www. Excludes:
 * - Email addresses (hello@myloveverse.com)
 * - IndexNow host field (host: "myloveverse.com" - protocol requires bare domain)
 */
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();

const filesToFix = [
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
  'docs/indexnow.md',
  'src/docs/phase2-structured-data-audit-report.md',
];

const OLD = 'myloveverse.com';
const NEW = 'www.myloveverse.com';

// Files where we should NOT replace (email-only occurrences remain)
const skipEmailContext = true;

let totalReplacements = 0;
const changedFiles = [];

for (const rel of filesToFix) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) {
    console.log(`SKIP (not found): ${rel}`);
    continue;
  }
  let content = fs.readFileSync(file, 'utf8');
  const original = content;

  // Replace bare myloveverse.com that is NOT preceded by @ (email) or www.
  // Only in user-facing text contexts (inside template strings, canvas text,
  // fillText, share text, FAQ answers, etc.)
  // We replace all occurrences that are not:
  // 1. Preceded by @ (email address)
  // 2. Part of https://myloveverse.com (already handled)
  // 3. host: "myloveverse.com" (IndexNow protocol)
  
  content = content.replace(/(?<!@)(?<!https:\/\/)(?<!:\s*")myloveverse\.com/g, NEW);

  // But we need to be careful - the host: "myloveverse.com" in indexnow.ts
  // The negative lookbehind (?<!:\s*") doesn't work with \s in lookbehind in JS.
  // Let's handle indexnow.ts separately.

  if (content !== original) {
    const count = (original.match(/(?<!@)(?<!https:\/\/)myloveverse\.com/g) || []).length;
    fs.writeFileSync(file, content, 'utf8');
    changedFiles.push({ file: rel, count });
    totalReplacements += count;
  }
}

// Special handling for src/lib/indexnow.ts - restore the host field
const indexnowFile = path.join(ROOT, 'src/lib/indexnow.ts');
if (fs.existsSync(indexnowFile)) {
  let content = fs.readFileSync(indexnowFile, 'utf8');
  // Restore bare domain for IndexNow host field (protocol requirement)
  content = content.replace(/host:\s*"www\.myloveverse\.com"/, 'host: "myloveverse.com"');
  fs.writeFileSync(indexnowFile, content, 'utf8');
}

// Also check src/app/proposal-ideas/india/page.tsx for the email
// It should stay as hello@myloveverse.com (no www in emails)

// Check for any remaining bare myloveverse.com in user-facing source files
const remainingFiles = [
  'src/app/attachment-style-test/page.tsx',
  'src/app/date-ideas/india/page.tsx',
  'src/app/date-ideas/world/page.tsx',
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
  'src/app/proposal-ideas/india/page.tsx',
  'src/lib/indexnow.ts',
  'src/lib/story-helpers.ts',
];

console.log('=== REMAINING USER-FACING BARE DOMAIN CHECK ===');
for (const rel of remainingFiles) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) continue;
  const content = fs.readFileSync(file, 'utf8');
  // Skip emails and indexnow host
  const lines = content.split('\n');
  lines.forEach((line, i) => {
    // Find myloveverse.com that is NOT preceded by @ and NOT www
    const matches = line.match(/(?<!@)(?<!www\.)myloveverse\.com/g);
    if (matches) {
      // Filter out indexnow host
      if (line.includes('host:') && line.includes('myloveverse.com')) return;
      console.log(`  ${rel}:${i+1}: ${line.trim().substring(0, 150)}`);
    }
  });
}

console.log('\n=== FIX REPORT ===');
console.log(`Files changed: ${changedFiles.length}`);
console.log(`Total replacements: ${totalReplacements}`);
for (const { file, count } of changedFiles) {
  console.log(`  ${file} (${count})`);
}