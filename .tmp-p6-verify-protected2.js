const { execSync } = require("child_process");
const fs = require("fs");
const head = execSync("git show HEAD:src/data/proposalIdeas.ts", {
  encoding: "utf8",
  maxBuffer: 1e8,
});
const cur = fs.readFileSync("src/data/proposalIdeas.ts", "utf8");
const norm = (s) => s.replace(/\r\n/g, "\n");
const SL = [
  "beach-sunset-proposal",
  "luxury-hotel-room-proposal",
  "rooftop-candlelight-proposal",
  "proposal-during-vacation",
  "hot-air-balloon-proposal",
];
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
let ok = 0;
for (const sl of SL) {
  const a = block(head, sl);
  const b = block(cur, sl);
  const eq = a && b && norm(a) === norm(b);
  console.log((eq ? "IDENTICAL  " : "DIFFERS!!  ") + sl);
  if (eq) ok++;
}
console.log(`${ok}/5 protected entries content-identical to HEAD (EOL-normalized)`);
process.exit(ok === 5 ? 0 : 1);
