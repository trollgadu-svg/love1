/**
 * Fix script for messageSEOData.ts errors
 * - Fixes keywords: path values → proper arrays from page.tsx files
 * - Fixes missing [ brackets for peopleAlsoSearch, geoEntities, keywordCluster
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.resolve(__dirname, '..', 'src', 'data', 'messages', 'messageSEOData.ts');
const MESSAGES_DIR = path.resolve(__dirname, '..', 'src', 'app', 'messages');

// 1. Read all page.tsx files to get correct keywords arrays
const keywordMap = new Map();
const items = fs.readdirSync(MESSAGES_DIR, { withFileTypes: true });

for (const item of items) {
  if (!item.isDirectory()) continue;
  const slug = item.name;
  const pageFile = path.join(MESSAGES_DIR, slug, '[page]', 'page.tsx');
  if (!fs.existsSync(pageFile)) continue;
  const content = fs.readFileSync(pageFile, 'utf8');

  // Find keywords in generateMetadata
  const genIdx = content.indexOf('export async function generateMetadata');
  if (genIdx === -1) continue;
  const kwIdx = content.indexOf('keywords:', genIdx);
  if (kwIdx === -1) continue;
  const arrStart = content.indexOf('[', kwIdx);
  if (arrStart === -1) continue;

  // Track brackets to find closing ]
  let depth = 0, arrEnd = arrStart;
  for (let i = arrStart; i < content.length; i++) {
    if (content[i] === '[') depth++;
    else if (content[i] === ']') { depth--; if (depth === 0) { arrEnd = i + 1; break; } }
  }
  keywordMap.set(slug, content.substring(arrStart, arrEnd));
}

// 2. Read and fix the data file
let data = fs.readFileSync(DATA_FILE, 'utf8');
const original = data;

// Fix 1: Replace all "keywords: messages/XXX/[page]," with proper arrays
for (const [slug, kwArr] of keywordMap) {
  const oldPattern = `keywords: messages/${slug}/[page],`;
  const newPattern = `keywords: ${kwArr},`;
  // Also try variations
  const regex = new RegExp(`keywords:\\s*messages\\/${slug}\\/\\[page\\],?`, 'g');
  data = data.replace(regex, `keywords: ${kwArr},`);
  if (data.includes(oldPattern)) {
    data = data.replace(oldPattern, newPattern);
  }
}

// Fix 2: Fix missing [ for peopleAlsoSearch
// Pattern: peopleAlsoSearch: {item},{item}...]  → peopleAlsoSearch: [{item},{item}...]
data = data.replace(/peopleAlsoSearch:\s*(\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*(?:\](?=\s*,|\s*\n))?)/g, (match) => {
  if (match.startsWith('peopleAlsoSearch: [')) return match;
  return match.replace(/^peopleAlsoSearch:\s*/, 'peopleAlsoSearch: [');
});

// Fix 3: Fix missing [ for geoEntities (same pattern)
data = data.replace(/geoEntities:\s*(\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*(?:\](?=\s*,|\s*\n))?)/g, (match) => {
  if (match.startsWith('geoEntities: [')) return match;
  return match.replace(/^geoEntities:\s*/, 'geoEntities: [');
});

// Fix 4: Fix missing [ for keywordCluster  
data = data.replace(/keywordCluster:\s*("[^"]*"(?:,\s*"[^"]*")*(?:\])?)/g, (match) => {
  if (match.startsWith('keywordCluster: [')) return match;
  return match.replace(/^keywordCluster:\s*/, 'keywordCluster: [');
});

// Fix remaining keywordCluster that end with ]
data = data.replace(/keywordCluster:\s*\[([^\]]*)\](?=\s*,)/g, (match) => {
  // Already has [, just ensure proper format
  return match;
});

fs.writeFileSync(DATA_FILE, data, 'utf8');
console.log('✅ Fixed messageSEOData.ts');
