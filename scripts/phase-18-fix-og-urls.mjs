#!/usr/bin/env node

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, "..");
const appDir = path.join(projectRoot, "src", "app");

// Track changes
let totalFiles = 0;
let filesNeedingFix = 0;
let filesFixed = 0;
const issues = [];

/**
 * Extract canonical URL from metadata object
 */
function extractCanonical(content) {
  // Look for alternates: { canonical: "..." }
  const alternatesMatch = content.match(
    /alternates:\s*\{\s*canonical:\s*["']([^"']+)["']/
  );
  if (alternatesMatch) {
    return alternatesMatch[1];
  }

  // Look for alternates: { canonical: pageUrl } or similar variable
  const alternatesVarMatch = content.match(
    /alternates:\s*\{\s*canonical:\s*(\w+)\s*[}]/
  );
  if (alternatesVarMatch) {
    const varName = alternatesVarMatch[1];
    // Try to find the variable definition
    const varDefMatch = content.match(
      new RegExp(`const\\s+${varName}\\s*=\\s*["']([^"']+)["']`)
    );
    if (varDefMatch) {
      return varDefMatch[1];
    }
    // Return placeholder for manual verification
    return `\${${varName}}`;
  }

  return null;
}

/**
 * Check if openGraph.url exists and matches canonical
 */
function hasOpenGraphUrl(content, canonicalUrl) {
  // Look for openGraph: { ... url: ...
  const ogMatch = content.match(/openGraph:\s*\{[\s\S]*?url:\s*["']([^"']+)["']/);
  if (ogMatch) {
    return ogMatch[1] === canonicalUrl;
  }

  // Look for url: variable in openGraph
  const ogVarMatch = content.match(
    /openGraph:\s*\{[\s\S]*?url:\s*(\w+)[\s,\}]/
  );
  if (ogVarMatch) {
    const varName = ogVarMatch[1];
    const varDefMatch = content.match(
      new RegExp(`const\\s+${varName}\\s*=\\s*["']([^"']+)["']`)
    );
    if (varDefMatch && varDefMatch[1] === canonicalUrl) {
      return true;
    }
  }

  return false;
}

/**
 * Check if page needs openGraph.url fix
 */
function needsFix(content) {
  // Check if file has alternates.canonical
  if (!content.includes("alternates:") || !content.includes("canonical:")) {
    return false;
  }

  // Check if openGraph block exists
  if (!content.includes("openGraph:")) {
    return true;
  }

  // Check if openGraph has url field
  const ogMatch = content.match(/openGraph:\s*\{[\s\S]*?\}/);
  if (!ogMatch) {
    return true;
  }

  const ogContent = ogMatch[0];
  if (!ogContent.includes("url:")) {
    return true;
  }

  return false;
}

/**
 * Extract canonical and check for mismatch
 */
function extractMetadataInfo(content) {
  const hasAlternates = content.includes("alternates:");
  const hasCanonical = content.includes("canonical:");
  const hasOpenGraph = content.includes("openGraph:");
  const hasOgUrl = content.match(/openGraph:\s*\{[\s\S]*?url:/);

  const canonical = extractCanonical(content);

  return {
    hasAlternates,
    hasCanonical,
    canonical,
    hasOpenGraph,
    hasOgUrl: !!hasOgUrl,
  };
}

/**
 * Get all page files
 */
function getAllPageFiles(dir) {
  const pages = [];

  function walk(currentPath) {
    const files = fs.readdirSync(currentPath);

    files.forEach((file) => {
      const fullPath = path.join(currentPath, file);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        walk(fullPath);
      } else if (file === "page.tsx" || file === "layout.tsx") {
        pages.push(fullPath);
      }
    });
  }

  walk(dir);
  return pages;
}

/**
 * Main function
 */
function main() {
  const pageFiles = getAllPageFiles(appDir);
  console.log(`Found ${pageFiles.length} page/layout files\n`);

  pageFiles.forEach((filePath) => {
    totalFiles++;
    const relativePath = path.relative(projectRoot, filePath);

    try {
      const content = fs.readFileSync(filePath, "utf-8");
      const info = extractMetadataInfo(content);

      if (!info.hasCanonical) {
        return; // Skip files without canonical
      }

      if (info.hasOgUrl) {
        // Already has openGraph.url, no action needed
        return;
      }

      // File needs investigation
      filesNeedingFix++;
      issues.push({
        file: relativePath,
        hasAlternates: info.hasAlternates,
        hasOpenGraph: info.hasOpenGraph,
        canonical: info.canonical,
        hasOgUrl: info.hasOgUrl,
      });
    } catch (error) {
      console.error(`Error processing ${relativePath}:`, error.message);
    }
  });

  // Report
  console.log(`\n${"=".repeat(80)}`);
  console.log(`PHASE 18 — OPEN GRAPH URL AUDIT`);
  console.log(`${"=".repeat(80)}\n`);

  console.log(`Total files scanned: ${totalFiles}`);
  console.log(`Files with canonical but missing openGraph.url: ${filesNeedingFix}\n`);

  if (filesNeedingFix > 0) {
    console.log(`Pages needing openGraph.url fix:\n`);
    issues.forEach((issue, idx) => {
      console.log(`${idx + 1}. ${issue.file}`);
      console.log(`   Canonical: ${issue.canonical}`);
      console.log(
        `   Has openGraph: ${issue.hasOpenGraph}, Has og:url: ${issue.hasOgUrl}`
      );
      console.log();
    });
  }

  // Write report
  const report = {
    timestamp: new Date().toISOString(),
    totalFilesScanned: totalFiles,
    filesNeedingFix: filesNeedingFix,
    issues: issues,
  };

  fs.writeFileSync(
    path.join(projectRoot, "open-graph-audit-phase18.json"),
    JSON.stringify(report, null, 2)
  );

  console.log(`\nAudit report saved to: open-graph-audit-phase18.json`);
}

main();
