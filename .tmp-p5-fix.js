// Truncate chunk-write residue after the real component ending.
const fs = require("fs");
const files = [
  "src/app/attachment-style/page.tsx",
  "src/app/attachment-style/secure/page.tsx",
  "src/app/attachment-style/anxious/page.tsx",
  "src/app/attachment-style/avoidant/page.tsx",
  "src/app/attachment-style/fearful-avoidant/page.tsx",
];
for (const f of files) {
  const s = fs.readFileSync(f, "utf8");
  const t = s.indexOf("<TestCta");
  if (t < 0) {
    console.log("SKIP (no TestCta):", f);
    continue;
  }
  const rest = s.slice(t);
  const m = rest.match(/\r?\n {2}\);\r?\n\}/);
  if (!m) {
    console.log("SKIP (no end marker):", f);
    continue;
  }
  let cut = t + m.index + m[0].length;
  const removed = s.length - cut;
  if (removed <= 0) {
    console.log("CLEAN already:", f);
    continue;
  }
  let out = s.slice(0, cut);
  if (!/\r?\n$/.test(out)) out += "\n";
  fs.writeFileSync(f, out);
  console.log("FIXED", f, "removed", removed, "chars");
}

