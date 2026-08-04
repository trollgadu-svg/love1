/**
 * Verify sitemap canonical consistency
 */
const fs = require('fs');
const path = require('path');
const SITEMAP_FILE = path.join(process.cwd(), 'src', 'lib', 'sitemap-data.ts');
const NEXT_CONFIG = path.join(process.cwd(), 'next.config.ts');
const SITE_URL = 'https://www.myloveverse.com';

function readFileSafe(p) {
  try { return fs.readFileSync(p, 'utf8'); } catch { return ''; }
}

const text = readFileSafe(SITEMAP_FILE);
const routeRegex = /"(\/[^\"]*)"/g;
const routes = [];
let m;
while ((m = routeRegex.exec(text)) !== null) {
  routes.push(m[1]);
}

console.log('=== SITEMAP CANONICAL URL VERIFICATION ===');
console.log('Total sitemap routes:', routes.length);

// Check for old /honeymoon/ routes
const oldRoutes = routes.filter(r => r.includes('/honeymoon/') && !r.includes('/travel/honeymoon-destinations/'));
if (oldRoutes.length > 0) {
  console.log('⚠ Stale /honeymoon/ routes in sitemap:');
  oldRoutes.forEach(r => console.log('  ' + r));
} else {
  console.log('✓ No stale /honeymoon/ routes in sitemap');
}

// Check for redirect sources in sitemap
const configText = readFileSafe(NEXT_CONFIG);
const redirectMatch = configText.match(/redirects\s*\(\)\s*{[\s\S]*?return\s*\[([\s\S]*?)\]/);
if (redirectMatch) {
  const block = redirectMatch[1];
  const sourceRegex = /source:\s*['"]([^'"]+)['"]/g;
  let conflicts = false;
  let sm;
  while ((sm = sourceRegex.exec(block)) !== null) {
    const src = sm[1];
    if (routes.includes(src)) {
      console.log('⚠ Sitemap contains redirect source:', src);
      conflicts = true;
    }
  }
  if (!conflicts) console.log('✓ No sitemap routes point to redirect sources');
}

// List all sitemap routes for reference
console.log('\nSitemap routes (' + routes.length + ' total):');
routes.forEach(r => {
  const canonical = r === '/' ? SITE_URL : SITE_URL + r;
  console.log(r + ' → ' + canonical);
});