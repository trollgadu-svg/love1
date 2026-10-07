const fs = require("fs");
const path = require("path");
const ROOT = "c:/Users/saiww/loveverse-frontend";
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");

// replicate extraction helpers from analysis script
function strings(text) {
  const res = [];
  const re = /'((?:\\.|[^'\\])*)'|"((?:\\.|[^"\\])*)"|`((?:\\.|[^`\\])*)`/g;
  let m;
  while ((m = re.exec(text))) {
    let s = m[1] ?? m[2] ?? m[3] ?? "";
    if (s.includes("${")) continue;
    s = s.replace(/\\n/g, " ").replace(/\s+/g, " ").trim();
    res.push(s);
  }
  return res;
}
function isContent(s) {
  if (s.length < 20) return false;
  if (/^(\/|https?:|#|@|\d+$|\.\.)/.test(s)) return false;
  if (/\.(ts|tsx|js|jsx|jpg|jpeg|png|webp|svg|css|woff2?|ico|json|md)\b/.test(s)) return false;
  if (JUNK.test(s)) return false;
  const w = s.split(/\s+/);
  if (w.length < 4) return false;
  if (!/[a-zA-Z]{4}/.test(s)) return false;
  return true;
}

const JUNK =
  /className|hover:|focus:|active:|sm:|md:|lg:|xl:|2xl:|group-open|aria-|data-|:(?=\s*(bg|text|flex|grid))|\b(bg-|text-|font-|flex\b|grid\b|gap-|px-|py-|pt-|pb-|pl-|pr-|mt-|mb-|ml-|mr-|m-|w-|h-|rounded|transition|border|shadow|absolute|relative|inline-flex|items-|justify-|shrink|truncate|uppercase|lowercase|tracking-|leading-|space-y|space-x|divide-y|max-w|min-h|aspect-|object-|backdrop|duration|animate|ring-|col-span|row-|self-|prose|sr-only|cursor-|pointer-events|antialiased|overflow|z-\d|opacity-|whitespace|break-|select-|resize|appearance|decoration|underline|italic|not-|sticky|fixed|block\b|hidden\b|table|text\/|center|left-|right-|top-|bottom-|inset-|translate|scale-|rotate|blur|mix-|order-|basis-|grow|content-|place-|isolate|will-change)/;

const tests = [
  "A library proposal is thoughtful and intimate, with books creating a warm, classic backdrop for the moment.",
  "A library proposal feels elegant and deeply personal because it transforms quiet intellectual spaces into unforgettable romantic memories.",
  "Walking hand in hand along the shoreline while candles flicker in the sand creates an intimate, cinematic moment.",
  "Elegant romantic proposal inside library.",
];
for (const s of tests) {
  const m = s.match(JUNK);
  console.log("MATCH:", m ? m[0] : "(none)", "|", s.slice(0, 60));
}


// B) gifts structures: count item arrays in each page
{
  for (const p of ["under-500", "under-1000", "under-2000", "under-5000", "under-10000"]) {
    const t = read(`src/app/gifts/${p}/page.tsx`);
    const tupleTitles = (t.match(/\[\s*['"][A-Za-z][^'"]{3,70}['"]\s*,\s*\d+/g) || []).length;
    const objTitles = (t.match(/title:\s*['"]/g) || []).length;
    const nameTitles = (t.match(/name:\s*['"]/g) || []).length;
    console.log(`B) ${p}: tuples=${tupleTitles} title:=${objTitles} name:=${nameTitles} bytes=${t.length}`);
    // sample first 3 lines of the data array
    const mi = t.search(/const\s+\w+\s*[:=]\s*\[/);
    if (mi >= 0) console.log("   data head:", t.slice(mi, mi + 260).replace(/\s+/g, " "));
  }
}

// C) relationship: which files have >1 slug, and word counts of whole files
{
  const dir = "src/modules/relationship/data/content";
  const files = [];
  (function walk(d) {
    for (const f of fs.readdirSync(path.join(ROOT, d))) {
      const p = d + "/" + f;
      if (fs.statSync(path.join(ROOT, p)).isDirectory()) walk(p);
      else if (f.endsWith(".ts")) files.push(p);
    }
  })(dir);
  for (const f of files) {
    const t = read(f);
    const slugs = [...t.matchAll(/\bslug:\s*["'`]([^"'`]*)["'`]/g)].map((x) => x[1]);
    if (slugs.length !== 1) console.log(`C) ${f}: ${slugs.length} slugs -> ${JSON.stringify(slugs.slice(0, 6))}`);
  }
}
