const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const TARGET_DIRS = ['src/app', 'src/components', 'src/modules', 'src/data', 'src/lib', 'content', 'public'];
const FILE_EXTS = ['.ts', '.tsx', '.js', '.jsx', '.json', '.md', '.html', '.mjs', '.py'];
const EXCLUDED_FILES = new Set(['next.config.ts', 'scripts/replace_internal_redirects.js']);

function readNextConfigRedirects() {
  const cfg = fs.readFileSync(path.join(ROOT, 'next.config.ts'), 'utf8');
  const redirects = [];
  const redirectsBlockMatch = cfg.match(/async redirects\(\)\s*\{\s*return\s*\[([\s\S]*?)\]\s*;\s*\}/);
  const block = redirectsBlockMatch ? redirectsBlockMatch[1] : '';

  if (!block) return redirects;

  const itemRegex = /\{\s*source:\s*['"]([^'"]+)['"],\s*destination:\s*['"]([^'"]+)['"],\s*(?:permanent:\s*(true|false)|statusCode:\s*(301|308))\s*\}/g;
  let match;
  while ((match = itemRegex.exec(block)) !== null) {
    const [, source, destination, permanentValue, statusCodeValue] = match;
    redirects.push({
      source,
      destination,
      permanent: permanentValue === 'true',
      statusCode: statusCodeValue ? Number(statusCodeValue) : undefined,
    });
  }

  return redirects;
}

function buildMappings() {
  const redirects = readNextConfigRedirects();
  const mapping = {};

  for (const redirect of redirects) {
    const { source, destination } = redirect;
    if (!source || !destination) continue;
    mapping[source] = destination;
    mapping[`https://www.myloveverse.com${source}`] = destination;
    mapping[`https://www.myloveverse.com${source}`] = destination;
  }

  return mapping;
}

function walk(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full));
    else results.push(full);
  }
  return results;
}

function isTextFile(file) {
  return FILE_EXTS.includes(path.extname(file));
}

function replaceInFiles(mapping) {
  const filesScanned = [];
  const replacements = [];
  const sortedEntries = Object.entries(mapping).sort((a, b) => b[0].length - a[0].length);

  for (const dir of TARGET_DIRS) {
    const full = path.join(ROOT, dir);
    const files = walk(full).filter(isTextFile);

    for (const filePath of files) {
      const relativePath = path.relative(ROOT, filePath);
      if (EXCLUDED_FILES.has(relativePath)) continue;

      filesScanned.push(relativePath);
      let content = fs.readFileSync(filePath, 'utf8');
      const originalContent = content;
      let fileChanged = false;

      for (const [source, destination] of sortedEntries) {
        const escapedSource = source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const sourceRegex = new RegExp(escapedSource, 'g');
        const count = (content.match(sourceRegex) || []).length;
        if (count > 0) {
          content = content.replace(sourceRegex, destination);
          fileChanged = fileChanged || count > 0;
        }
      }

      if (fileChanged) {
        fs.writeFileSync(filePath, content, 'utf8');
        replacements.push({ file: relativePath, bytesChanged: content.length - originalContent.length });
      }
    }
  }

  return { filesScanned, replacements };
}

function findRemainingSources(mapping) {
  const remaining = {};
  const files = [];

  for (const dir of TARGET_DIRS) {
    files.push(...walk(path.join(ROOT, dir)).filter(isTextFile));
  }

  for (const filePath of files) {
    const relativePath = path.relative(ROOT, filePath);
    if (EXCLUDED_FILES.has(relativePath)) continue;

    const content = fs.readFileSync(filePath, 'utf8');
    for (const source of Object.keys(mapping)) {
      if (content.includes(source) || content.includes(`https://www.myloveverse.com${source}`)) {
        if (!remaining[source]) remaining[source] = [];
        remaining[source].push(relativePath);
      }
    }
  }

  return remaining;
}

function main() {
  console.log('Building mapping from next.config.ts...');
  const mapping = buildMappings();
  console.log('Mappings:', Object.keys(mapping).length);
  console.log('Starting replacement in target dirs...');
  const { filesScanned, replacements } = replaceInFiles(mapping);
  console.log('Files scanned:', filesScanned.length);
  console.log('Files changed:', replacements.length);

  fs.writeFileSync(
    'internal-redirect-links-report.json',
    JSON.stringify({
      generatedAt: new Date().toISOString(),
      redirectsProcessed: Object.keys(mapping).length,
      filesScannedCount: filesScanned.length,
      filesChanged: replacements,
    }, null, 2)
  );
  console.log('Replacement report written to internal-redirect-links-report.json');

  console.log('Scanning for remaining sources...');
  const remaining = findRemainingSources(mapping);
  fs.writeFileSync('remaining-internal-redirects.json', JSON.stringify(remaining, null, 2));
  console.log('Remaining sources written to remaining-internal-redirects.json');
}

main();
