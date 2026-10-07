const { execSync } = require("child_process");
const fs = require("fs");
const head = execSync("git show HEAD:src/data/proposalIdeas.ts", {
  encoding: "utf8",
  maxBuffer: 1e8,
});
const cur = fs.readFileSync("src/data/proposalIdeas.ts", "utf8");
const SL = [
  "beach-sunset-proposal",
  "luxury-hotel-room-proposal",
  "rooftop-candlelight-proposal",
  "proposal-during-vacation",
  "hot-air-balloon-proposal",
];
function block(src, slug) {
  const needle = `slug: "${slug}"`;
  const i = src.indexOf(needle);
  if (i < 0) return null;
  const s = src.lastIndexOf("{", i);
  let d = 0;
  for (let j = s; j < src.length; j++) {
    if (src[j] === "{") d++;
    else if (src[j] === "}") {
      d--;
      if (d === 0) return src.slice(s, j + 1);
    }
  }
  return null;
}
let ok = 0;
for (const sl of SL) {
  const a = block(head, sl);
  const b = block(cur, sl);
  const eq = a && b && a === b;
  console.log((eq ? "IDENTICAL  " : "DIFFERS!!  ") + sl);
  if (eq) ok++;
}
console.log(`${ok}/5 protected entries byte-identical to HEAD`);
process.exit(ok === 5 ? 0 : 1);
