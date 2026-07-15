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
      const updated = text
        .replace(/(url|item):\s*["']pageUrl/g, '$1: pageUrl')
        .replace(/(url|item):\s*["']pageUrl,/g, '$1: pageUrl,');
      if (updated !== text) {
        fs.writeFileSync(full, updated);
        changed.push(path.relative(root, full).replace(/\\/g, '/'));
      }
    }
  }
}

walk(messagesDir);
console.log(JSON.stringify({ changedFiles: changed.length, files: changed }, null, 2));
