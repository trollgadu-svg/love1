// Phase 3 – content integrity sweep #2: case-insensitive regex replacements
// for unsupported "expert/therapist reviewed/backed" claims.
const fs = require("fs");
const path = require("path");

const replacements = [
  // Specific compound phrases first (keep intended casing)
  [/100%\s*expert[- ]reviewed/gi, "100% Editorially Reviewed"],
  [/Expert-Reviewed Honeymoon Research/g, "Editorially Reviewed Honeymoon Research"],
  [/Expert-Reviewed Proposal Research/g, "Editorially Reviewed Proposal Research"],
  [/Expert-Reviewed Romantic Travel Research/g, "Editorially Reviewed Romantic Travel Research"],
  [/[""]fact[- ]?checked\s*[&•]+\s*expert[- ]reviewed/gi, "Fact-checked & editorially reviewed"],
  [/[""]fact[- ]?checked\s*&\s*expert[- ]reviewed/gi, "Fact-checked & editorially reviewed"],
  [/relationship expert[- ]reviewed/gi, "editorially reviewed"],
  [/reviewed by licensed (therapists|relationship professionals)/gi, "reviewed by the LoveVerse Editorial Team"],
  [/written or reviewed by licensed relationship professionals/gi, "written and reviewed by the LoveVerse Editorial Team"],
  [/licensed relationship professionals/gi, "qualified professionals"],
  // General phrases last (case-insensitive, optional space or hyphen)
  [/expert[- ]backed/gi, "editorially reviewed"],
  [/expert[- ]reviewed/gi, "editorially reviewed"],
  [/therapist[- ]backed/gi, "research-informed"],
  [/therapist[- ]reviewed/gi, "editorially reviewed"],
  [/\bExpert Guides\b/gi, "Editorial Guides"],
  [/\bExpert Authors\b/gi, "Editorial Team"],
  [/\bExpert advice\b/gi, "Practical advice"],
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