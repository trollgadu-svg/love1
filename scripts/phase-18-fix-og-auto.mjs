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
let fixedFiles = [];

/**
 * Extract canonical URL string
 */
function extractCanonicalString(content) {
  // Try direct string match: canonical: "url"
  const match1 = content.match(/canonical:\s*["']([^"']+)["']/);
  if (match1) {
    return {
      type: "literal",
      value: match1[1],
      fullMatch: match1[0],
    };
  }

  // Try variable match: canonical: varName
  const match2 = content.match(/canonical:\s*(\w+)/);
  if (match2) {
    const varName = match2[1];
    // Find the variable definition
    const varDef = content.match(
      new RegExp(`const\\s+${varName}\\s*=\\s*["']([^"']+)["'];?`)
    );
    if (varDef) {
      return {
        type: "variable",
        value: varDef[1],
        varName: varName,
        fullMatch: match2[0],
      };
    }
  }

  return null;
}

/**
 * Add url to existing openGraph block
 */
function addUrlToOpenGraph(content, canonicalUrl) {
  // Find openGraph block
  const ogRegex = /openGraph:\s*\{/;
  const ogIndex = content.search(ogRegex);

  if (ogIndex === -1) {
    return null; // No openGraph found
  }

  // Find the opening brace
  const braceIndex = content.indexOf("{", ogIndex);
  let braceCount = 1;
  let endIndex = braceIndex + 1;

  // Find matching closing brace
  while (braceCount > 0 && endIndex < content.length) {
    if (content[endIndex] === "{") braceCount++;
    if (content[endIndex] === "}") braceCount--;
    endIndex++;
  }

  const ogBlock = content.substring(braceIndex, endIndex);

  // Check if url already exists in openGraph
  if (/url:\s*["'\w${}]+/.test(ogBlock)) {
    return null; // Already has url
  }

  // Insert url after the opening brace
  const insertPos = braceIndex + 1;
  let newContent = content.substring(0, insertPos);

  // Find first property to determine indentation
  const firstPropMatch = content
    .substring(insertPos, endIndex)
    .match(/\n\s+\w+:/);
  let indent = "    ";
  if (firstPropMatch) {
    const leadingSpace = firstPropMatch[0].match(/\n(\s*)/)[1];
    indent = leadingSpace;
  }

  newContent += `\n${indent}url: "${canonicalUrl}",`;
  newContent += content.substring(insertPos);

  return newContent;
}

/**
 * Create openGraph block for pages that don't have it
 */
function createOpenGraphBlock(content, canonicalUrl) {
  // Find where to insert - after alternates block
  const alternatesMatch = content.match(/alternates:\s*\{[^}]*\}/);
  if (!alternatesMatch) {
    return null;
  }

  const insertPos = content.indexOf(alternatesMatch[0]) + alternatesMatch[0].length;

  // Get indentation
  const lineStart = content.lastIndexOf("\n", insertPos) + 1;
  const indent = content.substring(lineStart, insertPos - content.substring(lineStart).length);

  const newContent =
    content.substring(0, insertPos) +
    `,\n${indent}openGraph: {\n${indent}  url: "${canonicalUrl}",\n${indent}}` +
    content.substring(insertPos);

  return newContent;
}

/**
 * Fix a single file
 */
function fixFile(filePath, issue) {
  try {
    const fullPath = path.join(projectRoot, issue.file);

    if (!fs.existsSync(fullPath)) {
      console.error(`File not found: ${issue.file}`);
      return false;
    }

    let content = fs.readFileSync(fullPath, "utf-8");
    const originalContent = content;

    // Extract canonical
    const canonical = extractCanonicalString(content);
    if (!canonical) {
      console.error(`Could not extract canonical from: ${issue.file}`);
      return false;
    }

    const canonicalUrl = canonical.value;

    // Check if it's a literal URL
    if (!canonicalUrl.startsWith("https://")) {
      console.warn(
        `Skipping ${issue.file} - canonical is not a full URL: ${canonicalUrl}`
      );
      return false;
    }

    // Try to add url to existing openGraph
    if (issue.hasOpenGraph && !issue.hasOgUrl) {
      const fixed = addUrlToOpenGraph(content, canonicalUrl);
      if (fixed) {
        content = fixed;
      } else {
        console.warn(`Could not add url to openGraph in: ${issue.file}`);
        return false;
      }
    }
    // Create new openGraph block if needed
    else if (!issue.hasOpenGraph && !issue.hasOgUrl) {
      const fixed = createOpenGraphBlock(content, canonicalUrl);
      if (fixed) {
        content = fixed;
      } else {
        console.warn(`Could not create openGraph block in: ${issue.file}`);
        return false;
      }
    }

    // Only write if content changed
    if (content !== originalContent) {
      fs.writeFileSync(fullPath, content, "utf-8");
      return true;
    }

    return false;
  } catch (error) {
    console.error(`Error fixing ${issue.file}:`, error.message);
    return false;
  }
}

/**
 * Main function
 */
function main() {
  console.log(`Processing ${issues.length} files...\n`);

  issues.forEach((issue, idx) => {
    if (fixFile(null, issue)) {
      filesFixed++;
      fixedFiles.push(issue.file);
      if ((idx + 1) % 10 === 0) {
        console.log(`Processed ${idx + 1}/${issues.length}...`);
      }
    }
  });

  console.log(`\n${"=".repeat(80)}`);
  console.log(`PHASE 18 — FIX RESULTS`);
  console.log(`${"=".repeat(80)}\n`);

  console.log(`Total issues: ${issues.length}`);
  console.log(`Files successfully fixed: ${filesFixed}\n`);

  if (filesFixed > 0) {
    console.log("Fixed files:");
    fixedFiles.slice(0, 20).forEach((file) => {
      console.log(`  ✓ ${file}`);
    });
    if (fixedFiles.length > 20) {
      console.log(`  ... and ${fixedFiles.length - 20} more`);
    }
  }

  // Write result report
  const result = {
    timestamp: new Date().toISOString(),
    totalIssues: issues.length,
    filesFixed: filesFixed,
    fixedFiles: fixedFiles,
    successRate: ((filesFixed / issues.length) * 100).toFixed(2) + "%",
  };

  fs.writeFileSync(
    path.join(projectRoot, "open-graph-fix-result.json"),
    JSON.stringify(result, null, 2)
  );

  console.log(`\nResults saved to: open-graph-fix-result.json`);
}

main();
