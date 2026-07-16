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
 * Fix a single file by adding openGraph.url
 */
function fixFile(issue) {
  const fullPath = path.join(projectRoot, issue.file);

  if (!fs.existsSync(fullPath)) {
    failedFiles.push({ file: issue.file, reason: "File not found" });
    return false;
  }

  let content = fs.readFileSync(fullPath, "utf-8");
  const originalContent = content;

  // Extract the canonical URL
  const canonical = issue.canonical;
  if (!canonical || !canonical.startsWith("https://")) {
    failedFiles.push({ file: issue.file, reason: "Invalid canonical URL" });
    return false;
  }

  let fixed = false;

  // Case 1: Has openGraph but no url field
  if (issue.hasOpenGraph && !issue.hasOgUrl) {
    // Find the openGraph block and add url field
    const ogRegex = /openGraph:\s*\{([^}]+)\}/s;
    const match = content.match(ogRegex);

    if (match) {
      const ogBlock = match[0];
      const ogContent = match[1];

      // Find the position to insert url (after first line break for indentation)
      const lines = ogContent.split("\n");
      let insertLine = 1; // After the opening {

      // Create the replacement with url field added
      let newOgBlock =
        "openGraph: {" + "\n" + "    url: \"" + canonical + "\",";
      for (let i = 1; i < lines.length; i++) {
        newOgBlock += "\n" + lines[i];
      }

      if (newOgBlock !== ogBlock) {
        content = content.replace(ogBlock, newOgBlock);
        fixed = true;
      }
    }
  }
  // Case 2: Has canonical but no openGraph block at all
  else if (!issue.hasOpenGraph && !issue.hasOgUrl) {
    // Find alternates block and add openGraph after it
    const alternatesRegex = /alternates:\s*\{\s*canonical:\s*"([^"]+)"\s*\}/;
    const match = content.match(alternatesRegex);

    if (match) {
      const alternatesBlock = match[0];
      const newMetadata =
        alternatesBlock +
        ",\n  openGraph: {\n    url: \"" +
        canonical +
        "\",\n  }";

      content = content.replace(alternatesBlock, newMetadata);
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
    failedFiles.push({ file: issue.file, reason: "Could not apply fix" });
  }

  return fixed;
}

/**
 * Main function
 */
function main() {
  console.log(`\nProcessing ${issues.length} files...\n`);

  let processed = 0;
  issues.forEach((issue) => {
    fixFile(issue);
    processed++;

    if (processed % 20 === 0) {
      console.log(`  Processed ${processed}/${issues.length}...`);
    }
  });

  console.log(`\n${"=".repeat(80)}`);
  console.log(`PHASE 18 — FIX RESULTS`);
  console.log(`${"=".repeat(80)}\n`);

  console.log(`Total issues found: ${issues.length}`);
  console.log(`Files successfully fixed: ${filesFixed}`);
  console.log(`Files failed: ${failedFiles.length}\n`);

  if (filesFixed > 0) {
    console.log(`✓ First 20 fixed files:`);
    fixedFiles.slice(0, 20).forEach((file) => {
      console.log(`  ${file}`);
    });
    if (fixedFiles.length > 20) {
      console.log(`  ... and ${fixedFiles.length - 20} more\n`);
    }
  }

  if (failedFiles.length > 0 && failedFiles.length < 20) {
    console.log(`✗ Failed files:`);
    failedFiles.forEach((item) => {
      console.log(`  ${item.file} (${item.reason})`);
    });
  }

  // Write result report
  const result = {
    timestamp: new Date().toISOString(),
    totalIssues: issues.length,
    filesFixed: filesFixed,
    filesFailed: failedFiles.length,
    fixedFiles: fixedFiles,
    failedFiles: failedFiles.slice(0, 10), // First 10
    successRate: ((filesFixed / issues.length) * 100).toFixed(2) + "%",
  };

  fs.writeFileSync(
    path.join(projectRoot, "open-graph-fix-result.json"),
    JSON.stringify(result, null, 2)
  );

  console.log(`\nResults saved to: open-graph-fix-result.json`);
}

main();
