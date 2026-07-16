#!/usr/bin/env node

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, "..");

// Load audit report
const auditReport = JSON.parse(
  fs.readFileSync(path.join(projectRoot, "open-graph-audit-phase18.json"), "utf-8")
);

const issues = auditReport.issues;
let filesFixed = 0;
const fixedFiles = [];
const failedFiles = [];

/**
 * Fix a single file - handle multi-line alternates
 */
function fixFile(issue) {
  const fullPath = path.join(projectRoot, issue.file);

  if (!fs.existsSync(fullPath)) {
    failedFiles.push({ file: issue.file, reason: "File not found" });
    return false;
  }

  let content = fs.readFileSync(fullPath, "utf-8");
  const originalContent = content;
  const canonical = issue.canonical;

  if (!canonical || !canonical.startsWith("https://")) {
    failedFiles.push({ file: issue.file, reason: "Invalid canonical URL" });
    return false;
  }

  let fixed = false;

  // Case 1: Has openGraph but missing url field
  if (issue.hasOpenGraph && !issue.hasOgUrl) {
    // Match openGraph block more flexibly
    const ogRegex = /(\s*)openGraph:\s*\{([^}]*)\}/s;
    const match = content.match(ogRegex);

    if (match) {
      const indent = match[1];
      const ogContent = match[2];
      const fullOgBlock = match[0];

      // Only add if url doesn't already exist
      if (!ogContent.includes("url:")) {
        const newOgBlock = `${indent}openGraph: {${ogContent}\n${indent}  url: "${canonical}",`;
        const endBrace = ogContent.trim().endsWith("}") ? "" : "\n${indent}}";

        // Actually we need to find the closing brace separately
        const lines = ogContent.trim().split("\n");
        let newContent = `${indent}openGraph: {\n${indent}  url: "${canonical}",`;

        // Add remaining lines
        for (const line of lines) {
          if (line.trim()) {
            newContent += "\n" + line;
          }
        }
        newContent += "\n" + indent + "}";

        content = content.replace(fullOgBlock, newContent);
        fixed = true;
      }
    }
  }
  // Case 2: Has canonical but no openGraph - add it
  else if (!issue.hasOpenGraph && issue.hasCanonical) {
    // Look for the entire metadata export and add openGraph before closing }
    // Find alternates: { canonical: ... }
    const alternatesRegex =
      /(\s*)alternates:\s*\{\s*canonical:\s*["']([^"']+)["']\s*\}/s;
    const match = content.match(alternatesRegex);

    if (match) {
      const indent = match[1];
      const existingCanonical = match[2];
      const alternatesBlock = match[0];

      // Build new block with openGraph
      const newBlock = `${alternatesBlock},\n${indent}openGraph: {\n${indent}  url: "${canonical}",\n${indent}}`;

      content = content.replace(alternatesBlock, newBlock);
      fixed = true;
    }
  }

  if (fixed && content !== originalContent) {
    fs.writeFileSync(fullPath, content, "utf-8");
    filesFixed++;
    fixedFiles.push(issue.file);
    return true;
  }

  if (!fixed) {
    failedFiles.push({ file: issue.file, reason: "Could not match pattern" });
  }

  return fixed;
}

/**
 * Main
 */
function main() {
  console.log(`\nProcessing ${issues.length} files with improved regex...\n`);

  let processed = 0;
  issues.forEach((issue) => {
    fixFile(issue);
    processed++;

    if (processed % 25 === 0) {
      console.log(`  Processed ${processed}/${issues.length}...`);
    }
  });

  console.log(`\n${"=".repeat(80)}`);
  console.log(`PHASE 18 — IMPROVED FIX RESULTS`);
  console.log(`${"=".repeat(80)}\n`);

  console.log(`Total issues found: ${issues.length}`);
  console.log(`Files successfully fixed: ${filesFixed}`);
  console.log(`Files failed: ${failedFiles.length}`);
  console.log(`Success rate: ${((filesFixed / issues.length) * 100).toFixed(1)}%\n`);

  if (filesFixed > 0) {
    console.log(`✓ Sample fixed files:`);
    fixedFiles.slice(0, 10).forEach((file) => {
      console.log(`  ${file}`);
    });
    if (fixedFiles.length > 10) {
      console.log(`  ... and ${fixedFiles.length - 10} more`);
    }
  }

  // Write result report
  const result = {
    timestamp: new Date().toISOString(),
    totalIssues: issues.length,
    filesFixed: filesFixed,
    filesFailed: failedFiles.length,
    fixedFiles: fixedFiles,
    failedFiles: failedFiles.map((f) => f.file).slice(0, 10),
    successRate: ((filesFixed / issues.length) * 100).toFixed(1) + "%",
  };

  fs.writeFileSync(
    path.join(projectRoot, "open-graph-fix-result-v2.json"),
    JSON.stringify(result, null, 2)
  );

  console.log(`\nReport saved to: open-graph-fix-result-v2.json`);
}

main();
