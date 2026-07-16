const fs = require('fs');
const path = require('path');

const root = path.join(process.cwd(), 'src');
const outputPath = path.join(process.cwd(), 'seo-top-titles.json');
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      files.push(fullPath);
    }
  }
}

walk(root);
const collected = [];
const seen = new Set();

for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  const regex = /title\s*:\s*(["'`])((?:\\.|(?!\1)[\s\S])+?)\1/g;
  let match;
  while ((match = regex.exec(text))) {
    const value = match[2].replace(/\s+/g, ' ').trim();
    const snippet = text.slice(Math.max(0, match.index - 220), match.index + 220);
    const isSeoRelevant = /metadata|generateMetadata|createSEOMetadata|buildHubMetadata|buildMetadata|metaTitle/i.test(snippet);
    if (!value || value.length < 8 || value.includes('http') || value.includes('src') || !isSeoRelevant) {
      continue;
    }
    const key = `${file}::${value}`;
    if (!seen.has(key)) {
      seen.add(key);
      collected.push({ file: path.relative(process.cwd(), file), title: value });
    }
  }
}

collected.sort((a, b) => a.title.localeCompare(b.title));
const result = {
  generatedAt: new Date().toISOString(),
  count: collected.length,
  titles: collected,
  topTitles: collected.slice(0, 80),
};

fs.writeFileSync(outputPath, JSON.stringify(result, null, 2));
console.log(`Wrote ${collected.length} SEO-related titles to ${outputPath}`);
