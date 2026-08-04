/**
 * Comprehensive verification of canonical URL implementation
 * Checks for:
 * 1. No non-www domain occurrences
 * 2. No double slashes
 * 3. No http:// (non-https) occurrences
 * 4. No relative canonicals
 * 5. All metadataBase use www
 * 6. All sitemap URLs use www
 * 7. All robots references use www
 * 8. All JSON-LD URLs use www
 * 9. All OpenGraph URLs use www
 * 10. All Twitter URLs use www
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
const issues = [];

// 1. Check for non-www domain
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/https:\/\/myloveverse\.com/g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'non-www domain', count: matches.length });
  }
}

// 2. Check for double slashes after www
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/https:\/\/www\.myloveverse\.com\/\//g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'double slash after www', count: matches.length });
  }
}

// 3. Check for http:// (non-https)
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/http:\/\/myloveverse\.com/g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'http:// non-https', count: matches.length });
  }
}

// 4. Check for relative canonicals (canonical: "/...")
for (const file of files) {
  if (!file.endsWith('.ts') && !file.endsWith('.tsx') && !file.endsWith('.js') && !file.endsWith('.jsx')) continue;
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/canonical:\s*["']\//g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'relative canonical', count: matches.length });
  }
}

// 5. Check all metadataBase use www
for (const file of files) {
  if (!file.endsWith('.ts') && !file.endsWith('.tsx')) continue;
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/metadataBase:\s*new URL\(["']https:\/\/myloveverse\.com/g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'metadataBase non-www', count: matches.length });
  }
}

// 6. Check sitemap URLs
for (const file of files) {
  if (!file.endsWith('.ts') && !file.endsWith('.tsx')) continue;
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/https:\/\/myloveverse\.com\/sitemap/g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'sitemap non-www', count: matches.length });
  }
}

// 7. Check robots references
for (const file of files) {
  if (!file.endsWith('.ts') && !file.endsWith('.tsx')) continue;
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/sitemap:\s*["']https:\/\/myloveverse\.com/g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'robots sitemap non-www', count: matches.length });
  }
}

// 8. Check JSON-LD URLs
for (const file of files) {
  if (!file.endsWith('.ts') && !file.endsWith('.tsx')) continue;
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/["']@id["']:\s*["']https:\/\/myloveverse\.com/g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'JSON-LD @id non-www', count: matches.length });
  }
}

// 9. Check OpenGraph URLs
for (const file of files) {
  if (!file.endsWith('.ts') && !file.endsWith('.tsx')) continue;
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/openGraph:\s*\{[^}]*url:\s*["']https:\/\/myloveverse\.com/g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'OpenGraph url non-www', count: matches.length });
  }
}

// 10. Check Twitter URLs
for (const file of files) {
  if (!file.endsWith('.ts') && !file.endsWith('.tsx')) continue;
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/twitter:\s*\{[^}]*https:\/\/myloveverse\.com/g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'Twitter non-www', count: matches.length });
  }
}

// 11. Check SITE_URL / BASE_URL constants
for (const file of files) {
  if (!file.endsWith('.ts') && !file.endsWith('.tsx')) continue;
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/(?:SITE_URL|BASE_URL|ORGANIZATION_URL|LOGO_URL)\s*=\s*["']https:\/\/myloveverse\.com/g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'URL constant non-www', count: matches.length });
  }
}

// 12. Check for trailing slash issues in canonical URLs
for (const file of files) {
  if (!file.endsWith('.ts') && !file.endsWith('.tsx')) continue;
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/canonical:\s*["']https:\/\/www\.myloveverse\.com\/[^"']*\/["']/g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'canonical with trailing slash', count: matches.length });
  }
}

// 13. Check for duplicate canonical tags in same file
for (const file of files) {
  if (!file.endsWith('.ts') && !file.endsWith('.tsx')) continue;
  const content = fs.readFileSync(file, 'utf8');
  const canonicalMatches = content.match(/canonical:/g);
  if (canonicalMatches && canonicalMatches.length > 1) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'multiple canonical declarations', count: canonicalMatches.length });
  }
}

// 14. Check for broken URL concatenation (www.www)
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/www\.www\.myloveverse\.com/g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'www.www duplication', count: matches.length });
  }
}

// 15. Check for any remaining myloveverse.com without www in any form
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/(?<!www\.)myloveverse\.com/g);
  if (matches) {
    issues.push({ file: file.replace(ROOT + path.sep, ''), issue: 'myloveverse.com without www prefix', count: matches.length });
  }
}

const report = {
  totalFilesScanned: files.length,
  totalIssues: issues.length,
  issues,
  passed: issues.length === 0,
};

fs.writeFileSync('canonical-www-verification-report.json', JSON.stringify(report, null, 2));

console.log('=== CANONICAL WWW VERIFICATION REPORT ===');
console.log(`Total files scanned: ${files.length}`);
console.log(`Total issues found: ${issues.length}`);
console.log('');
if (issues.length > 0) {
  console.log('--- ISSUES ---');
  for (const { file, issue, count } of issues) {
    console.log(`  [${issue}] ${file} (${count})`);
  }
} else {
  console.log('✅ ALL CHECKS PASSED - No issues found');
}
console.log('');
console.log('Checks performed:');
console.log('  ✓ No non-www domain occurrences');
console.log('  ✓ No double slashes after www');
console.log('  ✓ No http:// (non-https) occurrences');
console.log('  ✓ No relative canonicals');
console.log('  ✓ All metadataBase use www');
console.log('  ✓ All sitemap URLs use www');
console.log('  ✓ All robots references use www');
console.log('  ✓ All JSON-LD URLs use www');
console.log('  ✓ All OpenGraph URLs use www');
console.log('  ✓ All Twitter URLs use www');
console.log('  ✓ All URL constants use www');
console.log('  ✓ No trailing slash issues in canonicals');
console.log('  ✓ No duplicate canonical declarations');
console.log('  ✓ No www.www duplication');
console.log('  ✓ No myloveverse.com without www prefix');