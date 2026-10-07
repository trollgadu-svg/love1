// Phase 7B deep validation: within-page repetition, internal links, fingerprints, old URL refs.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const files = [
  ["src/data/travel/romanticDestinations.ts", "romanticDestinations"],
  ["src/data/travel/honeymoonDestinations.ts", "honeymoonDestinations"],
  ["src/data/travel/proposalDestinations.ts", "proposalDestinations"],
];

function load(path, exportName) {
  let src = readFileSync(path, "utf8");
  src = src.replace(/^\s*import[^;]*;\s*$/gm, "");
  src = src.replace(new RegExp(`export const ${exportName}: TravelDestination\\[\\] =`), `globalThis.${exportName} =`);
  const sandbox = {};
  new Function("globalThis", `${src}\n`)(sandbox);
  return sandbox[exportName];
}

let fail = 0;

// 1. Within-page repeated paragraphs
console.log("=== WITHIN-PAGE REPEATED PARAGRAPHS (>60 chars) ===");
let withinHits = 0;
for (const [path, name] of files) {
  for (const d of load(path, name)) {
    const main = [
      d.storyIntro,
      ...(d.richContent || []).map((s) => s.content),
      ...(d.tips || []),
      ...(d.faqs || []).map((f) => f.answer),
    ].filter(Boolean).join("\n");
    const seen = new Map();
    for (const p of main.split(/\n+/)) {
      const t = p.trim();
      if (t.length > 60) seen.set(t, (seen.get(t) || 0) + 1);
    }
    for (const [t, n] of seen) {
      if (n > 1) { withinHits++; console.log(`HIT(${n}) ${d.slug}: "${t.slice(0, 80)}..."`); }
    }
  }
}
console.log(withinHits === 0 ? "within-page repeats: 0" : `within-page repeats: ${withinHits}`);
if (withinHits) fail++;

// 2. Internal links from travel data files resolve to real routes
console.log("\n=== INTERNAL LINKS IN TRAVEL DATA ===");
function routeExists(link) {
  const clean = link.split("#")[0].split("?")[0].replace(/^\//, "").replace(/\/$/, "");
  if (!clean) return true; // root
  const base = join(process.cwd(), "src", "app", clean);
  if (existsSync(join(base, "page.tsx")) || existsSync(join(base, "page.ts")) || existsSync(join(base, "page.jsx"))) return true;
  // dynamic segment parent
  const parts = clean.split("/");
  for (let i = parts.length; i > 0; i--) {
    const sub = parts.slice(0, i).join("/");
    const dynamic = join(process.cwd(), "src", "app", sub);
    if (existsSync(dynamic) && statSync(dynamic).isDirectory()) {
      const entries = readdirSync(dynamic);
      if (entries.some((e) => e.startsWith("[") && e.endsWith("]"))) return true;
      if (existsSync(join(dynamic, "page.tsx"))) return i === parts.length;
    }
  }
  return false;
}
let linkFails = 0;
const allLinks = new Set();
for (const [path] of files) {
  const src = readFileSync(path, "utf8");
  for (const m of src.matchAll(/\]\((\/[^)\s]+)\)/g)) allLinks.add(m[1]);
}
for (const link of [...allLinks].sort()) {
  const ok = routeExists(link);
  if (!ok) { linkFails++; console.log(`BROKEN: ${link}`); }
}
console.log(`checked ${allLinks.size} unique internal links, broken: ${linkFails}`);
if (linkFails) fail++;

// 3. Fallback mechanism fingerprints
console.log("\n=== FALLBACK FINGERPRINTS ===");
import { execSync } from "node:child_process";
const patterns = [
  "createFallbackSections", "createLongFormSections", "repeatParagraphs",
  "fallbackSections", "repeatParagraph",
];
let fpHits = 0;
for (const p of patterns) {
  try {
    const out = execSync(`findstr /S /N /I /C:"${p}" src\\*.tsx src\\*.ts src\\*.ts src\\data\\travel\\*.ts 2>nul || exit 0`, { shell: "cmd.exe", encoding: "utf8" });
    const lines = out.split("\n").map((l) => l.trim()).filter(Boolean);
    // findstr across wildcard sets can duplicate; print unique files
    if (lines.length) { fpHits += lines.length; console.log(`FP ${p}:`); lines.slice(0, 5).forEach((l) => console.log("  " + l)); }
  } catch { /* no matches */ }
}
console.log(`fingerprint hits: ${fpHits}`);
if (fpHits) fail++;

// 4. Old Maldives honeymoon URL references (redirect definition in next.config.ts is allowed)
console.log("\n=== OLD MALDIVES URL REFERENCES ===");
const oldRefs = [];
function walk(dir) {
  for (const e of readdirSync(dir)) {
    const full = join(dir, e);
    if (statSync(full).isDirectory()) { if (!full.includes("node_modules") && !full.includes(".next")) walk(full); }
    else if (/\.(ts|tsx|js|jsx|md|json)$/.test(e)) {
      const src = readFileSync(full, "utf8");
      if (src.includes("romantic-destinations/maldives-honeymoon-guide")) oldRefs.push(full);
    }
  }
}
walk(join(process.cwd(), "src"));
try {
  const cfg = readFileSync(join(process.cwd(), "next.config.ts"), "utf8");
  const cfgLines = cfg.split("\n");
  cfgLines.forEach((l, i) => { if (l.includes("romantic-destinations/maldives-honeymoon-guide")) console.log(`(redirect line in next.config.ts:${i + 1} — allowed)`); });
} catch { /* ignore */ }
console.log(`src/ references to old URL: ${oldRefs.length}`);
oldRefs.forEach((f) => console.log("  " + f));
if (oldRefs.length) fail++;

console.log(fail === 0 ? "\nVALIDATE: PASS" : `\nVALIDATE: FAIL (${fail})`);
process.exit(fail ? 1 : 0);
