// Phase 3 – content integrity sweep #3: replace unverifiable marketing metrics
// (play counts, reader counts, satisfaction %) with honest qualitative labels.
const fs = require("fs");
const path = require("path");

const replacements = [
  // Popularity play counts -> qualitative labels (love-games + loveTools)
  [/["']1M\+ plays["']/g, '"Trending"'],
  [/["']750K\+ plays["']/g, '"Trending"'],
  [/["']500K\+ plays["']/g, '"Popular"'],
  [/["']400K\+ plays["']/g, '"Popular"'],
  [/["']350K\+ plays["']/g, '"Popular"'],
  [/["']300K\+ plays["']/g, '"Popular"'],
  [/["']250K\+ plays["']/g, '"Popular"'],
  [/["']200K\+ plays["']/g, '"Popular"'],
  [/["']100K\+ plays["']/g, '"Popular"'],
  [/["']75K\+ plays["']/g, '"Popular"'],
  [/["']60K\+ plays["']/g, '"Popular"'],
  [/["']50K\+ plays["']/g, '"Popular"'],
  [/["']50k\+ plays["']/g, '"Popular"'],
  [/["']10K\+ plays["']/g, '"New"'],
  [/over 750,000 plays/g, "our most-used compatibility tool"],
  // Reader / user counts
  [/Trusted by thousands of couples/g, "Trusted by couples"],
  [/trusted by thousands of couples/g, "trusted by couples"],
  [/Trusted by Thousands/g, "Trusted by Couples"],
  [/Trusted by thousands/g, "Trusted by couples"],
  [/helped thousands of couples plan their proposals/g, "helped couples plan their proposals"],
  [/Millions of Readers Inspired/g, "Readers Inspired"],
  [/✓ 50k\+ Readers/g, "Editorially reviewed"],
  // Homepage tool stats -> verifiable content counts
  [/1M\+\s*Love Calculations/g, "Free to Use"],
  [/250K\+\s*Compatibility Reports/g, "No Signup Needed"],
  [/50K\+\s*Daily Users/g, "Works on Any Device"],
  [/98%\s*User Satisfaction/g, "Updated Regularly"],
];

const root = path.resolve(__dirname, "..", "src");
const exts = new Set([".ts", ".tsx"]);
let changedFiles = 0;
let totalReplacements = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (exts.has(path.extname(entry.name))) {
      const original = fs.readFileSync(full, "utf8");
      let text = original;
      let fileCount = 0;
      for (const [re, to] of replacements) {
        const matches = text.match(re);
        if (matches) {
          text = text.replace(re, to);
          fileCount += matches.length;
        }
      }
      if (text !== original) {
        fs.writeFileSync(full, text, "utf8");
        changedFiles++;
        totalReplacements += fileCount;
        console.log(`${fileCount}\t${full}`);
      }
    }
  }
}

walk(root);
console.log(`\nChanged ${changedFiles} files, ${totalReplacements} replacements.`);