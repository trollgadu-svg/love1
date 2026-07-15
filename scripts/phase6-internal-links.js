/**
 * PHASE 6 — Internal Link Architecture & Orphan Page Elimination
 * 
 * Scans every page under src/app, builds a complete link graph,
 * identifies orphan pages (0 incoming HTML links), and generates
 * fix recommendations.
 * 
 * Usage: node scripts/phase6-internal-links.js
 */

const fs = require('fs');
const path = require('path');

// ============================================================
// CONFIGURATION
// ============================================================
const APP_DIR = path.join('src', 'app');
const COMPONENTS_DIR = path.join('src', 'components');
const MODULES_DIR = path.join('src', 'modules');
const DATA_DIR = path.join('src', 'data');
const LIB_DIR = path.join('src', 'lib');
const EXCLUDE_DIRS = ['node_modules', '.next', 'public'];
const EXCLUDE_PAGES = ['admin', 'login', 'dashboard', 'api', 'robots', 'rss', 'private', 'share', 'result'];

// ============================================================
// STEP 1: Build complete route map
// ============================================================
function buildRouteMap() {
  const routes = [];
  
  function walkDir(dir, basePath) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory() && !EXCLUDE_DIRS.includes(e.name) && !e.name.startsWith('.')) {
        walkDir(full, basePath + '/' + e.name);
      } else if (e.name === 'page.tsx') {
        let p = basePath;
        if (p.startsWith('/')) p = p.slice(1);
        
        // Build route path from src/app
        const appRelative = path.relative(APP_DIR, full).replace(/\\/g, '/');
        const routePath = '/' + appRelative.replace(/\/page\.tsx$/, '');
        
        // Skip excluded pages
        const segments = routePath.split('/').filter(Boolean);
        const shouldExclude = EXCLUDE_PAGES.some(ex => segments.includes(ex));
        if (shouldExclude) continue;
        
        // Determine if dynamic
        const isDynamic = segments.some(s => s.startsWith('[') && s.endsWith(']'));
        
        routes.push({
          path: routePath,
          file: full,
          isDynamic: isDynamic,
          segments: segments,
          depth: segments.length,
        });
      }
    }
  }
  
  walkDir(APP_DIR, '');
  
  // Sort by path
  return routes.sort(function(a, b) { return a.path.localeCompare(b.path); });
}

// ============================================================
// STEP 2: Extract all href links from source files
// ============================================================
function extractAllLinks() {
  const allLinks = [];
  const scannedFiles = [];
  
  const scanDirs = [APP_DIR, COMPONENTS_DIR, MODULES_DIR, DATA_DIR, LIB_DIR];
  
  for (const scanDir of scanDirs) {
    if (!fs.existsSync(scanDir)) continue;
    
    const files = [];
    function walkDir(dir) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const e of entries) {
        const full = path.join(dir, e.name);
        if (e.isDirectory() && !EXCLUDE_DIRS.includes(e.name) && !e.name.startsWith('.')) {
          walkDir(full);
        } else if (e.isFile() && (e.name.endsWith('.tsx') || e.name.endsWith('.ts'))) {
          files.push(full);
        }
      }
    }
    walkDir(scanDir);
    
    for (const file of files) {
      const relativePath = path.relative(process.cwd(), file).replace(/\\/g, '/');
      scannedFiles.push(relativePath);
      
      try {
        const content = fs.readFileSync(file, 'utf-8');
        
        // Extract href="..." patterns
        const hrefRegex = /href=['"]([^'"]+)['"]/g;
        let match;
        
        while ((match = hrefRegex.exec(content)) !== null) {
          const href = match[1];
          const lineNum = content.substring(0, match.index).split('\n').length;
          
          // Skip external URLs, anchors, mailto, tel, protocol-relative, javascript
          if (href.startsWith('http://') || href.startsWith('https://') || 
              href.startsWith('mailto:') || href.startsWith('tel:') || 
              href.startsWith('#') || href.startsWith('//') ||
              href.startsWith('javascript:') || href.startsWith('data:')) {
            continue;
          }
          
          // Skip dynamic template literals
          if (href.includes('${') || href.includes('{slug') || href.includes('{param')) {
            continue;
          }
          
          // Determine the "from" page (the page that contains this link)
          let fromPage = null;
          if (relativePath.startsWith('src/app/') && relativePath.endsWith('/page.tsx')) {
            fromPage = '/' + relativePath.replace('src/app/', '').replace('/page.tsx', '');
          } else if (relativePath.startsWith('src/components/') || relativePath.startsWith('src/modules/')) {
            fromPage = relativePath;
          }
          
          allLinks.push({
            from: fromPage,
            to: href,
            file: relativePath,
            line: lineNum,
            type: 'href',
          });
        }
        
        // Also extract hardcoded paths in strings from data files
        const pathRegex = /['"`](\/[a-zA-Z0-9_\-/]+(?:#[a-zA-Z0-9_\-]+)?)['"`]/g;
        while ((match = pathRegex.exec(content)) !== null) {
          const href = match[1];
          if (href.startsWith('//') || href.includes('${') || href.includes('{')) continue;
          if (href.startsWith('http://') || href.startsWith('https://')) continue;
          if (href.startsWith('#')) continue;
          
          const isDuplicate = allLinks.some(function(l) { return l.file === relativePath && l.to === href && l.type === 'href'; });
          if (!isDuplicate) {
            const lineNum = content.substring(0, match.index).split('\n').length;
            let fromPage = null;
            if (relativePath.startsWith('src/app/') && relativePath.endsWith('/page.tsx')) {
              fromPage = '/' + relativePath.replace('src/app/', '').replace('/page.tsx', '');
            }
            allLinks.push({
              from: fromPage,
              to: href,
              file: relativePath,
              line: lineNum,
              type: 'path',
            });
          }
        }
      } catch (err) {
        console.error('  Error reading ' + file + ': ' + err.message);
      }
    }
  }
  
  return { allLinks: allLinks, scannedFiles: scannedFiles };
}

// ============================================================
// STEP 3: Resolve links to routes
// ============================================================
function resolveLinks(links, routes) {
  const resolved = [];
  
  for (const link of links) {
    let href = link.to;
    
    // Remove query strings
    if (href.includes('?')) {
      href = href.split('?')[0];
    }
    
    // Remove trailing slash (except root)
    if (href !== '/' && href.endsWith('/')) {
      href = href.replace(/\/+$/, '');
    }
    
    // Try to match against routes
    let matchedRoute = null;
    
    // Exact match
    matchedRoute = routes.find(function(r) { return r.path === href; });
    
    // Try with trailing slash
    if (!matchedRoute) {
      matchedRoute = routes.find(function(r) { return r.path === href + '/'; });
    }
    
    // Try without trailing slash
    if (!matchedRoute) {
      const withoutSlash = href.replace(/\/+$/, '') || '/';
      matchedRoute = routes.find(function(r) { return r.path === withoutSlash; });
    }
    
    // Dynamic route match
    if (!matchedRoute) {
      const segments = href.split('/').filter(Boolean);
      for (const route of routes) {
        if (!route.isDynamic) continue;
        const routeSegments = route.path.split('/').filter(Boolean);
        if (segments.length !== routeSegments.length) continue;
        
        let matches = true;
        for (let i = 0; i < segments.length; i++) {
          if (routeSegments[i].startsWith('[') && routeSegments[i].endsWith(']')) continue;
          if (routeSegments[i] !== segments[i]) { matches = false; break; }
        }
        if (matches) { matchedRoute = route; break; }
      }
    }
    
    resolved.push({
      from: link.from,
      to: href,
      file: link.file,
      line: link.line,
      type: link.type,
      matchedRoute: matchedRoute ? matchedRoute.path : null,
      isValid: matchedRoute !== null,
    });
  }
  
  return resolved;
}

// ============================================================
// STEP 4: Build link graph
// ============================================================
function buildLinkGraph(resolvedLinks, routes) {
  const graph = {};
  
  // Initialize all routes
  for (const route of routes) {
    graph[route.path] = {
      path: route.path,
      file: route.file,
      isDynamic: route.isDynamic,
      depth: route.depth,
      incomingLinks: [],
      outgoingLinks: [],
      incomingCount: 0,
      outgoingCount: 0,
      incomingSources: new Set(),
      outgoingTargets: new Set(),
    };
  }
  
  // Process resolved links
  for (const link of resolvedLinks) {
    if (!link.isValid || !link.matchedRoute) continue;
    
    // Determine the source page
    let sourcePage = link.from;
    if (!sourcePage) {
      const file = link.file;
      if (file.startsWith('src/app/') && file.endsWith('/page.tsx')) {
        sourcePage = '/' + file.replace('src/app/', '').replace('/page.tsx', '');
      }
    }
    
    const targetPage = link.matchedRoute;
    
    if (sourcePage && graph[sourcePage]) {
      graph[sourcePage].outgoingLinks.push({ to: targetPage, file: link.file, line: link.line });
      graph[sourcePage].outgoingTargets.add(targetPage);
      graph[sourcePage].outgoingCount = graph[sourcePage].outgoingTargets.size;
    }
    
    if (graph[targetPage]) {
      graph[targetPage].incomingLinks.push({ from: sourcePage || link.file, file: link.file, line: link.line });
      if (sourcePage) {
        graph[targetPage].incomingSources.add(sourcePage);
      }
      graph[targetPage].incomingCount = graph[targetPage].incomingSources.size;
    }
  }
  
  // Convert Sets to Arrays for JSON serialization
  for (const key of Object.keys(graph)) {
    graph[key].incomingSources = Array.from(graph[key].incomingSources);
    graph[key].outgoingTargets = Array.from(graph[key].outgoingTargets);
  }
  
  return graph;
}

// ============================================================
// STEP 5: Identify orphan pages
// ============================================================
function findOrphans(graph, routes) {
  const orphans = [];
  
  for (const route of routes) {
    const node = graph[route.path];
    if (!node) continue;
    
    // Skip dynamic routes (they're templates, not actual pages)
    if (route.isDynamic) continue;
    
    // Skip root page, sitemap, etc.
    if (route.path === '/' || route.path === '/sitemap' || route.path === '/page.tsx') continue;
    
    const incomingCount = node.incomingCount;
    
    if (incomingCount === 0) {
      orphans.push({
        path: route.path,
        file: route.file,
        depth: route.depth,
        incomingCount: 0,
        outgoingCount: node.outgoingCount,
        outgoingTargets: node.outgoingTargets,
      });
    }
  }
  
  return orphans.sort(function(a, b) { return a.path.localeCompare(b.path); });
}

// ============================================================
// STEP 6: Generate fix recommendations
// ============================================================
function generateFixes(orphans, routes) {
  const fixes = [];
  
  for (const orphan of orphans) {
    const path = orphan.path;
    const segments = path.split('/').filter(Boolean);
    
    // Determine parent category
    let parentCategory = null;
    if (segments.length >= 2) {
      parentCategory = '/' + segments.slice(0, -1).join('/');
    }
    
    // Find sibling pages (same parent)
    const siblings = routes.filter(function(r) {
      if (r.path === path) return false;
      const rSegments = r.path.split('/').filter(Boolean);
      if (segments.length === rSegments.length) {
        return segments.slice(0, -1).join('/') === rSegments.slice(0, -1).join('/');
      }
      return false;
    });
    
    // Find parent category page
    const parentRoute = parentCategory ? routes.find(function(r) { return r.path === parentCategory; }) : null;
    
    // Find grandparent
    let grandparentRoute = null;
    if (segments.length >= 3) {
      const grandparentPath = '/' + segments.slice(0, -2).join('/');
      grandparentRoute = routes.find(function(r) { return r.path === grandparentPath; });
    }
    
    // Determine content type
    let contentType = 'unknown';
    if (path.startsWith('/messages/')) contentType = 'message';
    else if (path.startsWith('/love-letters/')) contentType = 'love-letter';
    else if (path.startsWith('/quotes/')) contentType = 'quote';
    else if (path.startsWith('/proposal-ideas/')) contentType = 'proposal';
    else if (path.startsWith('/travel/')) contentType = 'travel';
    else if (path.startsWith('/relationship-advice/')) contentType = 'relationship-advice';
    else if (path.startsWith('/love-stories/')) contentType = 'love-story';
    else if (path.startsWith('/gifts/')) contentType = 'gift';
    else if (path.startsWith('/date-ideas/')) contentType = 'date-idea';
    else if (path.startsWith('/love-tools/')) contentType = 'love-tool';
    else if (path.startsWith('/would-you-rather')) contentType = 'would-you-rather';
    else if (path.startsWith('/couple-adventures/')) contentType = 'couple-adventure';
    else if (path.startsWith('/attachment-style/')) contentType = 'attachment-style';
    else if (path.startsWith('/compare/')) contentType = 'compare';
    else if (path.startsWith('/love-games/')) contentType = 'love-game';
    
    // Generate recommended sources for links
    const recommendedSources = [];
    
    // 1. Parent category page
    if (parentRoute) {
      recommendedSources.push({
        page: parentRoute.path,
        reason: 'Parent category page should link to this sub-page',
        priority: 'high',
      });
    }
    
    // 2. Grandparent category page
    if (grandparentRoute) {
      recommendedSources.push({
        page: grandparentRoute.path,
        reason: 'Grandparent category page should link to this sub-page',
        priority: 'high',
      });
    }
    
    // 3. Sibling pages (cross-link)
    for (const sibling of siblings.slice(0, 5)) {
      recommendedSources.push({
        page: sibling.path,
        reason: 'Sibling page should cross-link',
        priority: 'medium',
      });
    }
    
    // 4. Content-type specific recommendations
    if (contentType === 'message') {
      if (path !== '/messages') {
        recommendedSources.push({
          page: '/messages',
          reason: 'Message hub should link to this message category',
          priority: 'high',
        });
      }
      const quoteRoute = routes.find(function(r) { return r.path === path.replace('/messages/', '/quotes/'); });
      if (quoteRoute) {
        recommendedSources.push({
          page: quoteRoute.path,
          reason: 'Related quote page should link to this message page',
          priority: 'medium',
        });
      }
      const letterRoute = routes.find(function(r) { return r.path === path.replace('/messages/', '/love-letters/'); });
      if (letterRoute) {
        recommendedSources.push({
          page: letterRoute.path,
          reason: 'Related love letter page should link to this message page',
          priority: 'medium',
        });
      }
    }
    
    if (contentType === 'love-letter') {
      if (path !== '/love-letters') {
        recommendedSources.push({
          page: '/love-letters',
          reason: 'Love letters hub should link to this letter category',
          priority: 'high',
        });
      }
      const msgRoute = routes.find(function(r) { return r.path === path.replace('/love-letters/', '/messages/'); });
      if (msgRoute) {
        recommendedSources.push({
          page: msgRoute.path,
          reason: 'Related message page should link to this love letter',
          priority: 'medium',
        });
      }
    }
    
    if (contentType === 'quote') {
      if (path !== '/quotes') {
        recommendedSources.push({
          page: '/quotes',
          reason: 'Quotes hub should link to this quote category',
          priority: 'high',
        });
      }
    }
    
    if (contentType === 'travel') {
      if (path !== '/travel') {
        recommendedSources.push({
          page: '/travel',
          reason: 'Travel hub should link to this destination',
          priority: 'high',
        });
      }
      if (path.startsWith('/travel/proposal-destinations/')) {
        recommendedSources.push({
          page: '/travel/proposal-destinations',
          reason: 'Proposal destinations category should link to this destination',
          priority: 'high',
        });
      }
      if (path.startsWith('/travel/honeymoon-destinations/')) {
        recommendedSources.push({
          page: '/travel/honeymoon-destinations',
          reason: 'Honeymoon destinations category should link to this destination',
          priority: 'high',
        });
      }
      if (path.startsWith('/travel/romantic-destinations/')) {
        recommendedSources.push({
          page: '/travel/romantic-destinations',
          reason: 'Romantic destinations category should link to this destination',
          priority: 'high',
        });
      }
    }
    
    if (contentType === 'proposal') {
      if (path !== '/proposal-ideas') {
        recommendedSources.push({
          page: '/proposal-ideas',
          reason: 'Proposal ideas hub should link to this proposal page',
          priority: 'high',
        });
      }
    }
    
    if (contentType === 'relationship-advice') {
      if (path !== '/relationship-advice') {
        recommendedSources.push({
          page: '/relationship-advice',
          reason: 'Relationship advice hub should link to this category/article',
          priority: 'high',
        });
      }
    }
    
    // 5. Homepage
    recommendedSources.push({
      page: '/',
      reason: 'Homepage should link to this page',
      priority: 'low',
    });
    
    // Deduplicate
    const seen = new Set();
    const uniqueSources = recommendedSources.filter(function(s) {
      if (seen.has(s.page)) return false;
      seen.add(s.page);
      return true;
    });
    
    fixes.push({
      path: path,
      contentType: contentType,
      segments: segments,
      parentCategory: parentCategory,
      incomingCount: 0,
      outgoingCount: orphan.outgoingCount,
      recommendedSources: uniqueSources,
      needsRelatedContent: orphan.outgoingCount < 3,
    });
  }
  
  return fixes;
}

// ============================================================
// STEP 7: Generate reports
// ============================================================
function generateReports(routes, graph, orphans, fixes, resolvedLinks, scannedFiles) {
  const timestamp = new Date().toISOString();
  
  // 1. internal-link-graph.json
  const linkGraph = {};
  for (const key of Object.keys(graph)) {
    const node = graph[key];
    linkGraph[key] = {
      incomingCount: node.incomingCount,
      outgoingCount: node.outgoingCount,
      incomingSources: node.incomingSources,
      outgoingTargets: node.outgoingTargets,
    };
  }
  fs.writeFileSync('internal-link-graph.json', JSON.stringify(linkGraph, null, 2));
  console.log('  ✓ internal-link-graph.json');
  
  // 2. orphan-pages-fixed.json
  const orphanReport = orphans.map(function(o) {
    const fix = fixes.find(function(f) { return f.path === o.path; });
    return {
      path: o.path,
      contentType: fix ? fix.contentType : 'unknown',
      incomingCount: 0,
      outgoingCount: o.outgoingCount,
      recommendedSources: fix ? fix.recommendedSources : [],
      needsRelatedContent: fix ? fix.needsRelatedContent : false,
    };
  });
  fs.writeFileSync('orphan-pages-fixed.json', JSON.stringify(orphanReport, null, 2));
  console.log('  ✓ orphan-pages-fixed.json');
  
  // 3. incoming-links-report.json
  const incomingReport = {};
  for (const route of routes) {
    if (route.isDynamic) continue;
    const node = graph[route.path];
    incomingReport[route.path] = {
      incomingCount: node ? node.incomingCount : 0,
      outgoingCount: node ? node.outgoingCount : 0,
      incomingSources: node ? node.incomingSources : [],
      outgoingTargets: node ? node.outgoingTargets : [],
      needsMoreLinks: node ? node.incomingCount < 3 : true,
    };
  }
  fs.writeFileSync('incoming-links-report.json', JSON.stringify(incomingReport, null, 2));
  console.log('  ✓ incoming-links-report.json');
  
  // 4. site-architecture-report.md
  const validLinks = resolvedLinks.filter(function(l) { return l.isValid; });
  const brokenLinksList = resolvedLinks.filter(function(l) { return !l.isValid; });
  
  let report = '# Site Architecture Report — Phase 6 Internal Links\n\n';
  report += '- **Date:** ' + timestamp + '\n';
  report += '- **Total Routes:** ' + routes.length + '\n';
  report += '- **Files Scanned:** ' + scannedFiles.length + '\n';
  report += '- **Total Links Found:** ' + resolvedLinks.length + '\n';
  report += '- **Valid Links:** ' + validLinks.length + '\n';
  report += '- **Broken Links:** ' + brokenLinksList.length + '\n\n';
  
  report += '## Summary\n\n';
  report += '| Metric | Value |\n';
  report += '|--------|-------|\n';
  report += '| Total Pages | ' + routes.length + ' |\n';
  report += '| Orphan Pages (0 incoming links) | ' + orphans.length + ' |\n';
  
  const lowLinkCount = Object.values(incomingReport).filter(function(r) { return r.needsMoreLinks; }).length;
  const sufficientLinkCount = Object.values(incomingReport).filter(function(r) { return !r.needsMoreLinks; }).length;
  
  report += '| Pages with < 3 incoming links | ' + lowLinkCount + ' |\n';
  report += '| Pages with ≥ 3 incoming links | ' + sufficientLinkCount + ' |\n';
  report += '| Broken Links | ' + brokenLinksList.length + ' |\n\n';
  
  report += '## Orphan Pages (0 Incoming Links)\n\n';
  if (orphans.length === 0) {
    report += '🎉 No orphan pages found!\n\n';
  } else {
    report += '| Page | Content Type | Outgoing Links | Needs Related Content |\n';
    report += '|------|-------------|----------------|----------------------|\n';
    for (const o of orphans) {
      const fix = fixes.find(function(f) { return f.path === o.path; });
      report += '| `' + o.path + '` | ' + (fix ? fix.contentType : 'unknown') + ' | ' + o.outgoingCount + ' | ' + (fix && fix.needsRelatedContent ? '⚠️ Yes' : '✅ No') + ' |\n';
    }
    report += '\n';
    
    report += '### Recommended Fixes\n\n';
    for (const fix of fixes) {
      report += '#### `' + fix.path + '`\n\n';
      report += '- **Content Type:** ' + fix.contentType + '\n';
      report += '- **Parent Category:** ' + (fix.parentCategory || 'N/A') + '\n';
      report += '- **Outgoing Links:** ' + fix.outgoingCount + '\n';
      report += '- **Needs Related Content:** ' + (fix.needsRelatedContent ? '⚠️ Yes' : '✅ No') + '\n\n';
      
      report += '**Recommended sources to add links FROM:**\n\n';
      for (const src of fix.recommendedSources) {
        report += '- [' + src.priority.toUpperCase() + '] `' + src.page + '` — ' + src.reason + '\n';
      }
      report += '\n';
    }
  }
  
  report += '## Pages with < 3 Incoming Links\n\n';
  const lowLinkEntries = Object.entries(incomingReport)
    .filter(function(entry) { return entry[1].needsMoreLinks; })
    .sort(function(a, b) { return a[1].incomingCount - b[1].incomingCount; });
  
  if (lowLinkEntries.length === 0) {
    report += '🎉 All pages have 3+ incoming links!\n\n';
  } else {
    report += '| Page | Incoming Links | Outgoing Links |\n';
    report += '|------|---------------|----------------|\n';
    for (const entry of lowLinkEntries) {
      report += '| `' + entry[0] + '` | ' + entry[1].incomingCount + ' | ' + entry[1].outgoingCount + ' |\n';
    }
    report += '\n';
  }
  
  report += '## Broken Links\n\n';
  if (brokenLinksList.length === 0) {
    report += '🎉 No broken links found!\n\n';
  } else {
    report += '| Broken URL | File | Line |\n';
    report += '|------------|------|------|\n';
    for (const link of brokenLinksList.slice(0, 50)) {
      report += '| `' + link.to + '` | `' + link.file + '` | ' + link.line + ' |\n';
    }
    if (brokenLinksList.length > 50) {
      report += '| ... and ' + (brokenLinksList.length - 50) + ' more | | |\n';
    }
    report += '\n';
  }
  
  report += '## Top-Level Pages with Incoming Links\n\n';
  report += '| Page | Incoming | Outgoing | Status |\n';
  report += '|------|----------|----------|--------|\n';
  const topLevel = Object.entries(incomingReport)
    .filter(function(entry) { return entry[0].split('/').filter(Boolean).length <= 2; })
    .sort(function(a, b) { return b[1].incomingCount - a[1].incomingCount; });
  
  for (const entry of topLevel) {
    const data = entry[1];
    var status;
    if (data.incomingCount >= 3) status = '✅';
    else if (data.incomingCount > 0) status = '⚠️';
    else status = '❌';
    report += '| `' + entry[0] + '` | ' + data.incomingCount + ' | ' + data.outgoingCount + ' | ' + status + ' |\n';
  }
  report += '\n';
  
  fs.writeFileSync('site-architecture-report.md', report, 'utf-8');
  console.log('  ✓ site-architecture-report.md');
  
  return { linkGraph: linkGraph, orphanReport: orphanReport, incomingReport: incomingReport, report: report };
}

// ============================================================
// MAIN
// ============================================================
console.log('\n=== PHASE 6 — Internal Link Architecture & Orphan Page Elimination ===\n');

console.log('Step 1: Building route map...');
const routes = buildRouteMap();
console.log('  Found ' + routes.length + ' routes');

console.log('\nStep 2: Extracting all links from source files...');
const extracted = extractAllLinks();
const allLinks = extracted.allLinks;
const scannedFiles = extracted.scannedFiles;
console.log('  Found ' + allLinks.length + ' links across ' + scannedFiles.length + ' files');

console.log('\nStep 3: Resolving links to routes...');
const resolvedLinks = resolveLinks(allLinks, routes);
const validLinks = resolvedLinks.filter(function(l) { return l.isValid; });
const brokenLinks = resolvedLinks.filter(function(l) { return !l.isValid; });
console.log('  Valid: ' + validLinks.length + ', Broken: ' + brokenLinks.length);

console.log('\nStep 4: Building link graph...');
const graph = buildLinkGraph(resolvedLinks, routes);
console.log('  Graph built with ' + Object.keys(graph).length + ' nodes');

console.log('\nStep 5: Identifying orphan pages...');
const orphans = findOrphans(graph, routes);
console.log('  Found ' + orphans.length + ' orphan pages (0 incoming links)');

console.log('\nStep 6: Generating fix recommendations...');
const fixes = generateFixes(orphans, routes);
console.log('  Generated fixes for ' + fixes.length + ' orphan pages');

console.log('\nStep 7: Generating reports...');
const reports = generateReports(routes, graph, orphans, fixes, resolvedLinks, scannedFiles);

console.log('\n=== RESULTS ===');
console.log('Total Routes: ' + routes.length);
console.log('Orphan Pages: ' + orphans.length);
const lowLinkCount = Object.values(reports.incomingReport).filter(function(r) { return r.needsMoreLinks; }).length;
console.log('Pages with < 3 incoming links: ' + lowLinkCount);
console.log('Broken Links: ' + brokenLinks.length);
console.log('\nReports generated:');
console.log('  - internal-link-graph.json');
console.log('  - orphan-pages-fixed.json');
console.log('  - incoming-links-report.json');
console.log('  - site-architecture-report.md');

// Print orphan pages
if (orphans.length > 0) {
  console.log('\n=== ORPHAN PAGES ===');
  for (const o of orphans) {
    console.log('  ❌ ' + o.path + ' (depth: ' + o.depth + ', outgoing: ' + o.outgoingCount + ')');
  }
}

// Print pages with < 3 incoming links
const lowLinkEntries = Object.entries(reports.incomingReport)
  .filter(function(entry) { return entry[1].needsMoreLinks; })
  .sort(function(a, b) { return a[1].incomingCount - b[1].incomingCount; });

if (lowLinkEntries.length > 0) {
  console.log('\n=== PAGES WITH < 3 INCOMING LINKS ===');
  for (const entry of lowLinkEntries.slice(0, 30)) {
    console.log('  ⚠️ ' + entry[0] + ' (' + entry[1].incomingCount + ' incoming)');
  }
  if (lowLinkEntries.length > 30) {
    console.log('  ... and ' + (lowLinkEntries.length - 30) + ' more');
  }
}

console.log('\n=== DONE ===\n');