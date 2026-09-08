// Phase 3 – content integrity: replace unsupported "expert/therapist-backed"
// claims with honest editorial phrasing, in line with the editorial policy.
const fs = require("fs");
const path = require("path");

const replacements = [
  ["therapist-backed", "research-informed"],
  ["therapist reviewed", "editorially reviewed"],
  ["therapist-reviewed", "editorially reviewed"],
  ["expert-backed", "editorially reviewed"],
  ["Expert-Backed", "Editorially Reviewed"],
  ["expert-reviewed", "editorially reviewed"],
  ["Expert-reviewed", "Editorially reviewed"],
  ["expert reviewed", "editorially reviewed"],
  ["reviewed by licensed therapists", "reviewed by the LoveVerse Editorial Team"],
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
      for (const [from, to] of replacements) {
        if (text.includes(from)) {
          const before = text;
          text = text.replace(from, to);
          fileCount += before.split(from).length - 1;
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