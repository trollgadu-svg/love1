const fs = require('fs');
const path = require('path');

// === CONFIGURATION ===
const SCAN_DIRS = ['src/app', 'src/components', 'src/modules', 'src/data', 'src/lib'];
const EXCLUDE_DIRS = ['node_modules', '.next', 'public'];
const ROUTE_MAP_FILE = 'route_map.json';
const REPORT_FILE = 'INTERNAL-LINKS-AUDIT-REPORT.md';

// === BUILD ROUTE MAP ===
function buildRouteMap() {
  const base = path.join('src', 'app');
  const routes = [];
  
  function walk(dir, prefix) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const e of entries) {
      const full = path.join(dir, e.name);
      
      if (e.isDirectory()) {
        const isDynamic = e.name.startsWith('[') && e.name.endsWith(']');
        walk(full, prefix + '/' + e.name);
        if (!isDynamic) {
          // Route directory itself
        }
      } else if (e.name === 'page.tsx' || e.name === 'page.ts' || e.name === 'layout.tsx' || e.name === 'layout.ts') {
        let p = prefix;
        if (p.startsWith('/')) p = p.slice(1);
        
        // Skip path segments that are dynamic params for static route listing
        const segments = p.split('/').filter(Boolean);
        let staticPath = '';
        let isValid = true;
        for (const seg of segments) {
          if (seg.startsWith('[') && seg.endsWith(']')) {
            // This is a dynamic segment, skip adding to static route list
            // but we'll still track that this route exists
            routes.push({ type: 'static', path: staticPath || '/' });
          }
          staticPath = staticPath ? staticPath + '/' + seg : '/' + seg;
        }
        
        // Only add the full path
        if (!routes.find(r => r.path === staticPath)) {
          routes.push({ type: 'static', path: staticPath });
        }
      }
    }
  }
  
  // Simplified: just find all page.tsx files
  function findAllPages(dir, basePath) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory() && !EXCLUDE_DIRS.includes(e.name) && !e.name.startsWith('.')) {
        findAllPages(full, basePath + '/' + e.name);
      } else if (e.name === 'page.tsx') {
        let p = basePath;
        if (p.startsWith('/')) p = p.slice(1);
        
        // Build path
        const segments = p.split('/').filter(Boolean);
        let routePath = '/';
        for (const seg of segments) {
          if (seg.startsWith('[') && seg.endsWith(']')) {
            routePath = routePath === '/' ? '/' + seg : routePath + '/' + seg;
          } else {
            routePath = routePath === '/' ? '/' + seg : routePath + '/' + seg;
          }
        }
        
        if (!routes.find(r => r.path === routePath)) {
          routes.push({ type: 'static', path: routePath });
        }
      }
    }
  }
  
  findAllPages(base, '');
  
  // Also add dynamic routes as patterns
  function findDynamicRoutes(dir, prefix) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory() && !EXCLUDE_DIRS.includes(e.name) && !e.name.startsWith('.')) {
        if (e.name.startsWith('[') && e.name.endsWith(']')) {
          const param = e.name.slice(1, -1);
          const patternPath = prefix === '' ? '/' : prefix;
          
          // Check for page.tsx directly in the dynamic folder
          if (fs.existsSync(path.join(full, 'page.tsx'))) {
            // The dynamic route is valid at patternPath
            const existing = routes.find(r => r.path === patternPath && r.type === 'static');
            if (existing && existing.type === 'dynamic') {
              // OK already
            }
          }
          
          findDynamicRoutes(full, prefix + '/' + e.name);
        } else {
          findDynamicRoutes(full, prefix + '/' + e.name);
        }
      }
    }
  }
  
  findDynamicRoutes(base, '');
  
  // Sort and deduplicate
  const unique = [];
  const seen = new Set();
  for (const r of routes) {
    const key = r.type + ':' + r.path;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(r);
    }
  }
  
  return unique.sort((a, b) => a.path.localeCompare(b.path));
}

// === EXTRACT ALL HREFS FROM FILES ===
function extractHrefs(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const hrefs = [];
  const linkLines = [];
  
  // Match href="..." patterns (including Next.js Link and <a> tags)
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
    
    // Skip dynamic path segments in data files (they're templates)
    if (href.includes('${') || href.includes('{slug') || href.includes('{param')) {
      continue;
    }
    
    hrefs.push({ href, line: lineNum });
  }
  
  return hrefs;
}

// === CHECK IF ROUTE EXISTS ===
function routeExists(href, routes) {
  // Normalize: remove trailing slash for comparison (except root)
  let normalized = href;
  // Remove query strings
  if (normalized.includes('?')) {
    normalized = normalized.split('?')[0];
  }
  
  // Check exact match first
  const exactMatch = routes.find(r => r.path === normalized);
  if (exactMatch) return { valid: true, resolved: normalized };
  
  // Try with trailing slash
  const withSlash = normalized.endsWith('/') ? normalized : normalized + '/';
  const slashMatch = routes.find(r => r.path === withSlash);
  if (slashMatch) return { valid: true, resolved: withSlash };
  
  // Try without trailing slash
  const withoutSlash = normalized.replace(/\/+$/, '') || '/';
  const noSlashMatch = routes.find(r => r.path === withoutSlash);
  if (noSlashMatch) return { valid: true, resolved: withoutSlash };
  
  // Check if it's a dynamic route pattern that could match
  const segments = normalized.split('/').filter(Boolean);
  const dynamicCandidates = routes.filter(r => r.path.includes('['));
  
  for (const candidate of dynamicCandidates) {
    const candSegments = candidate.path.split('/').filter(Boolean);
    if (segments.length !== candSegments.length) continue;
    
    let matches = true;
    for (let i = 0; i < segments.length; i++) {
      if (candSegments[i].startsWith('[') && candSegments[i].endsWith(']')) {
        continue; // dynamic segment matches anything
      }
      if (candSegments[i] !== segments[i]) {
        matches = false;
        break;
      }
    }
    if (matches) {
      return { valid: true, resolved: candidate.path, isDynamic: true };
    }
  }
  
  return { valid: false, resolved: null };
}

// === MAIN AUDIT FUNCTION ===
function runAudit() {
  console.log('Building route map...');
  const routes = buildRouteMap();
  fs.writeFileSync(ROUTE_MAP_FILE, JSON.stringify(routes, null, 2));
  console.log(`Route map built: ${routes.length} routes`);
  
  const allIssues = [];
  const processedFiles = [];
  
  // Scan all directories
  for (const scanDir of SCAN_DIRS) {
    if (!fs.existsSync(scanDir)) {
      console.log(`  SKIP: ${scanDir} does not exist`);
      continue;
    }
    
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
    console.log(`Scanning ${files.length} files in ${scanDir}...`);
    
    for (const file of files) {
      const relativePath = path.relative(process.cwd(), file);
      const hrefs = extractHrefs(file);
      
      if (hrefs.length === 0) continue;
      
      processedFiles.push(relativePath);
      
      for (const { href, line } of hrefs) {
        const result = routeExists(href, routes);
        
        if (!result.valid) {
          allIssues.push({
            oldUrl: href,
            newUrl: null,
            file: relativePath,
            line,
            type: 'broken',
            component: inferComponent(file)
          });
          console.log(`  BROKEN: ${href} in ${relativePath}:${line}`);
        } else {
          // Check for trailing slash issues
          const normalized = href.replace(/\/+$/, '') || '/';
          if ((href !== '/' && href.endsWith('/') && !result.resolved.endsWith('/')) ||
              (href !== '/' && !href.endsWith('/') && result.resolved.endsWith('/') && !result.isDynamic)) {
            allIssues.push({
              oldUrl: href,
              newUrl: normalized,
              file: relativePath,
              line,
              type: 'trailing-slash',
              component: inferComponent(file)
            });
          }
        }
      }
    }
  }
  
  // Check for broken links in data files too
  console.log('\n--- Checking data files for hardcoded hrefs ---');
  for (const scanDir of SCAN_DIRS.filter(d => d.startsWith('src/data') || d.startsWith('src/lib'))) {
    if (!fs.existsSync(scanDir)) continue;
    const files = [];
    function walkDir(dir) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const e of entries) {
        const full = path.join(dir, e.name);
        if (e.isDirectory() && !EXCLUDE_DIRS.includes(e.name) && !e.name.startsWith('.')) {
          walkDir(full);
        } else if (e.isFile() && (e.name.endsWith('.ts') || e.name.endsWith('.tsx'))) {
          files.push(full);
        }
      }
    }
    walkDir(scanDir);
    
    for (const file of files) {
      const relativePath = path.relative(process.cwd(), file);
      const content = fs.readFileSync(file, 'utf-8');
      const hrefRegex = /['"`](\/[a-zA-Z0-9_\-/]+(?:#[a-zA-Z0-9_\-]+)?)['"`]/g;
      let match;
      
      while ((match = hrefRegex.exec(content)) !== null) {
        const href = match[1];
        // Skip if it looks like it's part of a larger URL or is a dynamic template
        if (href.startsWith('//') || href.includes('${') || href.includes('{')) continue;
        
        const lineNum = content.substring(0, match.index).split('\n').length;
        const result = routeExists(href, routes);
        
        if (!result.valid && !href.startsWith('/') && !href.includes('.')) {
          allIssues.push({
            oldUrl: href,
            newUrl: null,
            file: relativePath,
            line: lineNum,
            type: 'broken',
            component: inferComponent(file)
          });
        }
      }
    }
  }
  
  return { routes, allIssues, processedFiles };
}

function inferComponent(filePath) {
  const parts = filePath.replace(/\\/g, '/').split('/');
  // Try to find the component name from the path
  for (let i = parts.length - 1; i >= 0; i--) {
    if (parts[i] === 'components' && i + 1 < parts.length) {
      return parts[i + 1].replace(/\.tsx$|\.ts$/, '');
    }
    if (parts[i] === 'app' && i + 2 < parts.length) {
      return parts.slice(i + 1, -1).join('/') || 'page';
    }
  }
  return parts[parts.length - 1].replace(/\.tsx$|\.ts$/, '');
}

// === GENERATE REPORT ===
function generateReport(routes, allIssues, processedFiles) {
  let report = `# Internal Links Audit Report\n\n`;
  report += `- **Date:** ${new Date().toISOString()}\n`;
  report += `- **Total Routes:** ${routes.length}\n`;
  report += `- **Files Scanned:** ${processedFiles.length}\n`;
  report += `- **Issues Found:** ${allIssues.length}\n\n`;
  
  const brokenLinks = allIssues.filter(i => i.type === 'broken');
  const slashIssues = allIssues.filter(i => i.type === 'trailing-slash');
  
  report += `## Summary\n\n`;
  report += `| Category | Count |\n`;
  report += `|----------|-------|\n`;
  report += `| Broken Links | ${brokenLinks.length} |\n`;
  report += `| Trailing Slash Issues | ${slashIssues.length} |\n`;
  report += `| **Total** | **${allIssues.length}** |\n\n`;
  
  if (brokenLinks.length > 0) {
    report += `## Broken Links\n\n`;
    report += `| OLD URL | FILE | LINE | COMPONENT |\n`;
    report += `|---------|------|------|-----------|\n`;
    for (const issue of brokenLinks) {
      report += `| \`${issue.oldUrl}\` | \`${issue.file}\` | ${issue.line} | ${issue.component} |\n`;
    }
    report += '\n';
  }
  
  if (slashIssues.length > 0) {
    report += `## Trailing Slash Issues\n\n`;
    report += `| OLD URL | NEW URL | FILE | LINE | COMPONENT |\n`;
    report += `|---------|---------|------|------|-----------|\n`;
    for (const issue of slashIssues) {
      report += `| \`${issue.oldUrl}\` | \`${issue.newUrl}\` | \`${issue.file}\` | ${issue.line} | ${issue.component} |\n`;
    }
    report += '\n';
  }
  
  report += `## All Routes\n\n`;
  report += `<details>\n<summary>Click to expand route map</summary>\n\n`;
  for (const route of routes) {
    report += `- \`${route.path}\`\n`;
  }
  report += `\n</details>\n`;
  
  report += `## Files Scanned\n\n`;
  report += `<details>\n<summary>Click to expand file list</summary>\n\n`;
  for (const file of processedFiles) {
    report += `- \`${file}\`\n`;
  }
  report += `\n</details>\n`;
  
  fs.writeFileSync(REPORT_FILE, report, 'utf-8');
  console.log(`\nReport saved to ${REPORT_FILE}`);
}

// === RUN ===
const { routes, allIssues, processedFiles } = runAudit();
generateReport(routes, allIssues, processedFiles);

console.log('\n=== RESULTS ===');
console.log('Total routes:', routes.length);
console.log('Files scanned:', processedFiles.length);
console.log('Issues found:', allIssues.length);
console.log('  Broken links:', allIssues.filter(i => i.type === 'broken').length);
console.log('  Trailing slash:', allIssues.filter(i => i.type === 'trailing-slash').length);

// Output for fixing script
fs.writeFileSync('audit-results.json', JSON.stringify({ routes, allIssues, processedFiles }, null, 2));
console.log('Audit results saved to audit-results.json');