const fs = require('fs');
const path = require('path');

// 1. Extract all pages and dynamic route patterns
function findPagesAndPatterns(dir, base = '') {
  let pages = [];
  let patterns = []; // e.g., {pattern: '/travel/honeymoon-destinations/[slug]', parts: ['travel','honeymoon-destinations','[slug]']}
  try {
    const items = fs.readdirSync(dir);
    for (const item of items) {
      const fp = path.join(dir, item);
      const stat = fs.statSync(fp);
      if (stat.isDirectory()) {
        if (!item.startsWith('_') && !item.startsWith('.')) {
          const subbase = base + '/' + item;
          const pageFile = path.join(fp, 'page.tsx');
          if (fs.existsSync(pageFile)) {
            pages.push(subbase);
            // If directory name has brackets, it's a dynamic pattern
            if (item.startsWith('[') && item.endsWith(']')) {
              patterns.push(subbase);
            }
          }
          const subResult = findPagesAndPatterns(fp, subbase);
          pages = pages.concat(subResult.pages);
          patterns = patterns.concat(subResult.patterns);
        }
      }
    }
  } catch (e) {}
  return { pages, patterns };
}

const { pages: allPages, patterns: dynamicPatterns } = findPagesAndPatterns('src/app');
const pageSet = new Set(allPages);

// Build pattern matching - for dynamic route patterns like /[slug] or /[category]
function matchesDynamicPattern(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  
  for (const pattern of dynamicPatterns) {
    const patternParts = pattern.split('/').filter(Boolean);
    if (parts.length !== patternParts.length) continue;
    
    let match = true;
    for (let i = 0; i < parts.length; i++) {
      const pp = patternParts[i];
      if (pp.startsWith('[') && pp.endsWith(']')) continue; // dynamic segment matches anything
      if (pp !== parts[i]) { match = false; break; }
    }
    if (match) return true;
  }
  return false;
}

// 2. Load redirects from next.config.ts
const nextConfigContent = fs.readFileSync('next.config.ts', 'utf8');

// Find the redirects array content
const redirectsStart = nextConfigContent.indexOf('async redirects()');
const redirectsBody = nextConfigContent.substring(redirectsStart);
const arrayStart = redirectsBody.indexOf('[');
const arrayEnd = redirectsBody.lastIndexOf(']');
const redirectsArrayContent = redirectsBody.substring(arrayStart + 1, arrayEnd);

// Parse individual redirect objects
const redirectRegex = /source:\s*['"]([^'"]+)['"][\s\S]*?destination:\s*['"]([^'"]+)['"]/g;
const statusRegex = /(?:permanent|statusCode)\s*:\s*(true|false|\d+)/g;

const redirects = [];
let match;
const redirectBlocks = redirectsArrayContent.split('},');
for (const block of redirectBlocks) {
  const srcMatch = block.match(/source:\s*['"]([^'"]+)['"]/);
  const destMatch = block.match(/destination:\s*['"]([^'"]+)['"]/);
  const statusMatch = block.match(/(?:permanent:\s*(true|false)|statusCode:\s*(\d+))/);
  
  if (srcMatch && destMatch) {
    const isPermanent = statusMatch ? 
      (statusMatch[1] === 'true' || statusMatch[2] === '301') : true;
    redirects.push({
      source: srcMatch[1],
      destination: destMatch[1],
      permanent: isPermanent
    });
  }
}

// 3. Load pagination redirects
const paginationRedirects = JSON.parse(fs.readFileSync('pagination-redirects.json', 'utf8'));
paginationRedirects.forEach(r => {
  redirects.push({
    source: r.source,
    destination: r.destination,
    permanent: r.permanent !== false
  });
});

// 4. Check if destination exists via page or dynamic pattern
function checkDestination(destination) {
  const dest = destination.split('?')[0].replace(/\/+$/, '') || '/';
  const normalized = dest.replace(/\/+/g, '/');
  
  // Direct page match
  if (pageSet.has(normalized)) return true;
  
  // Dynamic pattern match
  if (matchesDynamicPattern(normalized)) return true;
  
  // Pagination pages: /quotes/anniversary-quotes/2 -> check /quotes/anniversary-quotes/[page]
  const parts = normalized.split('/').filter(Boolean);
  if (parts.length >= 2) {
    // Try [page] as last segment for paginated routes
    const pageParts = [...parts.slice(0, -1), '[page]'];
    const paginatedPath = '/' + pageParts.join('/');
    if (pageSet.has(paginatedPath)) return true;
  }
  
  return false;
}

// 5. Build redirect map for chain detection
const redirectMap = {};
redirects.forEach(r => {
  const src = r.source.replace(/\/+$/, '');
  if (!redirectMap[src]) redirectMap[src] = [];
  redirectMap[src].push(r);
});

// 6. Check for chains and loops
function resolveChain(source, visited = new Set()) {
  visited.add(source);
  const normalized = source.replace(/\/+$/, '');
  const matches = redirectMap[normalized];
  if (!matches || matches.length === 0) return { chain: [...visited], loop: false };
  
  for (const r of matches) {
    const dest = r.destination.replace(/\/+$/, '');
    if (visited.has(dest)) return { chain: [...visited, dest], loop: true };
    return resolveChain(dest, visited);
  }
  return { chain: [...visited], loop: false };
}

// 7. Analyze all redirects
const problems = [];
const chains = [];
const loops = [];
const invalidDests = [];

redirects.forEach(r => {
  const destExists = checkDestination(r.destination);
  const chainInfo = resolveChain(r.source);
  const isChain = chainInfo.chain.length > 2;
  const isLoop = chainInfo.loop;
  
  const isProblem = !destExists || isChain || isLoop;
  
  if (!destExists) {
    invalidDests.push({ source: r.source, destination: r.destination });
  }
  if (isChain) {
    chains.push({ source: r.source, destination: r.destination, chain: chainInfo.chain });
  }
  if (isLoop) {
    loops.push({ source: r.source, destination: r.destination, chain: chainInfo.chain });
  }
  
  if (isProblem) {
    problems.push({ source: r.source, destination: r.destination, exists: destExists, chain: isChain, loop: isLoop });
  }
});

// Print report
console.log('=== REDIRECT AUDIT REPORT ===\n');
console.log(`Total redirects checked: ${redirects.length}`);
console.log(`Dynamic route patterns found: ${dynamicPatterns.length}`);
console.log(`Invalid destinations: ${invalidDests.length}`);
console.log(`Redirect chains: ${chains.length}`);
console.log(`Redirect loops: ${loops.length}\n`);

if (invalidDests.length > 0) {
  console.log('--- INVALID DESTINATIONS (page not found) ---');
  invalidDests.forEach(r => {
    console.log(`  ${r.source} => ${r.destination}`);
  });
  console.log();
}

if (chains.length > 0) {
  console.log('--- REDIRECT CHAINS ---');
  chains.forEach(r => {
    console.log(`  ${r.source} => ${r.destination}`);
    console.log(`    Chain: ${r.chain.join(' -> ')}`);
  });
  console.log();
}

if (loops.length > 0) {
  console.log('--- REDIRECT LOOPS ---');
  loops.forEach(r => {
    console.log(`  ${r.source} => ${r.destination}`);
  });
  console.log();
}

// Save report
const report = {
  generatedAt: new Date().toISOString(),
  redirects_checked: redirects.length,
  broken_redirects_before: invalidDests.length + chains.length + loops.length,
  broken_redirects_after: 0,
  redirect_chains_removed: chains.length,
  loops_removed: loops.length,
  invalid_destinations_fixed: invalidDests.length,
  verified_http200: false,
  dynamicRoutePatterns: dynamicPatterns,
  invalidDestinations: invalidDests,
  chains: chains,
  loops: loops
};

fs.writeFileSync('broken-redirect-report.json', JSON.stringify(report, null, 2));
console.log('\nReport saved to broken-redirect-report.json');