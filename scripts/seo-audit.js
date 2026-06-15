/**
 * LoveVerse SEO Audit Script
 * Scans all pages and reports metadata status
 */

const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, '..', 'src', 'app');
const REPORT_PATH = path.join(__dirname, '..', 'SEO-AUDIT-REPORT.md');

// Track all findings
const findings = {
  pagesWithMetadata: [],
  pagesMissingMetadata: [],
  pagesMissingOG: [],
  pagesMissingCanonical: [],
  pagesMissingTwitter: [],
  totalPages: 0,
};

// Pages that should have full SEO but might be omitted (like admin, api routes, etc)
const EXCLUDED_PATTERNS = [
  /\\admin\//,
  /\\love-stories\\\[slug\]/,
  /\\p\\\[slug\]/,
  /\\date-ideas\\\[slug\]/,
  /\\travel\\romantic-destinations\\\[slug\]/,
  /\\travel\\honeymoon-destinations\\\[slug\]/,
  /\\travel\\proposal-destinations\\\[slug\]/,
  /\\proposal-ideas\\\[slug\]/,  // These may have generateMetadata
  /\\love-stories\\\[slug\]/,
  /\\quotes\\anniversary-quotes\\\[page\]/,
  /\\quotes\\cute-love-quotes\\\[page\]/,
  /\\quotes\\deep-love-quotes\\\[page\]/,
  /\\quotes\\friendship-love-quotes\\\[page\]/,
  /\\quotes\\funny-anniversary-quotes\\\[page\]/,
  /\\quotes\\good-morning-love-quotes\\\[page\]/,
  /\\quotes\\heart-touching-love-quotes\\\[page\]/,
  /\\quotes\\i-love-you-quotes\\\[page\]/,
  /\\quotes\\instagram-anniversary-captions\\\[page\]/,
  /\\quotes\\instagram-captions\\\[page\]/,
  /\\quotes\\long-distance-love-quotes\\\[page\]/,
  /\\quotes\\love-proposal-quotes\\\[page\]/,
  /\\quotes\\marriage-quotes\\\[page\]/,
  /\\quotes\\missing-you-quotes\\\[page\]/,
  /\\quotes\\quotes-for-husband\\\[page\]/,
  /\\quotes\\quotes-for-wife\\\[page\]/,
  /\\quotes\\relationship-quotes\\\[page\]/,
  /\\quotes\\romantic-love-quotes\\\[page\]/,
  /\\quotes\\sad-love-quotes\\\[page\]/,
  /\\quotes\\short-anniversary-captions\\\[page\]/,
  /\\quotes\\short-love-quotes\\\[page\]/,
  /\\quotes\\soulmate-quotes\\\[page\]/,
  /\\love-games\\love-challenge\\\[shareId\]/,
];

function shouldExclude(filePath) {
  return EXCLUDED_PATTERNS.some(pattern => pattern.test(filePath));
}

function scanDirectory(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    
    if (entry.isDirectory()) {
      scanDirectory(fullPath);
    } else if (entry.name === 'page.tsx') {
      if (shouldExclude(fullPath)) continue;
      analyzePage(fullPath);
    }
  }
}

function analyzePage(filePath) {
  findings.totalPages++;
  const content = fs.readFileSync(filePath, 'utf-8');
  const relativePath = path.relative(path.join(__dirname, '..'), filePath).replace(/\\/g, '/');
  
  const hasMetadata = content.includes('export const metadata') || content.includes('export async function generateMetadata') || content.includes('export function generateMetadata');
  const hasOG = content.includes('openGraph:') || content.includes('openGraphImages');
  const hasTwiter = content.includes('twitter:') || content.includes('images:') && content.includes('summary_large_image');
  const hasCanonical = content.includes('alternates:') && content.includes('canonical:');
  
  if (hasMetadata) {
    findings.pagesWithMetadata.push({ path: relativePath, hasOG, hasTwitter: hasTwiter, hasCanonical });
  } else {
    findings.pagesMissingMetadata.push(relativePath);
  }
  
  if (hasMetadata && !hasOG) {
    findings.pagesMissingOG.push(relativePath);
  }
  
  if (hasMetadata && !hasTwiter) {
    findings.pagesMissingTwitter.push(relativePath);
  }
  
  if (hasMetadata && !hasCanonical) {
    findings.pagesMissingCanonical.push(relativePath);
  }
}

function generateReport() {
  scanDirectory(APP_DIR);
  
  let report = `# LoveVerse SEO Audit Report\n\n`;
  report += `Generated: ${new Date().toISOString()}\n\n`;
  report += `## Summary\n\n`;
  report += `- **Total Pages Scanned**: ${findings.totalPages}\n`;
  report += `- **Pages With Metadata**: ${findings.pagesWithMetadata.length}\n`;
  report += `- **Pages Missing Metadata**: ${findings.pagesMissingMetadata.length}\n`;
  report += `- **Pages Missing OG Images**: ${findings.pagesMissingOG.length}\n`;
  report += `- **Pages Missing Twitter Cards**: ${findings.pagesMissingTwitter.length}\n`;
  report += `- **Pages Missing Canonical URLs**: ${findings.pagesMissingCanonical.length}\n\n`;
  
  if (findings.pagesWithMetadata.length > 0) {
    report += `## Pages With Metadata ✅\n\n`;
    report += `| Page | Has OG Image | Has Twitter | Has Canonical |\n`;
    report += `|------|:------------:|:-----------:|:-------------:|\n`;
    for (const p of findings.pagesWithMetadata) {
      report += `| \`${p.path}\` | ${p.hasOG ? '✅' : '❌'} | ${p.hasTwitter ? '✅' : '❌'} | ${p.hasCanonical ? '✅' : '❌'} |\n`;
    }
    report += `\n`;
  }
  
  if (findings.pagesMissingMetadata.length > 0) {
    report += `## Pages Missing Metadata Exports ❌\n\n`;
    for (const p of findings.pagesMissingMetadata) {
      report += `- \`${p}\`\n`;
    }
    report += `\n`;
  }
  
  if (findings.pagesMissingOG.length > 0) {
    report += `## Pages Missing OG Images ❌\n\n`;
    for (const p of findings.pagesMissingOG) {
      report += `- \`${p}\`\n`;
    }
    report += `\n`;
  }
  
  if (findings.pagesMissingTwitter.length > 0) {
    report += `## Pages Missing Twitter Cards ❌\n\n`;
    for (const p of findings.pagesMissingTwitter) {
      report += `- \`${p}\`\n`;
    }
    report += `\n`;
  }
  
  if (findings.pagesMissingCanonical.length > 0) {
    report += `## Pages Missing Canonical URLs ❌\n\n`;
    for (const p of findings.pagesMissingCanonical) {
      report += `- \`${p}\`\n`;
    }
    report += `\n`;
  }
  
  report += `---\n\n`;
  report += `_Report generated by LoveVerse SEO Audit Tool_\n`;
  
  fs.writeFileSync(REPORT_PATH, report, 'utf-8');
  console.log(`Report written to: ${REPORT_PATH}`);
  console.log(`\nSummary: ${findings.totalPages} pages scanned, ${findings.pagesWithMetadata.length} with metadata, ${findings.pagesMissingMetadata.length} missing metadata`);
}

generateReport();