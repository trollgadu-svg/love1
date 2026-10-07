const fs = require("fs");
const r = require("./.tmp-stage2-result.json");

console.log("=== RELATIONSHIP pairs over 0.25 ===");
r.relationshipAdvice.summary.similarity.pairsOver25.forEach((p) => console.log(" ", p.a, "~", p.b, p.v));
console.log("avgSimTop:", r.relationshipAdvice.summary.avgSimTop.map((x) => x.id + ":" + x.avgSim).join(", "));
const relP = r.relationshipAdvice.pages.filter((p) => p.words > 0).sort((a, b) => a.words - b.words);
console.log("rel thinnest:", relP.slice(0, 15).map((p) => p.id + ":" + p.words).join(" | "));
console.log("rel fattest:", relP.slice(-8).map((p) => p.id + ":" + p.words).join(" | "));

console.log("=== TRAVEL thinnest + field coverage ===");
const t = r.travel.pages.slice().sort((a, b) => a.words - b.words);
console.log("thin:", t.slice(0, 12).map((p) => p.id + ":" + p.words).join(" | "));
console.log("rich:", t.slice(-8).map((p) => p.id + ":" + p.words).join(" | "));
const cov = {};
for (const p of r.travel.pages) for (const [k, v] of Object.entries(p.fields)) { cov[k] = cov[k] || { has: 0 }; if (v > 0) cov[k].has++; }
console.log("coverage:", Object.entries(cov).map(([k, v]) => k + "=" + v.has + "/" + r.travel.pages.length).join(", "));
console.log("travel top dup strings:", r.travel.summary.topDupStrings.slice(0, 5).map((d) => `[${d.pages.length}p] ${d.s}`).join("\n   "));
console.log("travel repeated headings:", JSON.stringify(r.travel.summary.repeatedHeadings.slice(0, 5)));

console.log("=== LOVE STORIES ===");
const ls = r.loveStories.pages.slice().sort((a, b) => a.words - b.words);
console.log("thin:", ls.slice(0, 12).map((p) => p.id + ":" + p.words).join(" | "));
console.log("rich:", ls.slice(-6).map((p) => p.id + ":" + p.words).join(" | "));
const lcov = {};
for (const p of r.loveStories.pages) for (const [k, v] of Object.entries(p.fields)) { lcov[k] = lcov[k] || { has: 0 }; if (v > 0) lcov[k].has++; }
console.log("coverage:", Object.entries(lcov).map(([k, v]) => k + "=" + v.has).join(", "));
console.log("dups:", r.loveStories.summary.topDupStrings.slice(0, 6).map((d) => `[${d.pages.length}p] ${d.s.slice(0, 110)}`).join("\n   "));
console.log("sim pairs:", JSON.stringify(r.loveStories.summary.similarity.pairsOver25.slice(0, 6)));

console.log("=== PROPOSAL field coverage ===");
console.log(JSON.stringify(r.proposalIdeas.fieldCoverage));
const pp = r.proposalIdeas.pages.slice().sort((a, b) => a.words - b.words);
console.log("thin:", pp.slice(0, 15).map((p) => p.id + ":" + p.words).join(" | "));
console.log("rich:", pp.slice(-8).map((p) => p.id + ":" + p.words).join(" | "));
console.log("sim pairs:", JSON.stringify(r.proposalIdeas.summary.similarity.pairsOver25.slice(0, 8)));

console.log("=== GIFTS ===");
console.log(JSON.stringify(r.gifts.overlap, null, 1).slice(0, 2500));
console.log("repeated h:", JSON.stringify(r.gifts.summary.repeatedHeadings));

console.log("=== ATTACHMENT hTexts per page ===");
r.attachmentStyle.pages.forEach((p) => console.log(p.id, "w=" + p.words, "h=" + p.headings, JSON.stringify(p.hTexts)));
