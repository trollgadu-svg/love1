import fs from 'fs';

const file = 'C:/Users/saiww/loveverse-frontend/audit-broken-links.csv';
let content = fs.readFileSync(file, 'utf8');
// strip BOM
content = content.replace(/^\uFEFF/, '');

// Custom parser for tab-separated, quoted fields (fields may contain \n)
function parseCSV(text, delim) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else {
        field += c;
      }
    } else {
      if (c === '"') {
        inQuotes = true;
      } else if (c === delim) {
        row.push(field);
        field = '';
      } else if (c === '\n') {
        row.push(field);
        field = '';
        rows.push(row);
        row = [];
      } else if (c === '\r') {
        // ignore
      } else {
        field += c;
      }
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

const rows = parseCSV(content, '\t');
console.log('Parsed rows:', rows.length);

const header = rows[0];
console.log('HEADER:', header.map((h, i) => i + '=' + h.trim()).join(' | '));

const data = rows.slice(1).filter((r) => r.length > 1 && r[1] && r[1].trim().length > 0);
console.log('Data rows:', data.length);

// Write a normalized JSON for further processing
const normalized = data.map((r) => {
  const get = (i) => (r[i] !== undefined ? r[i].trim() : '');
  return {
    pr: get(0),
    url: get(1),
    title: get(2),
    contentType: get(3),
    isRendered: get(4),
    httpStatus: get(5),
    organicTraffic: get(6),
    depth: get(7),
    internalOutlinksRaw: get(8),
    internalCodes: get(9),
    internalCount: get(10),
    externalOutlinksRaw: get(11),
    externalCodes: get(12),
    externalCount: get(13),
  };
});

fs.writeFileSync('C:/Users/saiww/loveverse-frontend/audit-normalized.json', JSON.stringify(normalized, null, 2));

// Summary statistics
let totalInternal = 0;
let totalExternal = 0;
const internalDests = new Map(); // url -> count
const externalDests = new Map(); // url -> count
const sourceMap = new Map(); // dest -> Set(source)
const codesInternal = new Map();
const codesExternal = new Map();

for (const row of normalized) {
  const intUrls = row.internalOutlinksRaw.split('\n').map((s) => s.trim()).filter(Boolean);
  const intCodes = row.internalCodes.split('\n').map((s) => s.trim()).filter(Boolean);
  const extUrls = row.externalOutlinksRaw.split('\n').map((s) => s.trim()).filter(Boolean);
  const extCodes = row.externalCodes.split('\n').map((s) => s.trim()).filter(Boolean);

  for (let i = 0; i < intUrls.length; i++) {
    const u = intUrls[i];
    totalInternal++;
    internalDests.set(u, (internalDests.get(u) || 0) + 1);
    if (!sourceMap.has('I:' + u)) sourceMap.set('I:' + u, new Set());
    sourceMap.get('I:' + u).add(row.url);
    const code = intCodes[i] || '?';
    codesInternal.set(code, (codesInternal.get(code) || 0) + 1);
  }
  for (let i = 0; i < extUrls.length; i++) {
    const u = extUrls[i];
    totalExternal++;
    externalDests.set(u, (externalDests.get(u) || 0) + 1);
    if (!sourceMap.has('E:' + u)) sourceMap.set('E:' + u, new Set());
    sourceMap.get('E:' + u).add(row.url);
    const code = extCodes[i] || '?';
    codesExternal.set(code, (codesExternal.get(code) || 0) + 1);
  }
}

console.log('\n=== SUMMARY ===');
console.log('Total source URLs:', data.length);
console.log('Total internal broken-link occurrences:', totalInternal);
console.log('Total external broken-link occurrences:', totalExternal);
console.log('Unique internal broken destinations:', internalDests.size);
console.log('Unique external broken destinations:', externalDests.size);

console.log('\n=== INTERNAL CODE DISTRIBUTION ===');
for (const [c, n] of codesInternal) console.log(c, ':', n);
console.log('\n=== EXTERNAL CODE DISTRIBUTION ===');
for (const [c, n] of codesExternal) console.log(c, ':', n);

console.log('\n=== INTERNAL BROKEN DESTINATIONS (dedup) ===');
for (const [u, n] of [...internalDests.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(n + 'x', u, '| sources:', sourceMap.get('I:' + u).size);
}

console.log('\n=== EXTERNAL BROKEN DESTINATIONS (dedup) ===');
for (const [u, n] of [...externalDests.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(n + 'x', u, '| sources:', sourceMap.get('E:' + u).size);
}

// Save source lists per dest for deep analysis
const out = {
  normalized,
  internalDestToSources: {},
  externalDestToSources: {},
};
for (const [k, set] of sourceMap) {
  const [type, url] = [k[0], k.slice(2)];
  const key = (type === 'I' ? 'internal' : 'external') + 'DestToSources';
  out[key][url] = [...set];
}
fs.writeFileSync('C:/Users/saiww/loveverse-frontend/audit-analysis.json', JSON.stringify(out, null, 2));
console.log('\nWrote audit-analysis.json');
