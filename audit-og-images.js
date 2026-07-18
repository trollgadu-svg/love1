/**
 * PHASE 24 — Open Graph Image Validation Audit
 * 
 * Scans every page.tsx and layout.tsx for Open Graph completeness.
 * Reports missing/incomplete OG tags and image issues.
 */

const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, 'src/app');
const OG_DIR = path.join(__dirname, 'public/og');

// Helper to normalize file paths
function normalizePath(p) {
  return p.replace(/\\/g, '/');
}

// Get all page.tsx and layout.tsx files (excluding dynamic route segments)
function getAllRoutes(dir, baseRel = '') {
  const results = [];
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return results;
  }
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relPath = baseRel ? `${baseRel}/${entry.name}` : entry.name;
    
    if (entry.isDirectory()) {
      // Skip dynamic route segments entirely
      if (entry.name.startsWith('[') && entry.name.endsWith(']')) {
        continue;
      }
      // Skip special underscore directories
      if (entry.name.startsWith('_')) {
        continue;
      }
      results.push(...getAllRoutes(fullPath, relPath));
    } else if (entry.isFile() && (entry.name === 'page.tsx' || entry.name === 'layout.tsx')) {
      // Skip if there's a dynamic segment parent in the path
      const pathParts = relPath.split('/');
      const hasDynamicParent = pathParts.some(p => p.startsWith('[') && p.endsWith(']'));
      if (!hasDynamicParent) {
        results.push({
          relPath: normalizePath(relPath),
          fullPath: normalizePath(fullPath),
          type: entry.name
        });
      }
    }
  }
  
  return results;
}

// Analyze a single file for OG metadata
function analyzeFile(fileInfo) {
  const content = fs.readFileSync(fileInfo.fullPath, 'utf-8');
  const report = {
    file: fileInfo.relPath,
    type: fileInfo.type,
    issues: [],
    hasMetadataExport: false,
    hasOpenGraph: false,
    openGraph: {
      hasTitle: false,
      hasDescription: false,
      hasUrl: false,
      hasImages: false,
      hasType: false,
      hasSiteName: false,
      imageDetails: null
    },
    hasTwitter: false,
    twitter: {
      hasCard: false,
      hasTitle: false,
      hasDescription: false,
      hasImages: false,
      imageMatchWithOG: false
    },
    hasAlternates: false,
    hasCanonical: false,
    canonicalUrl: null
  };

  // Check for metadata export
  if (/export\s+(const\s+metadata|async\s+function\s+generateMetadata)/.test(content)) {
    report.hasMetadataExport = true;
  }

  // Check for openGraph block
  const ogBlockMatch = content.match(/openGraph\s*:\s*\{/);
  if (ogBlockMatch) {
    report.hasOpenGraph = true;
    
    // Extract the openGraph block
    const startIdx = ogBlockMatch.index;
    let braceCount = 1;
    let idx = ogBlockMatch.index + ogBlockMatch[0].length;
    while (braceCount > 0 && idx < content.length) {
      if (content[idx] === '{') braceCount++;
      if (content[idx] === '}') braceCount--;
      idx++;
    }
    const ogBlock = content.substring(startIdx, idx);
    
    report.openGraph.hasTitle = /title\s*:/.test(ogBlock);
    report.openGraph.hasDescription = /description\s*:/.test(ogBlock);
    report.openGraph.hasUrl = /url\s*:/.test(ogBlock);
    report.openGraph.hasType = /type\s*:/.test(ogBlock);
    report.openGraph.hasSiteName = /siteName\s*:/.test(ogBlock);
    report.openGraph.hasImages = /images\s*:/.test(ogBlock);
    
    // Extract image details if present
    if (report.openGraph.hasImages) {
      const imgMatch = ogBlock.match(/images\s*:\s*\[\s*\{/);
      if (imgMatch) {
        const imgStart = imgMatch.index + imgMatch[0].length - 1;
        let imgBraceCount = 1;
        let imgIdx = imgStart;
        while (imgBraceCount > 0 && imgIdx < ogBlock.length) {
          if (ogBlock[imgIdx] === '{') imgBraceCount++;
          if (ogBlock[imgIdx] === '}') imgBraceCount--;
          imgIdx++;
        }
        const imgBlock = ogBlock.substring(imgStart, imgIdx);
        
        const imgUrl = imgBlock.match(/url\s*:\s*["']([^"']+)["']/);
        const imgWidth = imgBlock.match(/width\s*:\s*(\d+)/);
        const imgHeight = imgBlock.match(/height\s*:\s*(\d+)/);
        const imgAlt = imgBlock.match(/alt\s*:\s*["']([^"']+)["']/);
        
        report.openGraph.imageDetails = {
          hasUrl: !!imgUrl,
          hasWidth: !!imgWidth,
          hasHeight: !!imgHeight,
          hasAlt: !!imgAlt,
          url: imgUrl ? imgUrl[1] : null,
          width: imgWidth ? parseInt(imgWidth[1]) : null,
          height: imgHeight ? parseInt(imgHeight[1]) : null,
          alt: imgAlt ? imgAlt[1] : null
        };
      } else {
        // Images property exists but not as array of objects
        const imgUrlMatch = ogBlock.match(/images\s*:\s*\[?\s*["']([^"']+)["']/);
        if (imgUrlMatch) {
          report.openGraph.imageDetails = {
            hasUrl: true,
            hasWidth: false,
            hasHeight: false,
            hasAlt: false,
            url: imgUrlMatch[1],
            width: null,
            height: null,
            alt: null,
            isStringOnly: true
          };
        }
      }
    }
  }

  // Check for twitter block
  const twitterBlockMatch = content.match(/twitter\s*:\s*\{/);
  if (twitterBlockMatch) {
    report.hasTwitter = true;
    
    const startIdx = twitterBlockMatch.index;
    let braceCount = 1;
    let idx = twitterBlockMatch.index + twitterBlockMatch[0].length;
    while (braceCount > 0 && idx < content.length) {
      if (content[idx] === '{') braceCount++;
      if (content[idx] === '}') braceCount--;
      idx++;
    }
    const twitterBlock = content.substring(startIdx, idx);
    
    report.twitter.hasCard = /card\s*:/.test(twitterBlock);
    report.twitter.hasTitle = /title\s*:/.test(twitterBlock);
    report.twitter.hasDescription = /description\s*:/.test(twitterBlock);
    report.twitter.hasImages = /images\s*:/.test(twitterBlock);
    
    // Check if twitter images matches OG images
    if (report.hasOpenGraph && report.openGraph.imageDetails && report.openGraph.imageDetails.url) {
      const twitterImgMatch = twitterBlock.match(/images\s*:\s*\[?\s*["']([^"']+)["']/);
      if (twitterImgMatch) {
        report.twitter.imageMatchWithOG = twitterImgMatch[1] === report.openGraph.imageDetails.url;
      }
    }
  }

  // Check for alternates/canonical
  const canonicalMatch = content.match(/canonical\s*:\s*["']([^"']+)["']/);
  if (canonicalMatch) {
    report.hasAlternates = true;
    report.hasCanonical = true;
    report.canonicalUrl = canonicalMatch[1];
  }

  // Build issues list
  if (!report.hasMetadataExport) {
    report.issues.push('NO_METADATA_EXPORT');
  }
  
  if (!report.hasOpenGraph) {
    report.issues.push('MISSING_OPENGRAPH');
  } else {
    if (!report.openGraph.hasTitle) report.issues.push('MISSING_OG_TITLE');
    if (!report.openGraph.hasDescription) report.issues.push('MISSING_OG_DESCRIPTION');
    if (!report.openGraph.hasUrl) report.issues.push('MISSING_OG_URL');
    if (!report.openGraph.hasImages) report.issues.push('MISSING_OG_IMAGES');
    if (!report.openGraph.hasType) report.issues.push('MISSING_OG_TYPE');
    if (!report.openGraph.hasSiteName) report.issues.push('MISSING_OG_SITENAME');
    
    if (report.openGraph.imageDetails) {
      if (!report.openGraph.imageDetails.hasUrl) report.issues.push('MISSING_OG_IMAGE_URL');
      if (!report.openGraph.imageDetails.hasWidth) report.issues.push('MISSING_OG_IMAGE_WIDTH');
      if (!report.openGraph.imageDetails.hasHeight) report.issues.push('MISSING_OG_IMAGE_HEIGHT');
      if (!report.openGraph.imageDetails.hasAlt) report.issues.push('MISSING_OG_IMAGE_ALT');
    }
  }
  
  if (!report.hasTwitter) {
    report.issues.push('MISSING_TWITTER');
  } else {
    if (!report.twitter.hasCard) report.issues.push('MISSING_TWITTER_CARD');
    if (!report.twitter.hasTitle) report.issues.push('MISSING_TWITTER_TITLE');
    if (!report.twitter.hasDescription) report.issues.push('MISSING_TWITTER_DESCRIPTION');
    if (!report.twitter.hasImages) report.issues.push('MISSING_TWITTER_IMAGES');
    if (!report.twitter.imageMatchWithOG) report.issues.push('TWITTER_IMAGES_MISMATCH_OG');
  }

  return report;
}

// Get the route from file path
function getRouteFromFile(relPath) {
  let route = relPath.replace(/\/page\.tsx$/, '').replace(/\/layout\.tsx$/, '');
  if (route === '') route = '/';
  else route = '/' + route;
  return route;
}

// Check if an image file exists
function imageExists(imgPath) {
  // Handle both absolute and relative paths
  const fullPath = imgPath.startsWith('/') 
    ? path.join(__dirname, 'public', normalizePath(imgPath).replace(/^\//, ''))
    : path.join(__dirname, 'public', normalizePath(imgPath));
  
  try {
    return fs.existsSync(fullPath);
  } catch {
    return false;
  }
}

// Main audit
function main() {
  console.log('=== Open Graph Image Audit ===\n');
  
  const routes = getAllRoutes(APP_DIR);
  console.log(`Found ${routes.length} page/layout files to audit\n`);
  
  const results = [];
  const missingOGImages = [];
  const brokenOGImages = [];
  
  for (const route of routes) {
    const report = analyzeFile(route);
    const pageRoute = getRouteFromFile(route.relPath);
    report.route = pageRoute;
    results.push(report);
    
    // Track broken/missing OG images
    if (report.hasOpenGraph && report.openGraph.imageDetails && report.openGraph.imageDetails.url) {
      const imgUrl = report.openGraph.imageDetails.url;
      const exists = imageExists(imgUrl);
      if (!exists) {
        brokenOGImages.push({
          file: route.relPath,
          route: pageRoute,
          imageUrl: imgUrl,
          reason: 'FILE_NOT_FOUND'
        });
      }
    }
    
    // Track pages missing OG tags entirely
    if (!report.hasOpenGraph) {
      missingOGImages.push({
        file: route.relPath,
        route: pageRoute,
        reason: 'MISSING_OPENGRAPH_BLOCK'
      });
    }
    
    if (report.issues.length > 0) {
      console.log(`[ISSUES] ${route.relPath} (${pageRoute}):`);
      report.issues.forEach(issue => console.log(`  - ${issue}`));
    }
  }
  
  // Generate summary
  const filesWithIssues = results.filter(r => r.issues.length > 0);
  
  console.log('\n=== Summary ===');
  console.log(`Total files audited: ${results.length}`);
  console.log(`Files with OG block: ${results.filter(r => r.hasOpenGraph).length}`);
  console.log(`Files missing OG block: ${results.filter(r => !r.hasOpenGraph).length}`);
  console.log(`Files with Twitter card: ${results.filter(r => r.hasTwitter).length}`);
  console.log(`Files with issues: ${filesWithIssues.length}`);
  console.log(`Total issues found: ${filesWithIssues.reduce((s, r) => s + r.issues.length, 0)}`);
  console.log(`Missing OG image files: ${brokenOGImages.length}`);
  
  // Save reports
  const reportsDir = __dirname;
  
  // Full report
  fs.writeFileSync(
    path.join(reportsDir, 'og-image-report.json'),
    JSON.stringify({
      timestamp: new Date().toISOString(),
      totalFilesAudited: results.length,
      filesWithIssues: filesWithIssues.length,
      totalIssues: filesWithIssues.reduce((s, r) => s + r.issues.length, 0),
      results: results.map(r => ({
        file: r.file,
        route: r.route,
        type: r.type,
        issues: r.issues,
        hasOpenGraph: r.hasOpenGraph,
        hasTwitter: r.hasTwitter,
        openGraphDetails: {
          hasTitle: r.openGraph.hasTitle,
          hasDescription: r.openGraph.hasDescription,
          hasUrl: r.openGraph.hasUrl,
          hasImages: r.openGraph.hasImages,
          hasType: r.openGraph.hasType,
          hasSiteName: r.openGraph.hasSiteName,
          image: r.openGraph.imageDetails ? {
            url: r.openGraph.imageDetails.url,
            hasWidth: r.openGraph.imageDetails.hasWidth,
            hasHeight: r.openGraph.imageDetails.hasHeight,
            hasAlt: r.openGraph.imageDetails.hasAlt,
            width: r.openGraph.imageDetails.width,
            height: r.openGraph.imageDetails.height,
            alt: r.openGraph.imageDetails.alt
          } : null
        },
        twitterDetails: {
          hasCard: r.twitter.hasCard,
          hasTitle: r.twitter.hasTitle,
          hasDescription: r.twitter.hasDescription,
          hasImages: r.twitter.hasImages,
          imageMatchWithOG: r.twitter.imageMatchWithOG
        },
        canonicalUrl: r.canonicalUrl
      }))
    }, null, 2)
  );
  console.log('\nSaved: og-image-report.json');
  
  // Missing OG images report
  const missingReport = results.filter(r => 
    !r.hasOpenGraph || 
    !r.openGraph.hasImages || 
    !r.openGraph.hasTitle || 
    !r.openGraph.hasDescription || 
    !r.openGraph.hasUrl
  );
  
  fs.writeFileSync(
    path.join(reportsDir, 'missing-og-images.json'),
    JSON.stringify({
      timestamp: new Date().toISOString(),
      totalMissing: missingReport.length,
      missingPages: missingReport.map(r => ({
        file: r.file,
        route: r.route,
        missingFields: r.issues.filter(i => i.startsWith('MISSING_') || i.startsWith('NO_'))
      }))
    }, null, 2)
  );
  console.log('Saved: missing-og-images.json');
  
  // Broken OG images report
  fs.writeFileSync(
    path.join(reportsDir, 'broken-og-images.json'),
    JSON.stringify({
      timestamp: new Date().toISOString(),
      totalBroken: brokenOGImages.length,
      brokenImages: brokenOGImages
    }, null, 2)
  );
  console.log('Saved: broken-og-images.json');
  
  console.log('\n=== Audit Complete ===');
}

main();