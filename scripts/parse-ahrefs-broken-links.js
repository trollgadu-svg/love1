const fs = require('fs');
const path = 'C:/Users/saiww/Downloads/myloveverse_15-jul-2026_page-has-links-to-bro_2026-07-15_22-40-19.csv';
const content = fs.readFileSync(path, 'utf16le');

function parseTsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      if (inQuotes && text[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (ch === '\t' && !inQuotes) {
      row.push(field);
      field = '';
      continue;
    }

    if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      if (row.some((v) => v !== '')) rows.push(row);
      row = [];
      field = '';
      continue;
    }

    field += ch;
  }

  if (field.length || row.length) {
    row.push(field);
    if (row.some((v) => v !== '')) rows.push(row);
  }
  return rows;
}

const rows = parseTsv(content);
const headers = rows[0] ? rows[0].map((h) => h.trim().replace(/^"|"$/g, '')) : [];

const brokenMap = new Map();
for (let i = 1; i < rows.length; i++) {
  const row = rows[i];
  const item = {};
  headers.forEach((header, idx) => {
    item[header] = (row[idx] || '').trim().replace(/^"|"$/g, '');
  });

  const sourceUrl = item['URL'] || '';
  const brokenUrls = (item['Internal outlinks to 4xx'] || '').split(/\r?\n/).map((u) => u.trim()).filter(Boolean);
  for (const url of brokenUrls) {
    const normalized = url.replace(/^https?:\/\/myloveverse\.com/i, '');
    if (!normalized.startsWith('/')) continue;
    if (!brokenMap.has(normalized)) brokenMap.set(normalized, { count: 0, sources: [] });
    const entry = brokenMap.get(normalized);
    entry.count += 1;
    if (!entry.sources.includes(sourceUrl)) entry.sources.push(sourceUrl);
  }
}

const sorted = [...brokenMap.entries()].sort((a, b) => b[1].count - a[1].count);
console.log('unique broken urls:', sorted.length);
for (const [url, info] of sorted) {
  console.log(`${url}\tcount=${info.count}\tsources=${info.sources.slice(0, 5).join(', ')}${info.sources.length > 5 ? '...' : ''}`);
}
