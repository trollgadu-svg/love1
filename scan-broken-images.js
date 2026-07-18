const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');

const SRC_DIR = path.join(__dirname, 'src');
const SCRIPTS_DIR = path.join(__dirname, 'scripts');
const PUBLIC_DIR = path.join(__dirname, 'public');
const NEXT_CONFIG = path.join(__dirname, 'next.config.ts');

// Patterns to find image URLs
const IMG_PATTERNS = [
  /https?:\/\/images\.unsplash\.com\/[^\s"'`)>,\]]+/g,
  /https?:\/\/res\.cloudinary\.com\/[^\s"'`)>,\]]+/g,
  /https?:\/\/[^'"\s`>)]+\.cloudinary\.com\/[^\s"'`)>,\]]+/g,
  /_next\/image\?url=[^&\s"'`)>,\]]+/g,
  /https?:\/\/[^\s"'`)>,\]]+\.(jpg|jpeg|png|gif|webp|svg|avif)/gi,
  /"og:image"[^>]*content="([^"]+)"/g,
  /twitter:image[^>]*content="([^"]+)"/g,
  /"image"[:\s]*"([^"]+)"/g,
  /imageUrl[:\s]*["']([^"']+)/g,
  /src=[\w{][^"'`)>,\]]*\.(jpg|jpeg|png|gif|webp|svg|avif)/gi,
];

const extensions = ['.tsx', '.jsx', '.ts', '.js', '.mdx', '.md'];

let allImages = [];

function scanFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const ext = path.extname(filePath);
    if (!extensions.includes(ext) && !filePath.endsWith('.config.ts') && !filePath.endsWith('.config.js')) return;

    // Find all image URLs in the file
    for (const pattern of IMG_PATTERNS) {
      let match;
      while ((match = pattern.exec(content)) !== null) {
        let url = match[1] || match[0];
        // Clean up the URL
        url = url.replace(/["'`)>,\]]/g, '').trim();
        if (url.startsWith('http') || url.startsWith('/_next')) {
          allImages.push({
            file: path.relative(__dirname, filePath),
            url: url.startsWith('/_next') ? `http://localhost:3000${url}` : url,
            original: match[0],
            line: content.substring(0, match.index).split('\n').length,
          });
        }
      }
    }
  } catch (e) {
    // skip binary files
  }
}

function walkDir(dir) {
  try {
    const files = fs.readdirSync(dir, { withFileTypes: true });
    for (const file of files) {
      const fullPath = path.join(dir, file.name);
      if (file.isDirectory()) {
        if (!file.name.startsWith('node_modules') && !file.name.startsWith('.next') && !file.name.startsWith('.git')) {
          walkDir(fullPath);
        }
      } else {
        scanFile(fullPath);
      }
    }
  } catch (e) {
    // skip
  }
}

console.log('Starting scan...');
walkDir(SRC_DIR);
walkDir(SCRIPTS_DIR);
scanFile(NEXT_CONFIG);

// Deduplicate
const unique = [];
const seen = new Set();
for (const img of allImages) {
  const key = img.url;
  if (!seen.has(key)) {
    seen.add(key);
    unique.push(img);
  }
}

console.log(`\nFound ${unique.length} unique image URLs across ${allImages.length} total references.\n`);

// Group by domain
const byDomain = {};
for (const img of unique) {
  let domain = 'unknown';
  try {
    domain = new URL(img.url).hostname;
  } catch (e) {}
  if (!byDomain[domain]) byDomain[domain] = [];
  byDomain[domain].push(img);
}

console.log('Image sources:');
for (const [domain, imgs] of Object.entries(byDomain)) {
  console.log(`  ${domain}: ${imgs.length} images`);
}

// Write all images to a JSON file
fs.writeFileSync('all-images-found.json', JSON.stringify(unique, null, 2));
console.log('\nFull list written to all-images-found.json');