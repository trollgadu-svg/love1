const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const BASE = 'http://localhost:3000';
const MAX_CONCURRENT = 10;

// ---------- parse sitemap routes ----------
function parseSitemapRoutes() {
  const SITEMAP = path.join(ROOT, 'src', 'lib', 'sitemap-data.ts');
  if (!fs.existsSync(SITEMAP)) throw new Error('sitemap-data.ts not found');
  const text = fs.readFileSync(SITEMAP, 'utf8');
  const routeRegex = /"(\/[^\"]*)"/g;
  const routes = [];
  let m;
  while ((m = routeRegex.exec(text)) !== null) { routes.push(m[1]); }
  return Array.from(new Set(routes)).sort();
}

// ---------- extract H1s from HTML ----------
function extractH1s(html) {
  const regex = /<h1(\s[^>]*)?>([\s\S]*?)<\/h1>/gi;
  const res = [];
  let m;
  while ((m = regex.exec(html))) {
    const inner = m[2].replace(/<[^>]+>/g, '').trim();
    res.push({ raw: m[0], attrs: m[1] || '', text: inner });
  }
  return res;
}

// ---------- fetch single page ----------
async function fetchPage(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'x-runtime-h1-validator': '1' }
    });
    const html = await res.text();
    return { status: res.status, html };
  } catch (err) {
    return { status: 0, html: '', error: err.message };
  } finally {
    clearTimeout(timeout);
  }
}

// ---------- identify component responsible ----------
// Heuristic: tries to find which component/layout likely contributes each H1
// by checking src/app and src/components for matching h1 text patterns
function findH1Source(h1Text, html) {
  // Search source files for the H1 text pattern
  const searchDirs = [
    path.join(ROOT, 'src', 'app'),
    path.join(ROOT, 'src', 'components'),
    path.join(ROOT, 'src', 'modules')
  ];
  const sources = [];
  const escaped = h1Text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  
  for (const dir of searchDirs) {
    if (!fs.existsSync(dir)) continue;
    const files = walkFiles(dir, ['.tsx', '.ts', '.jsx', '.js']);
    for (const file of files) {
      try {
        const content = fs.readFileSync(file, 'utf8');
        if (content.includes(h1Text) || new RegExp(escaped, 'i').test(content)) {
          sources.push(path.relative(ROOT, file));
        }
      } catch { /* skip */ }
    }
  }
  return sources.length ? sources : ['unknown'];
}

function walkFiles(dir, exts) {
  const out = [];
  function walk(d) {
    const entries = fs.readdirSync(d, { withFileTypes: true });
    for (const e of entries) {
      if (e.isDirectory()) {
        if (e.name.startsWith('.') || e.name === 'node_modules') continue;
        walk(path.join(d, e.name));
      } else {
        const p = path.join(d, e.name);
        for (const ext of exts) if (p.endsWith(ext)) out.push(p);
      }
    }
  }
  walk(dir);
  return out;
}

// ---------- find nearest layout for a route ----------
function findRouteLayout(route) {
  // Convert route to directory path within src/app
  const segments = route.split('/').filter(Boolean);
  let dir = path.join(ROOT, 'src', 'app');
  for (const seg of segments) {
    // If segment contains hyphens it might be a slug param
    dir = path.join(dir, seg);
  }
  
  // Search up from the directory for layout files
  let current = dir;
  const appRoot = path.join(ROOT, 'src', 'app');
  while (current.startsWith(appRoot)) {
    const layoutTsx = path.join(current, 'layout.tsx');
    const layoutTs = path.join(current, 'layout.ts');
    if (fs.existsSync(layoutTsx)) return path.relative(ROOT, layoutTsx);
    if (fs.existsSync(layoutTs)) return path.relative(ROOT, layoutTs);
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return 'src/app/layout.tsx'; // root layout fallback
}

// ---------- main ----------
async function main() {
  console.log('=== RUNTIME H1 VALIDATOR ===');
  console.log(`Base URL: ${BASE}`);
  console.log('');

  const routes = parseSitemapRoutes();
  console.log(`Found ${routes.length} routes in sitemap-data.ts\n`);

  // Build list of routes to check (sample if too many, but do all)
  const results = [];

  // Process in batches
  for (let i = 0; i < routes.length; i += MAX_CONCURRENT) {
    const batch = routes.slice(i, i + MAX_CONCURRENT);
    const promises = batch.map(async (route) => {
      const url = BASE + (route === '' ? '/' : route);
      const { status, html, error } = await fetchPage(url);
      const h1s = html ? extractH1s(html) : [];
      return { route: route || '/', url, status, h1Count: h1s.length, h1s, error };
    });
    const batchResults = await Promise.all(promises);
    results.push(...batchResults);
    
    // Progress
    const done = Math.min(i + MAX_CONCURRENT, routes.length);
    process.stdout.write(`\rProgress: ${done}/${routes.length} pages scanned`);
  }
  console.log('\n');

  // Analyze results
  const issues = [];
  for (const r of results) {
    if (r.status === 0) {
      issues.push({
        url: r.url,
        h1Count: 0,
        h1Texts: [],
        issue: 'FETCH_ERROR',
        detail: r.error || 'Connection failed'
      });
      continue;
    }
    
    if (r.status >= 400) {
      issues.push({
        url: r.url,
        status: r.status,
        h1Count: r.h1Count,
        h1Texts: r.h1s.map(h => h.text),
        issue: 'HTTP_ERROR',
        detail: `HTTP ${r.status}`
      });
      continue;
    }
    
    if (r.h1Count === 0) {
      issues.push({
        url: r.url,
        status: r.status,
        h1Count: 0,
        h1Texts: [],
        issue: 'MISSING_H1',
        detail: 'Page has no H1 tag',
        layoutResponsible: findRouteLayout(r.route)
      });
      continue;
    }
    
    if (r.h1Count > 1) {
      issues.push({
        url: r.url,
        status: r.status,
        h1Count: r.h1Count,
        h1Texts: r.h1s.map(h => h.text),
        issue: 'MULTIPLE_H1S',
        detail: `Found ${r.h1Count} H1 tags`,
        layoutResponsible: findRouteLayout(r.route),
        componentCandidates: r.h1s.map(h => ({
          text: h.text,
          attrs: h.attrs,
          sources: findH1Source(h.text, h.raw)
        }))
      });
      continue;
    }
    
    // Exactly 1 H1 - good
  }

  // Generate report
  const report = {
    scannedAt: new Date().toISOString(),
    totalRoutesScanned: results.length,
    routesWithIssues: issues.length,
    summary: {
      missingH1: issues.filter(i => i.issue === 'MISSING_H1').length,
      multipleH1s: issues.filter(i => i.issue === 'MULTIPLE_H1S').length,
      httpErrors: issues.filter(i => i.issue === 'HTTP_ERROR').length,
      fetchErrors: issues.filter(i => i.issue === 'FETCH_ERROR').length,
    },
    issues: issues
  };

  // Write raw + report
  fs.writeFileSync('runtime-h1-raw.json', JSON.stringify(results, null, 2));
  fs.writeFileSync('runtime-h1-report.json', JSON.stringify(report, null, 2));

  // Print table
  console.log('===== RUNTIME H1 REPORT =====\n');
  console.log(`Total routes scanned: ${report.totalRoutesScanned}`);
  console.log(`Routes with issues:   ${report.routesWithIssues}`);
  console.log(`  Missing H1:    ${report.summary.missingH1}`);
  console.log(`  Multiple H1s:  ${report.summary.multipleH1s}`);
  console.log(`  HTTP errors:   ${report.summary.httpErrors}`);
  console.log(`  Fetch errors:  ${report.summary.fetchErrors}`);
  console.log('');

  if (issues.length > 0) {
    console.log('ISSUES:\n');
    for (const issue of issues) {
      console.log(`--- ${issue.issue} ---`);
      console.log(`  URL:        ${issue.url}`);
      console.log(`  H1 count:   ${issue.h1Count}`);
      console.log(`  H1 texts:   ${issue.h1Texts.join(' | ')}`);
      if (issue.layoutResponsible) console.log(`  Layout:     ${issue.layoutResponsible}`);
      if (issue.detail) console.log(`  Detail:     ${issue.detail}`);
      if (issue.componentCandidates) {
        console.log('  Component candidates:');
        for (const c of issue.componentCandidates) {
          console.log(`    - "${c.text}" => ${c.sources.join(', ')}`);
        }
      }
      console.log('');
    }
    
    // Fix recommendations
    console.log('===== FIX RECOMMENDATIONS =====\n');
    for (const issue of issues) {
      console.log(`URL: ${issue.url}`);
      if (issue.issue === 'MISSING_H1') {
        console.log(`  Rendered H1 count: ${issue.h1Count}`);
        console.log(`  Rendered H1 text: (none)`);
        console.log(`  Component responsible: Unknown (no H1 found)`);
        console.log(`  Layout responsible: ${issue.layoutResponsible || 'N/A'}`);
        console.log(`  Fix recommendation: Add an <h1> tag to this page`);
      } else if (issue.issue === 'MULTIPLE_H1S') {
        console.log(`  Rendered H1 count: ${issue.h1Count}`);
        console.log(`  Rendered H1 text: ${issue.h1Texts.join(' | ')}`);
        if (issue.componentCandidates) {
          for (const c of issue.componentCandidates) {
            console.log(`  Component responsible: ${c.sources.join(', ')} (renders "${c.text}")`);
          }
        }
        console.log(`  Layout responsible: ${issue.layoutResponsible || 'N/A'}`);
        console.log(`  Fix recommendation: Convert extra H1s to <h2> or remove duplicate H1`);
      } else if (issue.issue === 'HTTP_ERROR') {
        console.log(`  Fix recommendation: Fix route or add redirect for ${issue.url}`);
      } else if (issue.issue === 'FETCH_ERROR') {
        console.log(`  Fix recommendation: Check server connectivity for ${issue.url}`);
      }
      console.log('');
    }
  } else {
    console.log('No H1 issues found!');
  }

  console.log('Raw data: runtime-h1-raw.json');
  console.log('Report:   runtime-h1-report.json');
}

main().catch(e => { console.error(e); process.exit(1); });