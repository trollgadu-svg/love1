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

const src = fs.readFileSync(DATA, "utf8");

function entryBlock(slug) {
  const needle = `slug: "${slug}"`;
  const slugPos = src.indexOf(needle);
  const start = src.lastIndexOf("{", slugPos);
  for (let p = start + 1; p < src.length - 1; p++) {
    if (src[p] === "}" && src[p - 1] === "\n" && (src[p + 1] === "," || src[p + 1] === "\n" || src[p + 1] === "]")) {
      return src.slice(start, p + 1);
    }
  }
  throw new Error("no block " + slug);
}

// prose words = contents of double-quoted strings and template literals, minus URLs
function proseWords(block) {
  const parts = [];
  const tmpl = block.match(/`[^`]*`/g) || [];
  parts.push(...tmpl.map((m) => m.slice(1, -1)));
  const dq = block.match(/"(?:[^"\\]|\\.)*"/g) || [];
  parts.push(...dq.map((m) => m.slice(1, -1)));
  const prose = parts.filter((s) => !/^https?:\/\//.test(s.trim())).join(" ");
  return prose.split(/\s+/).filter(Boolean).length;
}

console.log("| URL | prose words (page-specific body) |");
console.log("|---|---|");
for (const slug of slugs) {
  console.log(`| /proposal-ideas/${slug} | ${proseWords(entryBlock(slug))} |`);
}
