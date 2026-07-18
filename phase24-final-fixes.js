/**
 * Final targeted fixes for Phase 24
 * Fixes:
 * 1. Pages using page URLs as OG images (should use /og/ images)
 * 2. Missing image properties (alt, width, height)
 * 3. Twitter image mismatch with OG
 */

const fs = require('fs');
const path = require('path');
const APP_DIR = path.join(__dirname, 'src/app');
const OG_DIR = path.join(__dirname, 'public/og');
const SITE_URL = 'https://myloveverse.com';

function getOgImage(route) {
  const parts = route.replace(/^\//, '').split('/');
  const joined = parts.join('-');
  const candidates = [joined + '.jpg', joined + '-og.jpg', joined + '.png'];
  if (parts[0]) candidates.push(parts[0] + '.jpg');
  try {
    const files = fs.readdirSync(OG_DIR);
    for (const c of candidates) { if (files.includes(c)) return '/og/' + c; }
  } catch (e) {}
  return '/og/loveverse-og.jpg';
}

// Known broken image URLs that should be replaced
const pageUrlPatterns = [
  'https://myloveverse.com/love-tools',
  'https://myloveverse.com/love-games',
  'https://myloveverse.com/love-stories',
  'https://myloveverse.com/gifts/experience-gifts-for-couples',
  'https://myloveverse.com/gifts/luxury-romantic-gifts',
  'https://myloveverse.com/gifts/personalized-romantic-gifts',
  'https://myloveverse.com/gifts/proposal-gifts',
  'https://myloveverse.com/travel/honeymoon-destinations',
  'https://myloveverse.com/travel/proposal-destinations',
  'https://myloveverse.com/travel/romantic-destinations',
  'https://myloveverse.com/LoveVerse.png',
];

function fixFile(fullPath, relPath) {
  let content = fs.readFileSync(fullPath, 'utf-8');
  if (!/export\s+(const\s+metadata|async\s+function\s+generateMetadata)/.test(content)) return false;
  
  let changed = false;
  const route = '/' + relPath.replace(/\/page\.tsx$/, '').replace(/\/layout\.tsx$/, '').replace(/\\\\/g, '/').replace(/\/\//g, '/');
  const ogImage = getOgImage(route);
  
  // Extract metadata title
  let metaTitle = 'LoveVerse';
  const mm = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)/);
  if (mm) {
    const metaSection = content.substring(mm.index);
    const otMatch = metaSection.match(/optimizedTitle\s*\|\|\s*["']([^"']+)["']/);
    if (otMatch) metaTitle = otMatch[1];
    else {
      const tMatch = metaSection.match(/title:\s*(?:"([^"]+)"|'([^']+)')/);
      if (tMatch) metaTitle = tMatch[1] || tMatch[2];
    }
  }
  
  // Fix 1: Replace page URLs used as image URLs
  let fixed = false;
  for (const pattern of pageUrlPatterns) {
    const escaped = pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp('url:\\s*["\']' + escaped + '["\']', 'g');
    if (regex.test(content)) {
      content = content.replace(regex, 'url: ' + JSON.stringify(ogImage));
      changed = true;
      fixed = true;
    }
  }
  if (fixed) console.log('  [URL FIX] ' + relPath);
  
  // Fix 2: Ensure twitter images match OG images
  const ogBlockMatch = content.match(/openGraph\s*:\s*\{/);
  const twBlockMatch = content.match(/twitter\s*:\s*\{/);
  
  if (ogBlockMatch && twBlockMatch) {
    // Extract OG image URL
    const ogImgMatch = content.match(/openGraph[^}]*images[^}]*url:\s*["']([^"']+)["']/s);
    const twImgMatch = content.match(/twitter[^}]*images\s*:\s*\[?\s*["']([^"']+)["']/s);
    
    if (ogImgMatch && twImgMatch) {
      const ogUrl = ogImgMatch[1];
      const twUrl = twImgMatch[1];
      
      if (ogUrl !== twUrl && !twUrl.startsWith('http://') && !twUrl.startsWith('https://')) {
        // Replace twitter image to match OG image
        content = content.replace(
          /(twitter[^}]*images\s*:\s*\[?\s*["'])[^"']+(["'])/s,
          '$1' + ogUrl + '$2'
        );
        changed = true;
        console.log('  [TW SYNC] ' + relPath);
      }
    }
  }
  
  // Fix 3: Check for string-only images (missing width/height/alt)
  if (ogBlockMatch) {
    const ogMatch = content.match(/openGraph\s*:\s*\{/);
    if (ogMatch) {
      let bc = 1, ogEnd = ogMatch.index + ogMatch[0].length;
      while (bc > 0 && ogEnd < content.length) {
        if (content[ogEnd] === '{') bc++;
        if (content[ogEnd] === '}') bc--;
        ogEnd++;
      }
      const ogBlock = content.substring(ogMatch.index, ogEnd);
      
      // Check if OG has images: "url" (string) instead of images: [{url,width,height,alt}]
      if (/images\s*:\s*\[?\s*["']/.test(ogBlock) && !/width\s*:/.test(ogBlock)) {
        // Replace with proper object
        const newOG = [
          '    openGraph: {',
          '      title: ' + JSON.stringify(metaTitle) + ',',
          '      description: "' + ogBlock.match(/description:\s*["']([^"']+)["']/)?.[1] || '' + '",',
          '      url: ' + JSON.stringify(SITE_URL + route) + ',',
          '      type: "website",',
          '      siteName: "LoveVerse",',
          '      images: [',
          '        {',
          '          url: ' + JSON.stringify(ogImage) + ',',
          '          width: 1200,',
          '          height: 630,',
          '          alt: ' + JSON.stringify(metaTitle) + ',',
          '        },',
          '      ],',
          '    },'
        ].join('\n');
        // Extract existing title, desc, url from OG block
        const ogTitle = ogBlock.match(/title:\s*(?:"([^"]+)"|'([^']+)')/);
        const ogDesc = ogBlock.match(/description:\s*["']([^"']+)["']/);
        const ogUrl = ogBlock.match(/url:\s*["']([^"']+)["']/);
        
        newOG[1] = '      title: ' + JSON.stringify(ogTitle?.[1] || ogTitle?.[2] || metaTitle) + ',';
        if (ogDesc) newOG[2] = '      description: ' + JSON.stringify(ogDesc[1]) + ',';
        if (ogUrl) newOG[3] = '      url: ' + JSON.stringify(ogUrl[1]) + ',';
        
        content = content.substring(0, ogMatch.index) + newOG.join('\n') + content.substring(ogEnd);
        changed = true;
        console.log('  [FIX IMG OBJ] ' + relPath);
      }
    }
  }
  
  if (changed && content !== fs.readFileSync(fullPath, 'utf-8')) {
    fs.writeFileSync(fullPath, content, 'utf-8');
    return true;
  }
  return changed;
}

// Scan and fix all files
let fixed = 0;
function scan(dir, rel = '') {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    const r = rel ? rel + '/' + entry.name : entry.name;
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('[') && !entry.name.startsWith('_')) scan(full, r);
    } else if (entry.name === 'page.tsx' || entry.name === 'layout.tsx') {
      if (!r.split('/').some(p => p.startsWith('[') && p.endsWith(']'))) {
        if (fixFile(full, r)) fixed++;
      }
    }
  }
}
scan(APP_DIR);
console.log('\nTotal fixed: ' + fixed);