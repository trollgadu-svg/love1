const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const TARGET_DIRS = ['src/app','src/components','src/modules','src/data','src/lib','content','public'];
const FILE_EXTS = ['.ts','.tsx','.js','.jsx','.json','.md','.html','.mjs','.py'];

function readNextConfigRedirects() {
  const cfg = fs.readFileSync(path.join(ROOT,'next.config.ts'),'utf8');
  const arrMatch = cfg.match(/redirects\s*\(\)\s*{[\s\S]*?return\s*\[([\s\S]*?)\]/);
  const redirects = [];
  if (!arrMatch) return redirects;
  const block = arrMatch[1];
  const itemRegex = /\{\s*source:\s*['"]([^'"]+)['"],\s*destination:\s*['"]([^'"]+)['"],\s*permanent:\s*(true|false)\s*\}/g;
  let m;
  while ((m = itemRegex.exec(block)) !== null) {
    redirects.push({ source: m[1], destination: m[2], permanent: m[3]==='true' });
  }
  return redirects;
}

function readTopBrokenTargets() {
  const p = path.join(ROOT,'top-broken-targets.txt');
  if (!fs.existsSync(p)) return [];
  const lines = fs.readFileSync(p,'utf8').split(/\r?\n/).filter(Boolean);
  return lines.map(l => {
    const parts = l.split('\t');
    return parts[1].replace(/^\"|\"$/g,'');
  });
}

function normalizePathFromUrl(u) {
  try {
    if (u.startsWith('http')) {
      const url = new URL(u);
      if (url.hostname.endsWith('myloveverse.com')) return url.pathname + (url.search||'');
      return null; // external
    }
    return u;
  } catch(e){ return null }
}

function buildMappings() {
  const redirects = readNextConfigRedirects();
  const mapping = {};
  for (const r of redirects) {
    mapping[r.source] = r.destination;
    mapping['https://myloveverse.com'+r.source] = r.destination;
    mapping['https://www.myloveverse.com'+r.source] = r.destination;
  }

  const top = readTopBrokenTargets();
  for (const t of top) {
    const p = normalizePathFromUrl(t);
    if (!p) continue;
    if (mapping[p] || mapping['https://myloveverse.com'+p]) continue;
    // Heuristic fixes for common patterns
    if (p.includes('/love-quotes')) mapping[p] = '/quotes/romantic-love-quotes';
    else if (p.includes('/proposal-quotes')) mapping[p] = '/quotes/love-proposal-quotes';
    else if (p.includes('/proposal-letters')) mapping[p] = '/love-letters/proposal-love-letters';
    else if (p.includes('/marriage-quotes')) mapping[p] = '/quotes/marriage-quotes';
    else if (p.includes('/gifts/romantic-gifts')) mapping[p] = '/gifts';
    else if (p.includes('/proposal-quotes')) mapping[p] = '/quotes/love-proposal-quotes';
    else if (p.match(/quotes\/.*wedding.*1/)) mapping[p] = '/quotes/marriage-quotes/1';
    else if (p.startsWith('/travel/romantic-destinations')) mapping[p] = '/travel/romantic-destinations';
    else if (p.startsWith('/quotes/')) {
      // try to normalize page numbers by replacing known broken collections to existing ones
      // fallback: leave unmapped
    }
  }
  return mapping;
}

function walk(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) results.push(...walk(full));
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
  for (const dir of TARGET_DIRS) {
    const full = path.join(ROOT,dir);
    const files = walk(full).filter(isTextFile);
    for (const f of files) {
      filesScanned.push(path.relative(ROOT,f));
      let content = fs.readFileSync(f,'utf8');
      let orig = content;
      for (const [src,dest] of Object.entries(mapping)) {
        // replace forms: "src", 'src', (src), absolute domain forms
        const variants = [src, 'https://myloveverse.com'+src, 'https://www.myloveverse.com'+src];
        for (const v of variants) {
          const esc = v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
          const re = new RegExp(esc,'g');
          content = content.replace(re, dest);
        }
      }
      if (content !== orig) {
        fs.writeFileSync(f, content, 'utf8');
        replacements.push({ file: path.relative(ROOT,f), bytesChanged: content.length - orig.length });
      }
    }
  }
  return { filesScanned, replacements };
}

function findRemainingSources(mapping) {
  const remaining = {};
  const files = [];
  for (const dir of TARGET_DIRS) files.push(...walk(path.join(ROOT,dir)).filter(isTextFile));
  for (const f of files) {
    const content = fs.readFileSync(f,'utf8');
    for (const src of Object.keys(mapping)) {
      if (content.includes(src) || content.includes('https://myloveverse.com'+src)) {
        if (!remaining[src]) remaining[src]=[];
        remaining[src].push(path.relative(ROOT,f));
      }
    }
  }
  return remaining;
}

function main(){
  console.log('Building mapping from next.config.ts and top-broken-targets.txt...');
  const mapping = buildMappings();
  console.log('Mappings:',Object.keys(mapping).length);
  console.log('Starting replacement in target dirs...');
  const { filesScanned, replacements } = replaceInFiles(mapping);
  console.log('Files scanned:', filesScanned.length);
  console.log('Files changed:', replacements.length);
  fs.writeFileSync('replace-internal-redirects-report.json', JSON.stringify({ filesScannedCount: filesScanned.length, filesChanged: replacements }, null, 2));
  console.log('Replacement report written to replace-internal-redirects-report.json');

  console.log('Scanning for remaining sources...');
  const remaining = findRemainingSources(mapping);
  fs.writeFileSync('replace-internal-redirects-remaining.json', JSON.stringify(remaining, null, 2));
  console.log('Remaining sources written to replace-internal-redirects-remaining.json');
}

main();
