const fs = require("fs");
const files = { honeymoon: "src/data/travel/honeymoonDestinations.ts", proposal: "src/data/travel/proposalDestinations.ts", romantic: "src/data/travel/romanticDestinations.ts" };
let fallbackTriggered = 0, ownContent = 0;
const rows = [];
for (const [k, f] of Object.entries(files)) {
  const t = fs.readFileSync("c:/Users/saiww/loveverse-frontend/" + f, "utf8");
  const re = /\bslug:\s*["']([^"']+)["']/g;
  let m, marks = [];
  while ((m = re.exec(t))) marks.push({ s: m[1], i: m.index });
  for (let i = 0; i < marks.length; i++) {
    const chunk = t.slice(marks[i].i, i + 1 < marks.length ? marks[i + 1].i : t.length);
    const rcIdx = chunk.search(/\brichContent:/);
    let w = 0;
    if (rcIdx >= 0) {
      const rc = chunk.slice(rcIdx);
      const strs = rc.match(/["'`]([^"'`]{20,})["'`]/g) || [];
      w = strs.join(" ").split(/\s+/).length;
    }
    const longForm = ["kyoto-romance-guide", "prague-romance-guide", "mauritius-romance-guide"].includes(marks[i].s);
    const target = longForm ? 4000 : 2200;
    const triggered = w < target;
    if (triggered) fallbackTriggered++; else ownContent++;
    rows.push(`${k}:${marks[i].s} rcWords=${w} target=${target} => ${triggered ? (longForm ? "LONGFORM-REPEAT" : "GENERIC-FALLBACK") : "own"}`);
  }
}
rows.forEach((r) => console.log(r));
console.log(`\nfallbackTriggered=${fallbackTriggered} ownContent=${ownContent}`);
