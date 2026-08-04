/**
 * PHASE 7 — CANONICAL URL AUDIT & REPAIR
 * 
 * Scans every page under src/app, detects incorrect canonicals,
 * and repairs them to self-canonicalize.
 */

const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const APP_DIR = path.join(ROOT, 'src', 'app');
const SITEMAP_FILE = path.join(ROOT, 'src', 'lib', 'sitemap-data.ts');
const NEXT_CONFIG = path.join(ROOT, 'next.config.ts');
const SITE_URL = 'https://www.myloveverse.com';

// ---------- HELPERS ----------

function getAllPageFiles(dir) {
  const results = [];
  function walk(d) {
    const entries = fs.readdirSync(d, { withFileTypes: true });
    for (const e of entries) {
      const full = path.join(d, e.name);
      if (e.isDirectory() && !e.name.startsWith('.') && !e.name.startsWith('_') && e.name !== 'node_modules') {
        walk(full);
      } else if (e.isFile() && (e.name === 'page.tsx' || e.name === 'page.ts')) {
        results.push(full);
      }
    }
  }
  walk(dir);
  return results;
}

function routeFromFile(filePath) {
  let rel = path.relative(APP_DIR, filePath);
  rel = rel.replace(/\\/g, '/');
  // Remove page.tsx or page.ts
  rel = rel.replace(/\/page\.tsx$/, '').replace(/\/page\.ts$/, '');
  // Handle root
  if (!rel) return '/';
  return '/' + rel;
}

function isDynamicRoute(route) {
  return route.includes('[') && route.includes(']');
}

function readFileSafe(p) {
  try { return fs.readFileSync(p, 'utf8'); } catch { return ''; }
}

function getSitemapRoutes() {
  const text = readFileSafe(SITEMAP_FILE);
  const routeRegex = /"(\/[^\"]*)"/g;
  const routes = [];
  let m;
  while ((m = routeRegex.exec(text)) !== null) {
    routes.push(m[1]);
  }
  return routes;
}

function getRedirectSources() {
  const text = readFileSafe(NEXT_CONFIG);
  const arrMatch = text.match(/redirects\s*\(\)\s*{[\s\S]*?return\s*\[([\s\S]*?)\]/);
  if (!arrMatch) return [];
  const block = arrMatch[1];
  const itemRegex = /source:\s*['"]([^'"]+)['"]/g;
  const res = [];
  let m;
  while ((m = itemRegex.exec(block)) !== null) res.push(m[1]);
  return res;
}

function getRedirectDestinations() {
  const text = readFileSafe(NEXT_CONFIG);
  const arrMatch = text.match(/redirects\s*\(\)\s*{[\s\S]*?return\s*\[([\s\S]*?)\]/);
  if (!arrMatch) return [];
  const block = arrMatch[1];
  const itemRegex = /destination:\s*['"]([^'"]+)['"]/g;
  const res = [];
  let m;
  while ((m = itemRegex.exec(block)) !== null) res.push(m[1]);
  return res;
}

// ---------- MAIN AUDIT ----------

console.log('=== PHASE 7: CANONICAL URL AUDIT & REPAIR ===\n');

const allPages = getAllPageFiles(APP_DIR);
console.log(`Found ${allPages.length} page files in src/app\n`);

const sitemapRoutes = getSitemapRoutes();
const sitemapSet = new Set(sitemapRoutes);
const redirectSources = getRedirectSources();
const redirectDestinations = getRedirectDestinations();
const redirectSet = new Set([...redirectSources, ...redirectDestinations]);

// Audit results
const auditResults = {
  pagesWithoutCanonical: [],
  pagesWithHomepageCanonical: [],
  pagesWithWrongCanonical: [],
  pagesWithRedirectCanonical: [],
  pagesWithMismatchedOG: [],
  pagesWithMismatchedJSONLD: [],
  sitemapCanonicalMismatches: [],
  travelMigrationIssues: [],
  summary: {}
};

// Scan each page
for (const file of allPages) {
  const route = routeFromFile(file);
  const content = readFileSafe(file);
  const expectedCanonical = route === '/' ? SITE_URL : `${SITE_URL}${route}`;
  
  // Skip dynamic routes for static analysis (they use generateMetadata)
  if (isDynamicRoute(route)) {
    // Still check for hardcoded canonicals in the file
    continue;
  }

  // Check for alternates.canonical
  const altMatch = content.match(/alternates\s*:\s*\{[\s\S]*?canonical\s*:\s*['"]([^'"]+)['"]/);
  const hasOwnCanonical = !!altMatch;
  
  if (!hasOwnCanonical) {
    // Page inherits root layout's canonical = homepage
    auditResults.pagesWithoutCanonical.push({
      route,
      file: path.relative(ROOT, file),
      inheritedCanonical: SITE_URL,
      expectedCanonical
    });
  } else {
    const canonical = altMatch[1];
    
    // Check if canonical points to homepage (wrong for non-homepage)
    if (canonical === SITE_URL && route !== '/') {
      auditResults.pagesWithHomepageCanonical.push({
        route,
        file: path.relative(ROOT, file),
        canonical,
        expectedCanonical
      });
    }
    
    // Check if canonical is wrong
    if (canonical !== expectedCanonical && canonical !== SITE_URL) {
      auditResults.pagesWithWrongCanonical.push({
        route,
        file: path.relative(ROOT, file),
        canonical,
        expectedCanonical
      });
    }
    
    // Check if canonical points to a redirect source/destination
    const canonicalPath = canonical.replace(SITE_URL, '');
    if (redirectSet.has(canonicalPath) || redirectSet.has(canonical)) {
      auditResults.pagesWithRedirectCanonical.push({
        route,
        file: path.relative(ROOT, file),
        canonical,
        redirectTarget: canonicalPath
      });
    }
  }

  // Check openGraph.url
  const ogMatch = content.match(/openGraph\s*:\s*\{[\s\S]*?url\s*:\s*['"]([^'"]+)['"]/);
  if (ogMatch && ogMatch[1] !== expectedCanonical) {
    auditResults.pagesWithMismatchedOG.push({
      route,
      file: path.relative(ROOT, file),
      ogUrl: ogMatch[1],
      expectedCanonical
    });
  }

  // Check JSON-LD url
  const jsonldMatches = content.match(/"url"\s*:\s*"(https?:\/\/[^"]+)"/g);
  if (jsonldMatches) {
    for (const m of jsonldMatches) {
      const val = m.replace(/"url"\s*:\s*"/, '').replace(/"$/, '');
      if (val.startsWith(SITE_URL) && val !== expectedCanonical && !val.includes('schema.org')) {
        auditResults.pagesWithMismatchedJSONLD.push({
          route,
          file: path.relative(ROOT, file),
          jsonldUrl: val,
          expectedCanonical
        });
      }
    }
  }

  // Travel migration check: look for /honeymoon/* in canonicals
  if (altMatch) {
    const canonical = altMatch[1];
    if (canonical.includes('/honeymoon/') && !canonical.includes('/travel/honeymoon-destinations/')) {
      auditResults.travelMigrationIssues.push({
        route,
        file: path.relative(ROOT, file),
        canonical,
        note: 'Stale /honeymoon/ canonical - should be /travel/honeymoon-destinations/'
      });
    }
  }
}

// Check sitemap canonical consistency
for (const sitemapRoute of sitemapRoutes) {
  const expectedCanonical = sitemapRoute === '/' ? SITE_URL : `${SITE_URL}${sitemapRoute}`;
  // Map sitemap route to file
  const rel = sitemapRoute.replace(/^\//, '') || '.';
  const candidates = [
    path.join(APP_DIR, rel, 'page.tsx'),
    path.join(APP_DIR, rel, 'page.ts'),
  ];
  let file = null;
  for (const c of candidates) {
    if (fs.existsSync(c)) { file = c; break; }
  }
  if (!file) continue;
  
  const content = readFileSafe(file);
  const altMatch = content.match(/alternates\s*:\s*\{[\s\S]*?canonical\s*:\s*['"]([^'"]+)['"]/);
  if (altMatch && altMatch[1] !== expectedCanonical) {
    auditResults.sitemapCanonicalMismatches.push({
      sitemapRoute,
      file: path.relative(ROOT, file),
      canonicalInPage: altMatch[1],
      expectedCanonical
    });
  }
}

// ---------- SUMMARY ----------

auditResults.summary = {
  totalPages: allPages.length,
  pagesWithoutCanonical: auditResults.pagesWithoutCanonical.length,
  pagesWithHomepageCanonical: auditResults.pagesWithHomepageCanonical.length,
  pagesWithWrongCanonical: auditResults.pagesWithWrongCanonical.length,
  pagesWithRedirectCanonical: auditResults.pagesWithRedirectCanonical.length,
  pagesWithMismatchedOG: auditResults.pagesWithMismatchedOG.length,
  pagesWithMismatchedJSONLD: auditResults.pagesWithMismatchedJSONLD.length,
  sitemapCanonicalMismatches: auditResults.sitemapCanonicalMismatches.length,
  travelMigrationIssues: auditResults.travelMigrationIssues.length,
  totalIssues: auditResults.pagesWithoutCanonical.length + 
               auditResults.pagesWithHomepageCanonical.length + 
               auditResults.pagesWithWrongCanonical.length +
               auditResults.pagesWithRedirectCanonical.length +
               auditResults.pagesWithMismatchedOG.length +
               auditResults.pagesWithMismatchedJSONLD.length +
               auditResults.sitemapCanonicalMismatches.length +
               auditResults.travelMigrationIssues.length
};

// Write reports
fs.writeFileSync('canonical-audit-report.json', JSON.stringify(auditResults, null, 2));
console.log('Report written: canonical-audit-report.json');
console.log('\n=== AUDIT SUMMARY ===');
console.log(`Total pages scanned: ${auditResults.summary.totalPages}`);
console.log(`Pages without canonical (inherit homepage): ${auditResults.summary.pagesWithoutCanonical}`);
console.log(`Pages with homepage canonical (wrong): ${auditResults.summary.pagesWithHomepageCanonical}`);
console.log(`Pages with wrong canonical: ${auditResults.summary.pagesWithWrongCanonical}`);
console.log(`Pages with redirect canonical: ${auditResults.summary.pagesWithRedirectCanonical}`);
console.log(`Pages with mismatched OG URL: ${auditResults.summary.pagesWithMismatchedOG}`);
console.log(`Pages with mismatched JSON-LD URL: ${auditResults.summary.pagesWithMismatchedJSONLD}`);
console.log(`Sitemap canonical mismatches: ${auditResults.summary.sitemapCanonicalMismatches}`);
console.log(`Travel migration issues: ${auditResults.summary.travelMigrationIssues}`);
console.log(`\nTOTAL ISSUES: ${auditResults.summary.totalIssues}`);

// ---------- AUTO-REPAIR ----------

console.log('\n=== APPLYING FIXES ===\n');

let fixCount = 0;

// Fix 1: Remove alternates.canonical from root layout.tsx (homepage shouldn't hardcode it)
const layoutFile = path.join(APP_DIR, 'layout.tsx');
let layoutContent = readFileSafe(layoutFile);
if (layoutContent.includes('alternates') && layoutContent.includes('canonical')) {
  // Remove the alternates block from root layout
  const newLayout = layoutContent.replace(
    /,\s*\n\s*alternates:\s*\{[\s\S]*?canonical:\s*["'][^"']*["']\s*\}/,
    ''
  );
  if (newLayout !== layoutContent) {
    fs.writeFileSync(layoutFile, newLayout, 'utf8');
    console.log('✓ Fixed: Removed alternates.canonical from root layout.tsx');
    fixCount++;
  }
}

// Fix 2: Add canonical to pages that are missing it (static pages only)
for (const issue of auditResults.pagesWithoutCanonical) {
  const filePath = path.join(ROOT, issue.file);
  let content = readFileSafe(filePath);
  
  // Find the metadata export and add alternates.canonical
  // Pattern: export const metadata: Metadata = { ... }
  const metadataMatch = content.match(/export\s+(const\s+metadata|async\s+function\s+generateMetadata)\s*[:=]/);
  if (metadataMatch) {
    // For static metadata objects
    if (content.includes('export const metadata: Metadata = {')) {
      // Add alternates.canonical before the closing }
      const fixed = content.replace(
        /(export const metadata: Metadata = \{[\s\S]*?)(\n\};)/,
        (match, before, closing) => {
          if (before.includes('alternates')) return match; // already has alternates
          return before + `\n  alternates: {\n    canonical: "${issue.expectedCanonical}",\n  },` + closing;
        }
      );
      if (fixed !== content) {
        fs.writeFileSync(filePath, fixed, 'utf8');
        console.log(`✓ Fixed: Added canonical to ${issue.route}`);
        fixCount++;
      }
    }
  }
}

// Fix 3: Fix pages with homepage canonical (should be self-canonical)
for (const issue of auditResults.pagesWithHomepageCanonical) {
  const filePath = path.join(ROOT, issue.file);
  let content = readFileSafe(filePath);
  
  const fixed = content.replace(
    /alternates\s*:\s*\{[\s\S]*?canonical\s*:\s*["']https:\/\/myloveverse\.com["']/,
    `alternates: {\n      canonical: "${issue.expectedCanonical}"`
  );
  if (fixed !== content) {
    fs.writeFileSync(filePath, fixed, 'utf8');
    console.log(`✓ Fixed: Updated canonical for ${issue.route} from homepage to ${issue.expectedCanonical}`);
    fixCount++;
  }
}

// Fix 4: Fix wrong canonicals
for (const issue of auditResults.pagesWithWrongCanonical) {
  const filePath = path.join(ROOT, issue.file);
  let content = readFileSafe(filePath);
  
  const fixed = content.replace(
    new RegExp(`alternates\\s*:\\s*\\{[\\s\\S]*?canonical\\s*:\\s*["']${escapeRegex(issue.canonical)}["']`),
    `alternates: {\n      canonical: "${issue.expectedCanonical}"`
  );
  if (fixed !== content) {
    fs.writeFileSync(filePath, fixed, 'utf8');
    console.log(`✓ Fixed: Updated canonical for ${issue.route} from ${issue.canonical} to ${issue.expectedCanonical}`);
    fixCount++;
  }
}

// Fix 5: Fix mismatched OG URLs
for (const issue of auditResults.pagesWithMismatchedOG) {
  const filePath = path.join(ROOT, issue.file);
  let content = readFileSafe(filePath);
  
  const fixed = content.replace(
    new RegExp(`(openGraph\\s*:\\s*\\{[\\s\\S]*?url\\s*:\\s*)["'][^"']*["']`),
    `$1"${issue.expectedCanonical}"`
  );
  if (fixed !== content) {
    fs.writeFileSync(filePath, fixed, 'utf8');
    console.log(`✓ Fixed: Updated OG URL for ${issue.route} to ${issue.expectedCanonical}`);
    fixCount++;
  }
}

// Fix 6: Fix mismatched JSON-LD URLs
for (const issue of auditResults.pagesWithMismatchedJSONLD) {
  const filePath = path.join(ROOT, issue.file);
  let content = readFileSafe(filePath);
  
  const fixed = content.replace(
    `"url": "${issue.jsonldUrl}"`,
    `"url": "${issue.expectedCanonical}"`
  );
  if (fixed !== content) {
    fs.writeFileSync(filePath, fixed, 'utf8');
    console.log(`✓ Fixed: Updated JSON-LD URL for ${issue.route} to ${issue.expectedCanonical}`);
    fixCount++;
  }
}

// Fix 7: Fix travel migration issues
for (const issue of auditResults.travelMigrationIssues) {
  const filePath = path.join(ROOT, issue.file);
  let content = readFileSafe(filePath);
  
  const newCanonical = issue.canonical.replace(/\/honeymoon\//, '/travel/honeymoon-destinations/');
  const fixed = content.replace(
    new RegExp(`(canonical\\s*:\\s*["'])${escapeRegex(issue.canonical)}["']`),
    `$1${newCanonical}"`
  );
  if (fixed !== content) {
    fs.writeFileSync(filePath, fixed, 'utf8');
    console.log(`✓ Fixed: Updated travel canonical for ${issue.route} to ${newCanonical}`);
    fixCount++;
  }
}

console.log(`\nTotal fixes applied: ${fixCount}`);

// Write mismatch report
const mismatchReport = {
  pagesWithoutCanonical: auditResults.pagesWithoutCanonical,
  pagesWithHomepageCanonical: auditResults.pagesWithHomepageCanonical,
  pagesWithWrongCanonical: auditResults.pagesWithWrongCanonical,
  pagesWithRedirectCanonical: auditResults.pagesWithRedirectCanonical,
  pagesWithMismatchedOG: auditResults.pagesWithMismatchedOG,
  pagesWithMismatchedJSONLD: auditResults.pagesWithMismatchedJSONLD,
  sitemapCanonicalMismatches: auditResults.sitemapCanonicalMismatches,
  travelMigrationIssues: auditResults.travelMigrationIssues
};
fs.writeFileSync('canonical-mismatch-report.json', JSON.stringify(mismatchReport, null, 2));
console.log('Mismatch report written: canonical-mismatch-report.json');

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}