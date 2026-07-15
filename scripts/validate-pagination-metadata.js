const fs = require('fs');
const path = require('path');

const root = process.cwd();
const targets = [
  path.join(root, 'src/app/quotes'),
  path.join(root, 'src/app/messages'),
];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, files);
    } else if (entry.isFile() && entry.name === 'page.tsx' && fullPath.includes(`${path.sep}[page]${path.sep}`)) {
      files.push(fullPath);
    }
  }
  return files;
}

const files = targets.flatMap((target) => (fs.existsSync(target) ? walk(target) : []));
const results = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const relativePath = path.relative(root, file).replace(/\\/g, '/');

  const hasPageUrlVariable = /const\s+pageUrl\s*=\s*currentPage\s*===\s*1/i.test(content);
  const metadataUsesPagePrefix = /\/page\/["']?\s*\+\s*(currentPage|page)/i.test(content) || /\/page\/\$\{currentPage\}|\/page\/\$\{page\}|\/page\/\$\{.*?\}/i.test(content);
  const hasCanonical = /alternates:\s*\{[^}]*canonical:\s*pageUrl/i.test(content);
  const hasOgUrl = /openGraph:\s*\{[^}]*url:\s*pageUrl/i.test(content);
  const usesRobotsIndexTrue = /robots:\s*\{[^}]*index:\s*true/i.test(content);
  const hasMalformedLdJsonUrl = /url:\s*"pageUrl|item:\s*"pageUrl|url:\s*'pageUrl|item:\s*'pageUrl/i.test(content);
  const hasMalformedLdJsonQuote = /url:\s*"pageUrl,|item:\s*"pageUrl|url:\s*'pageUrl,/i.test(content);

  const passed = hasPageUrlVariable && metadataUsesPagePrefix && hasCanonical && hasOgUrl && usesRobotsIndexTrue && !hasMalformedLdJsonUrl && !hasMalformedLdJsonQuote;

  results.push({
    file: relativePath,
    hasPageUrlVariable,
    metadataUsesPagePrefix,
    hasCanonical,
    hasOgUrl,
    usesRobotsIndexTrue,
    hasMalformedLdJsonUrl,
    hasMalformedLdJsonQuote,
    passed,
  });
}

const report = {
  generatedAt: new Date().toISOString(),
  totalFiles: results.length,
  passedFiles: results.filter((item) => item.passed).length,
  failedFiles: results.filter((item) => !item.passed).length,
  results,
};

fs.writeFileSync(path.join(root, 'pagination-metadata-report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
