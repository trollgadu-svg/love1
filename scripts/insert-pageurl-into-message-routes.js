const fs = require('fs');
const path = require('path');

const root = process.cwd();
const messagesDir = path.join(root, 'src/app/messages');
const changed = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.isFile() && entry.name === 'page.tsx' && full.includes(`${path.sep}[page]${path.sep}`)) {
      const text = fs.readFileSync(full, 'utf8');
      const match = full.match(/src[\\/]app[\\/]messages[\\/]([^\\/]+)[\\/]\[page\][\\/]page\.tsx$/i);
      if (!match) continue;

      const slug = match[1];
      const basePath = `/messages/${slug}`;
      const snippet = `  const basePath = "${basePath}";\n  const pageUrl = currentPage === 1 ? "https://www.myloveverse.com" + basePath : "https://www.myloveverse.com" + basePath + "/page/" + currentPage;\n`;

      const keywordIndex = text.indexOf('const keywordCluster =');
      const returnIndex = text.indexOf('  return (', keywordIndex);
      if (keywordIndex === -1 || returnIndex === -1) continue;

      const segment = text.slice(keywordIndex, returnIndex);
      if (segment.includes('const pageUrl = currentPage === 1')) {
        continue;
      }

      const updated = text.slice(0, returnIndex) + snippet + text.slice(returnIndex);
      fs.writeFileSync(full, updated);
      changed.push(path.relative(root, full).replace(/\\/g, '/'));
    }
  }
}

walk(messagesDir);
console.log(JSON.stringify({ changedFiles: changed.length, files: changed }, null, 2));
