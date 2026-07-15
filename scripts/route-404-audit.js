#!/usr/bin/env node
/**
 * PHASE 2 – 404 & ROUTE CLEANUP
 *
 * Discovers every route in the Next.js App Router and cross-references
 * against the sitemap, internal links, generateStaticParams, canonical URLs.
 */

const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(process.cwd(), 'src', 'app');
const SITEMAP_DATA = path.join(process.cwd(), 'src', 'lib', 'sitemap-data.ts');

// ---------- 1. Discover all filesystem routes ----------
function discoverRoutes() {
  const routes = new Set();
  
  function walk(dir, prefix) {
    let hasPage = false;
    let hasLayout = false;
    try {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (entry.name === 'page.tsx') {
          hasPage = true;
        }
        if (entry.name === 'layout.tsx') {
          hasLayout = true;
        }
        if (entry.name.startsWith('[') && entry.isDirectory()) {
          // dynamic route segment
          const subPrefix = prefix ? `${prefix}/${entry.name}` : `/${entry.name}`;
          walk(path.join(dir, entry.name), subPrefix);
        } else if (entry.isDirectory() && !entry.name.startsWith('_') && !entry.name.startsWith('.')) {
          const subPrefix = prefix ? `${prefix}/${entry.name}` : `/${entry.name}`;
          walk(path.join(dir, entry.name), subPrefix);
        }
      }
    } catch (e) {
      // skip inaccessible
    }
    if (hasPage && prefix !== undefined) {
      routes.add(prefix || '/');
    }
  }
  
  // Handle root
  if (fs.existsSync(path.join(APP_DIR, 'page.tsx'))) {
    routes.add('/');
  }
  
  const entries = fs.readdirSync(APP_DIR, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === 'page.tsx') continue;
    if (entry.name.startsWith('[') && entry.isDirectory()) {
      walk(path.join(APP_DIR, entry.name), `/${entry.name}`);
    } else if (entry.isDirectory() && !entry.name.startsWith('_') && !entry.name.startsWith('.')) {
      walk(path.join(APP_DIR, entry.name), `/${entry.name}`);
    }
  }
  
  return Array.from(routes).sort();
}

// ---------- 2. Extract sitemap routes by parsing sitemap-data.ts ----------
function parseSitemapRoutes() {
  const text = fs.readFileSync(SITEMAP_DATA, 'utf8');
  const routes = new Set();
  
  // Extract all route strings from arrays like "/some-path"
  const routeRegex = /"(\/[^"]*)"/g;
  let match;
  while ((match = routeRegex.exec(text)) !== null) {
    const route = match[1];
    // Filter out template literals and non-route strings
    if (route.startsWith('/') && !route.includes('${') && !route.includes('*')) {
      routes.add(route);
    }
  }
  
  return Array.from(routes).sort();
}

// ---------- 3. Normalize a filesystem route path to a URL path ----------
function fsPathToRoute(fsPath) {
  // Convert e.g. "src/app/love-stories/[slug]/page.tsx" to "/love-stories/[slug]"
  const relative = path.relative(APP_DIR, fsPath);
  const dir = path.dirname(relative); // e.g. "love-stories/[slug]"
  return '/' + dir.replace(/\\/g, '/');
}

// Normalize route for comparison: strip trailing slash, but keep / for root
function normalizeRoute(r) {
  if (r === '/') return '/';
  return r.replace(/\/$/, '');
}

// ---------- 4. Check if a page exists on filesystem ----------
function routeExistsOnFilesystem(route) {
  // Remove leading slash
  let rel = route.replace(/^\//, '');
  if (!rel) rel = '.';
  
  const candidates = [
    path.join(APP_DIR, rel, 'page.tsx'),
    path.join(APP_DIR, rel, 'page.ts'),
    path.join(APP_DIR, rel + '.tsx'),
    path.join(APP_DIR, rel + '.ts'),
  ];
  
  // Also check if it has dir with page.tsx (for dynamic routes)
  const dir = path.join(APP_DIR, rel);
  if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
    if (fs.existsSync(path.join(dir, 'page.tsx'))) return true;
  }
  
  for (const c of candidates) {
    if (fs.existsSync(c)) return true;
  }
  return false;
}

// ---------- 5. Check for generateStaticParams ----------
function hasGenerateStaticParams(route) {
  let rel = route.replace(/^\//, '');
  if (!rel) rel = '';
  
  const pagePath = path.join(APP_DIR, rel, 'page.tsx');
  if (!fs.existsSync(pagePath)) return false;
  
  const content = fs.readFileSync(pagePath, 'utf8');
  return content.includes('generateStaticParams') || content.includes('generateMetadata');
}

// ---------- 6. Check for not-found.tsx in directory ----------
function hasNotFoundFile(route) {
  let rel = route.replace(/^\//, '');
  if (!rel) rel = '';
  
  const notFoundPath = path.join(APP_DIR, rel, 'not-found.tsx');
  return fs.existsSync(notFoundPath);
}

// ---------- 7. Check next.config for redirects ----------
function checkNextConfig() {
  const configPath = path.join(process.cwd(), 'next.config.ts');
  if (!fs.existsSync(configPath)) return [];
  
  const content = fs.readFileSync(configPath, 'utf8');
  const redirects = [];
  
  // Simple regex to find async redirects() patterns
  const redirectMatch = content.match(/source:\s*['"]([^'"]+)['"][\s\S]*?destination:\s*['"]([^'"]+)['"][\s\S]*?permanent:\s*(true|false)/g);
  if (redirectMatch) {
    for (const match of redirectMatch) {
      const source = match.match(/source:\s*['"]([^'"]+)['"]/);
      const dest = match.match(/destination:\s*['"]([^'"]+)['"]/);
      const permanent = match.match(/permanent:\s*(true|false)/);
      if (source && dest) {
        redirects.push({
          source: source[1],
          destination: dest[1],
          permanent: permanent ? permanent[1] === 'true' : false,
        });
      }
    }
  }
  return redirects;
}

// ---------- MAIN ----------
console.log('=== ROUTE 404 AUDIT ===\n');

// Discover filesystem routes
const fsRoutes = discoverRoutes();
console.log(`Filesystem routes: ${fsRoutes.length}`);

// Get sitemap routes
const sitemapRoutes = parseSitemapRoutes();
console.log(`Sitemap routes: ${sitemapRoutes.length}`);

// Check existing redirects
const redirects = checkNextConfig();
console.log(`Existing redirects in next.config: ${redirects.length}`);

// Normalize for comparison
const fsRouteSet = new Set(fsRoutes.map(normalizeRoute));
const sitemapRouteSet = new Set(sitemapRoutes.map(normalizeRoute));

// Routes in filesystem but NOT in sitemap (orphans)
const orphanRoutes = fsRoutes.filter(r => !sitemapRouteSet.has(normalizeRoute(r)));
console.log(`\n--- ORPHAN ROUTES (in FS but not in sitemap) ---`);
orphanRoutes.forEach(r => {
  const hasGSP = hasGenerateStaticParams(r);
  console.log(`  ${r}${hasGSP ? ' [has generateStaticParams]' : ''}`);
});

// Routes in sitemap but NOT in filesystem (missing/deleted)
const missingRoutes = sitemapRoutes.filter(r => !routeExistsOnFilesystem(r));
console.log(`\n--- MISSING ROUTES (in sitemap but no page.tsx) ---`);
missingRoutes.forEach(r => console.log(`  ${r}`));

// Check for not-found.tsx files
const notFoundRoutes = [];
for (const route of fsRoutes) {
  if (hasNotFoundFile(route)) {
    notFoundRoutes.push(route);
  }
}
console.log(`\n--- ROUTES WITH not-found.tsx ---`);
notFoundRoutes.forEach(r => console.log(`  ${r}`));

// Check specific dynamic routes
console.log(`\n--- DYNAMIC ROUTES ---`);
const dynamicRoutes = fsRoutes.filter(r => r.includes('['));
dynamicRoutes.forEach(r => {
  const hasGSP = hasGenerateStaticParams(r);
  console.log(`  ${r}${hasGSP ? ' [has generateStaticParams]' : ' [NO generateStaticParams]'}`);
});

// Summary
console.log(`\n=== SUMMARY ===`);
console.log(`Filesystem routes: ${fsRoutes.length}`);
console.log(`Sitemap URLs: ${sitemapRoutes.length}`);
console.log(`Orphan routes (in FS not sitemap): ${orphanRoutes.length}`);
console.log(`Missing routes (in sitemap not FS): ${missingRoutes.length}`);
console.log(`Dynamic routes: ${dynamicRoutes.length}`);
console.log(`Routes with not-found.tsx: ${notFoundRoutes.length}`);

// Write detailed report
const report = {
  timestamp: new Date().toISOString(),
  totalFsRoutes: fsRoutes.length,
  totalSitemapRoutes: sitemapRoutes.length,
  orphanRoutes,
  missingRoutes,
  dynamicRoutes,
  notFoundRoutes,
  redirects,
  allFsRoutes: fsRoutes,
  allSitemapRoutes: sitemapRoutes,
};

fs.writeFileSync(
  path.join(process.cwd(), 'route-404-audit-report.json'),
  JSON.stringify(report, null, 2)
);

console.log(`\nDetailed report written to route-404-audit-report.json`);