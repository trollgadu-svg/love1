const fs = require("fs");

const DATA = "src/data/proposalIdeas.ts";
const slugs = [
  "airport-surprise-proposal",
  "memory-lane-proposal",
  "rain-proposal-idea",
  "photo-gallery-proposal",
  "surprise-ring-box-proposal",
  "boat-lake-proposal",
  "aquarium-proposal",
  "campfire-proposal",
  "library-proposal",
  "helicopter-proposal",
  "mountain-view-proposal",
  "starry-night-proposal",
  "private-island-proposal",
  "snowfall-proposal",
  "cinema-hall-proposal",
];
const files = slugs.map((s, i) => `.tmp-p6-e${String(i + 1).padStart(2, "0")}.txt`);

function words(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

let src = fs.readFileSync(DATA, "utf8");
const report = [];
let totalReplaced = 0;

for (let i = 0; i < slugs.length; i++) {
  const slug = slugs[i];
  let entry = fs.readFileSync(files[i], "utf8");
  entry = entry.replace(/Rs /g, "₹"); // normalise currency notation to ₹
  if (entry.includes("__P6_END__")) throw new Error(files[i] + " still contains the chunk marker");
  entry = entry.trimEnd();

  const needle = `slug: "${slug}"`;
  const needleCount = src.split(needle).length - 1;
  if (needleCount !== 1) throw new Error(`expected 1 occurrence of ${needle}, found ${needleCount}`);

  const slugPos = src.indexOf(needle);
  const start = src.lastIndexOf("{", slugPos);
  if (start < 0) throw new Error("entry opener not found for " + slug);

  // find the column-0 closing brace of this entry
  let closeIdx = -1;
  for (let p = start + 1; p < src.length - 1; p++) {
    if (src[p] === "}" && src[p - 1] === "\n" && (src[p + 1] === "," || src[p + 1] === "\n" || src[p + 1] === "]")) {
      closeIdx = p;
      break;
    }
  }
  if (closeIdx < 0) throw new Error("entry closer not found for " + slug);
  let end = closeIdx + 1;
  if (src[end] === ",") end++;

  const before = src.slice(start, end);
  const beforeWords = words(before);
  const afterWords = words(entry);

  src = src.slice(0, start) + entry + src.slice(end);
  totalReplaced++;
  report.push({ slug, beforeWords, afterWords });
}

fs.writeFileSync(DATA, src);

// sanity: file still contains each slug exactly once and no markers
for (const slug of slugs) {
  const c = src.split(`slug: "${slug}"`).length - 1;
  if (c !== 1) throw new Error("post-check failed for " + slug);
}
if (src.includes("__P6_END__")) throw new Error("marker leaked into data file");

console.log("Replaced", totalReplaced, "entries\n");
console.log("| URL | Before unique words | After unique words |");
console.log("|---|---|---|");
for (const r of report) {
  console.log(`| /proposal-ideas/${r.slug} | ${r.beforeWords} | ${r.afterWords} |`);
}
