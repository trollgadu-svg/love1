const { execSync } = require("child_process");
const fs = require("fs");
const head = execSync("git show HEAD:src/data/proposalIdeas.ts", {
  encoding: "utf8",
  maxBuffer: 1e8,
});
const cur = fs.readFileSync("src/data/proposalIdeas.ts", "utf8");
function block(src, slug) {
  const i = src.indexOf('slug: "' + slug + '"');
  const s = src.lastIndexOf("{", i);
  let d = 0;
  for (let j = s; j < src.length; j++) {
    if (src[j] === "{") d++;
    else if (src[j] === "}") {
      d--;
      if (d === 0) return src.slice(s, j + 1);
    }
  }
}
const slug = "beach-sunset-proposal";
const a = block(head, slug).split(/\r?\n/);
const b = block(cur, slug).split(/\r?\n/);
console.log("lines head/cur:", a.length, b.length);
let shown = 0;
const max = Math.max(a.length, b.length);
for (let i = 0; i < max && shown < 10; i++) {
  if (a[i] !== b[i]) {
    console.log("L" + i + " H:", JSON.stringify((a[i] || "").slice(0, 160)));
    console.log("L" + i + " C:", JSON.stringify((b[i] || "").slice(0, 160)));
    shown++;
  }
}
