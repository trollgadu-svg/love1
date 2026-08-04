const fs = require('fs');
const path = require('path');

const root = process.cwd();
const folders = [path.join(root, 'src/app/messages'), path.join(root, 'src/app/quotes')];
const oldLine = 'const pageUrl = currentPage === 1 ? "https://www.myloveverse.com" + basePath : "https://www.myloveverse.com" + basePath + "/" + currentPage;';
const importLine = 'import { buildPaginationCanonicalUrl } from "@/lib/seo-utils";';

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, files);
    } else if (entry.isFile() && entry.name === 'page.tsx') {
      files.push(full);
    }
  }
  return files;
}

let changed = 0;
for (const folder of folders) {
  for (const file of walk(folder)) {
    let text = fs.readFileSync(file, 'utf8');
    if (!text.includes(oldLine)) continue;

    text = text.replaceAll(oldLine, 'const pageUrl = buildPaginationCanonicalUrl(basePath, currentPage);');

    if (!text.includes(importLine)) {
      const nextImportMatch = text.match(/^(import .*?from ['"]next['"];?)$/m);
      if (nextImportMatch) {
        const nextImportLine = nextImportMatch[1];
        text = text.replace(nextImportLine, `${nextImportLine}\n${importLine}`);
      } else {
        text = `${importLine}\n${text}`;
      }
    }

    fs.writeFileSync(file, text, 'utf8');
    changed++;
  }
}

console.log(`Updated ${changed} files.`);
