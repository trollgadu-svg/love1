/** Phase 5 word count: extract visible prose from attachment cluster pages. */
const fs = require("fs");

const files = {
  HUB: "src/app/attachment-style/page.tsx",
  SECURE: "src/app/attachment-style/secure/page.tsx",
  ANXIOUS: "src/app/attachment-style/anxious/page.tsx",
  AVOIDANT: "src/app/attachment-style/avoidant/page.tsx",
  FEARFUL: "src/app/attachment-style/fearful-avoidant/page.tsx",
};

function visibleText(src) {
  // Drop imports, exports of metadata/const scaffolding headers, script JSON-LD usage.
  let s = src.replace(/^\s*import[\s\S]*?from\s+"[^"]+";\s*$/gm, "");
  // Remove JSX tags (including multi-line tags).
  s = s.replace(/<[^>]*>/gs, " ");
  // Remove remaining code lines (const declarations, function signatures, returns, braces).
  s = s
    .split("\n")
    .filter((line) => {
      const t = line.trim();
      if (!t) return false;
      if (/^(const|let|var|function|return|export|\/\*|\*|\/\/|\}|\)|\[)/.test(t))
        return false;
      if (/^[A-Za-z0-9_$]+\s*[:=]/.test(t) && !/[.!?]['"]?\s*$/.test(t))
        return false;
      return true;
    })
    .join("\n");
  // Strip JSX entities and punctuation-only tokens.
  s = s.replace(/&[a-z]+;/gi, " ").replace(/[{}()[\]`$]/g, " ");
  const words = s.match(/[A-Za-z0-9][A-Za-z0-9'’\-–—%\/.]*/g) || [];
  return words.length;
}

for (const [name, path] of Object.entries(files)) {
  const src = fs.readFileSync(path, "utf8");
  console.log(`${name}: ${visibleText(src)} words  (${path})`);
}
