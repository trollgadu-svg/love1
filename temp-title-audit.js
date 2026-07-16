const fs = require('fs');
const path = require('path');
const root = 'src';
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(entry.name)) files.push(p);
  }
}
walk(root);
const titles = [];
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  const regex = /title\s*:\s*(["'`])((?:\\.|(?!\1)[\s\S])+?)\1/g;
  let match;
  while ((match = regex.exec(text))) {
    const value = match[2];
    if (!value || value.includes('title:')) continue;
    const line = text.slice(0, match.index).split(/\r?\n/).length;
    titles.push({ file, line, value });
  }
}
const long = titles.filter((t) => t.value.length > 60);
const dup = titles.filter((t) => /(\|\s*LoveVerse\s*\|\s*LoveVerse|LoveVerse\s*\|\s*LoveVerse)/i.test(t.value));
console.log(JSON.stringify({
  total: titles.length,
  long: long.length,
  dup: dup.length,
  examples: long.slice(0, 20).map((x) => ({ file: x.file, line: x.line, length: x.value.length, title: x.value })),
  dups: dup.slice(0, 20).map((x) => ({ file: x.file, line: x.line, title: x.value }))
}, null, 2));
