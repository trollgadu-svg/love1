#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const pagePath = process.argv[2] || 'src/app/travel/best-honeymoon-destinations/page.tsx';

if (!fs.existsSync(pagePath)) {
  console.error(`File not found: ${pagePath}`);
  process.exit(2);
}

const text = fs.readFileSync(pagePath, 'utf8');

// crude extractor for objects containing href: "..."
const hrefs = [];
const objRegex = /\{[^}]*?href:\s*"([^"]+)"[^}]*?\}/g;
let m;
while ((m = objRegex.exec(text)) !== null) {
  hrefs.push(m[1]);
}

const uniq = Array.from(new Set(hrefs)).sort();

function hrefToRel(href) {
  const clean = href.split('?')[0].split('#')[0];
  if (clean.startsWith('/')) return clean.slice(1).replace(/\/$/, '');
  return clean.replace(/\/$/, '');
}

function existsForHref(href) {
  const rel = hrefToRel(href);
  const cwd = process.cwd();
  const candidates = [
    path.join(cwd, 'src', 'app', rel, 'page.tsx'),
    path.join(cwd, 'src', 'app', rel, 'page.ts'),
    path.join(cwd, 'src', 'app', `${rel}.tsx`),
    path.join(cwd, 'src', 'app', `${rel}.ts`),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return { ok: true, path: p };
  }
  return { ok: false, path: candidates[0] };
}

const present = [];
const missing = [];

for (const href of uniq) {
  const res = existsForHref(href);
  if (res.ok) present.push({ href, found: res.path });
  else missing.push({ href, expected: res.path });
}

console.log('Checked', uniq.length, 'unique links from', pagePath);
console.log('');
console.log('Present routes:', present.length);
present.forEach((p) => console.log('  ✓', p.href, '->', p.found));
console.log('');
console.log('Missing routes:', missing.length);
missing.forEach((m) => console.log('  ✗', m.href, 'expected at', m.expected));

if (missing.length > 0) process.exitCode = 1;
