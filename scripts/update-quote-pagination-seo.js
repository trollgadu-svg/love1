const fs = require("fs");
const path = require("path");

const quotesDir = "src/app/quotes";
const paginationFiles = [];
const walkDir = (dir) => {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(fullPath);
    } else if (entry.name === "page.tsx" && dir.endsWith("[page]")) {
      paginationFiles.push(fullPath);
    }
  }
};
walkDir(quotesDir);

console.log(`Found ${paginationFiles.length} pagination files`);

for (const filePath of paginationFiles) {
  let content = fs.readFileSync(filePath, "utf-8");
  
  // Replace robots config where it's hardcoded to index: true, follow: true
  // We need to set index: false for pages > 1 (i.e., noindex but follow links)
  const oldRobots = `    robots: { index: true, follow: true },`;
  const newRobots = `    robots: { index: currentPage === 1, follow: true },`;
  
  if (content.includes(oldRobots)) {
    content = content.replace(oldRobots, newRobots);
    fs.writeFileSync(filePath, content, "utf-8");
    console.log(`✅ Updated: ${filePath}`);
  } else {
    console.log(`⚠️  Pattern not found in: ${filePath}`);
  }
}

console.log("\nDone! All pagination files updated.");