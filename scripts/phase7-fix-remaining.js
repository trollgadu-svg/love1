/**
 * PHASE 7 — REMAINING CANONICAL FIXES
 * 
 * Handles pages that the initial audit couldn't auto-fix:
 * - Pages with generateMetadata() (dynamic)
 * - Pages with different metadata patterns
 * - Pages with layout.tsx files that need canonical
 * - Pages with paginated routes
 */

const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const APP_DIR = path.join(ROOT, 'src', 'app');
const SITE_URL = 'https://www.myloveverse.com';

function readFileSafe(p) {
  try { return fs.readFileSync(p, 'utf8'); } catch { return ''; }
}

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
  rel = rel.replace(/\/page\.tsx$/, '').replace(/\/page\.ts$/, '');
  if (!rel) return '/';
  return '/' + rel;
}

function isDynamicRoute(route) {
  return route.includes('[') && route.includes(']');
}

// Get all pages
const allPages = getAllPageFiles(APP_DIR);
console.log(`Scanning ${allPages.length} pages for remaining canonical issues...\n`);

let fixedCount = 0;
let skippedCount = 0;

for (const file of allPages) {
  const route = routeFromFile(file);
  const content = readFileSafe(file);
  const expectedCanonical = route === '/' ? SITE_URL : `${SITE_URL}${route}`;
  
  // Skip dynamic routes - they use generateMetadata() at runtime
  if (isDynamicRoute(route)) {
    // Check if they have a layout.tsx that might need fixing
    const dir = path.dirname(file);
    const layoutFile = path.join(dir, 'layout.tsx');
    if (fs.existsSync(layoutFile)) {
      let layoutContent = readFileSafe(layoutFile);
      if (layoutContent.includes('alternates') && layoutContent.includes('canonical')) {
        // Check if layout canonical is wrong
        const altMatch = layoutContent.match(/alternates\s*:\s*\{[\s\S]*?canonical\s*:\s*['"]([^'"]+)['"]/);
        if (altMatch && altMatch[1] !== expectedCanonical) {
          // Fix layout canonical
          const fixed = layoutContent.replace(
            /alternates\s*:\s*\{[\s\S]*?canonical\s*:\s*['"]([^'"]+)['"]/,
            `alternates: {\n      canonical: "${expectedCanonical}"`
          );
          if (fixed !== layoutContent) {
            fs.writeFileSync(layoutFile, fixed, 'utf8');
            console.log(`✓ Fixed layout canonical for ${route} (layout.tsx)`);
            fixedCount++;
          }
        }
      }
    }
    skippedCount++;
    continue;
  }

  // Check if page already has a proper canonical
  const altMatch = content.match(/alternates\s*:\s*\{[\s\S]*?canonical\s*:\s*['"]([^'"]+)['"]/);
  if (altMatch) {
    const canonical = altMatch[1];
    if (canonical === expectedCanonical) {
      continue; // Already correct
    }
  }

  // Page needs fixing - determine the pattern
  let newContent = content;

  // Pattern 1: export const metadata: Metadata = { ... }
  if (content.includes('export const metadata: Metadata = {')) {
    // Check if it already has alternates
    if (content.includes('alternates')) {
      // Replace existing alternates canonical
      newContent = content.replace(
        /alternates\s*:\s*\{[\s\S]*?canonical\s*:\s*['"][^'"]*['"][\s\S]*?\}/,
        `alternates: {\n    canonical: "${expectedCanonical}",\n  }`
      );
    } else {
      // Add alternates before closing }
      newContent = content.replace(
        /(export const metadata: Metadata = \{[\s\S]*?)(\n\};)/,
        (match, before, closing) => {
          return before + `\n  alternates: {\n    canonical: "${expectedCanonical}",\n  },` + closing;
        }
      );
    }
  }
  
  // Pattern 2: export async function generateMetadata
  else if (content.includes('export async function generateMetadata')) {
    // Find the return statement and add alternates
    if (!content.includes('alternates')) {
      newContent = content.replace(
        /return\s*\{/,
        `return {\n    alternates: {\n      canonical: "${expectedCanonical}",\n    },`
      );
    } else {
      // Replace existing alternates
      newContent = content.replace(
        /alternates\s*:\s*\{[\s\S]*?canonical\s*:\s*['"][^'"]*['"][\s\S]*?\}/,
        `alternates: {\n      canonical: "${expectedCanonical}",\n    }`
      );
    }
  }
  
  // Pattern 3: export const metadata = { (without type annotation)
  else if (content.match(/export\s+const\s+metadata\s*=\s*\{/)) {
    if (content.includes('alternates')) {
      newContent = content.replace(
        /alternates\s*:\s*\{[\s\S]*?canonical\s*:\s*['"][^'"]*['"][\s\S]*?\}/,
        `alternates: {\n    canonical: "${expectedCanonical}",\n  }`
      );
    } else {
      newContent = content.replace(
        /(export\s+const\s+metadata\s*=\s*\{[\s\S]*?)(\n\};)/,
        (match, before, closing) => {
          return before + `\n  alternates: {\n    canonical: "${expectedCanonical}",\n  },` + closing;
        }
      );
    }
  }

  if (newContent !== content) {
    fs.writeFileSync(file, newContent, 'utf8');
    console.log(`✓ Fixed canonical for ${route}`);
    fixedCount++;
  } else {
    console.log(`⚠ Could not fix ${route} - unknown metadata pattern`);
  }
}

console.log(`\n=== RESULTS ===`);
console.log(`Fixed: ${fixedCount}`);
console.log(`Skipped (dynamic): ${skippedCount}`);
console.log(`Total scanned: ${allPages.length}`);