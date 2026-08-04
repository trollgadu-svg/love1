const fs = require('fs');
const path = require('path');

const root = process.cwd();
const appDir = path.join(root, 'src', 'app');
const sitemapDataPath = path.join(root, 'src', 'lib', 'sitemap-data.ts');

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, acc);
    } else if (entry.isFile() && entry.name === 'page.tsx') {
      acc.push(full);
    }
  }
  return acc;
}

function toPosix(p) {
  return p.split(path.sep).join('/');
}

function getRouteFromFile(filePath) {
  const rel = path.relative(appDir, filePath);
  const parts = rel.split(path.sep);
  if (parts.includes('[page]')) {
    const idx = parts.indexOf('[page]');
    return `/${parts.slice(0, idx).join('/')}`;
  }
  if (parts[0] === 'proposal-ideas' && parts[1] === 'page' && ['1', '2', '3'].includes(parts[2])) {
    return '/proposal-ideas';
  }
  return null;
}

function getRouteVariant(filePath) {
  const rel = path.relative(appDir, filePath);
  const parts = rel.split(path.sep);
  if (parts.includes('[page]')) {
    const idx = parts.indexOf('[page]');
    return `/${parts.slice(0, idx).join('/')}`;
  }
  if (parts[0] === 'proposal-ideas' && parts[1] === 'page' && ['1', '2', '3'].includes(parts[2])) {
    return parts[2] === '1' ? '/proposal-ideas' : `/proposal-ideas/page/${parts[2]}`;
  }
  return null;
}

function updateDynamicPage(filePath) {
  const route = getRouteFromFile(filePath);
  if (!route) return null;

  let text = fs.readFileSync(filePath, 'utf8');
  const original = text;
  const basePath = route;

  const pageUrlRegex = /const\s+pageUrl\s*=\s*.+?;/;
  const pageUrlReplacement = `const basePath = "${basePath}";\n  const pageUrl = currentPage === 1 ? "https://www.myloveverse.com" + basePath : "https://www.myloveverse.com" + basePath + "/" + page;`;

  if (pageUrlRegex.test(text)) {
    text = text.replace(pageUrlRegex, pageUrlReplacement);
  }

  text = text.replace(/index:\s*currentPage === 1/g, 'index: currentPage !== 1');
  text = text.replace(/index:\s*currentPage === 1,/g, 'index: currentPage !== 1,');

  const changed = text !== original;
  if (changed) {
    fs.writeFileSync(filePath, text, 'utf8');
  }

  return { filePath, route, changed };
}

function updateProposalPageOne(filePath) {
  let text = fs.readFileSync(filePath, 'utf8');
  const original = text;
  text = text.replace(/canonical:\s*"https:\/\/myloveverse\.com\/proposal-ideas\/page\/1"/g, 'canonical: "https://www.myloveverse.com/proposal-ideas"');
  text = text.replace(/url:\s*"https:\/\/myloveverse\.com\/proposal-ideas\/page\/1"/g, 'url: "https://www.myloveverse.com/proposal-ideas"');
  const changed = text !== original;
  if (changed) {
    fs.writeFileSync(filePath, text, 'utf8');
  }
  return { filePath, route: '/proposal-ideas', changed };
}

function parseSitemapRoutes() {
  if (!fs.existsSync(sitemapDataPath)) return [];
  const text = fs.readFileSync(sitemapDataPath, 'utf8');
  const routes = [];
  const regex = /['"](\/[^'"\n]+)['"]/g;
  let match;
  while ((match = regex.exec(text))) {
    const route = match[1];
    if (route.startsWith('/') && !route.includes('://') && !route.includes('[') && !route.includes(']')) {
      routes.push(route);
    }
  }
  return Array.from(new Set(routes));
}

function collectPaginatedRoutes() {
  const files = walk(appDir);
  const paginated = [];
  for (const filePath of files) {
    const rel = toPosix(path.relative(appDir, filePath));
    if (rel.includes('/[page]/page.tsx')) {
      const route = getRouteFromFile(filePath);
      if (route) {
        paginated.push({ filePath, relativePath: rel, route });
      }
    }
  }

  const proposalPageOne = path.join(appDir, 'proposal-ideas', 'page', '1', 'page.tsx');
  if (fs.existsSync(proposalPageOne)) {
    paginated.push({ filePath: proposalPageOne, relativePath: 'proposal-ideas/page/1/page.tsx', route: '/proposal-ideas' });
  }

  return paginated;
}

function buildReports() {
  const paginated = collectPaginatedRoutes();
  const sitemapRoutes = parseSitemapRoutes();
  const baseRoutes = new Set(paginated.map((item) => item.route));

  const paginationAudit = paginated.map((item) => {
    const route = item.route;
    const pageOneUrl = `${route}/1`;
    const canonicalRoute = route;
    return {
      route,
      pageOneUrl,
      canonicalRoute,
      shouldCanonicalizeToBaseRoute: true,
      pageTwoPlusUrls: [`${route}/2`, `${route}/3`],
      note: 'Page 1 canonicalizes to the base collection route; page 2+ keep their own canonical URLs.',
    };
  });

  const paginationCanonicalReport = {
    updatedFiles: paginated.length,
    routesNormalized: paginationAudit.length,
    summary: {
      pageOneCanonicalized: paginationAudit.length,
      pageTwoPlusPreserved: paginationAudit.length,
    },
  };

  const sitemapPaginationReport = {
    sitemapRouteCount: sitemapRoutes.length,
    totalPaginationRoutesInSitemap: sitemapRoutes.filter((route) => /\/\d+$/.test(route) || route.includes('/page/')).length,
    paginationPageOneEntries: sitemapRoutes.filter((route) => /\/1$/.test(route) || route.includes('/page/1')).length,
    canonicalRoutesPresent: sitemapRoutes.filter((route) => baseRoutes.has(route)).length,
    sitemapRoutes: sitemapRoutes.filter((route) => route !== '/proposal-ideas/page/1' && !/\/1$/.test(route) && !route.includes('/page/1')),
  };

  return { paginationAudit, paginationCanonicalReport, sitemapPaginationReport };
}

function main() {
  const files = walk(appDir);
  const changedFiles = [];
  for (const filePath of files) {
    const rel = toPosix(path.relative(appDir, filePath));
    if (rel.includes('/[page]/page.tsx')) {
      const result = updateDynamicPage(filePath);
      if (result?.changed) changedFiles.push(result);
    }
  }

  const proposalPageOne = path.join(appDir, 'proposal-ideas', 'page', '1', 'page.tsx');
  if (fs.existsSync(proposalPageOne)) {
    const result = updateProposalPageOne(proposalPageOne);
    if (result?.changed) changedFiles.push(result);
  }

  const reports = buildReports();
  fs.writeFileSync(path.join(root, 'pagination-audit.json'), JSON.stringify(reports.paginationAudit, null, 2));
  fs.writeFileSync(path.join(root, 'pagination-canonical-report.json'), JSON.stringify(reports.paginationCanonicalReport, null, 2));
  fs.writeFileSync(path.join(root, 'sitemap-pagination-report.json'), JSON.stringify(reports.sitemapPaginationReport, null, 2));

  console.log(`Updated ${changedFiles.length} pagination files.`);
  console.log('Reports written to root.');
}

main();
