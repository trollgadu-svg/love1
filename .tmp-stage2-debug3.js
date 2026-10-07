const r = require("./.tmp-stage2-result.json");

console.log("=== GIFTS per page ===");
r.gifts.pages.forEach((p) => console.log(`${p.id}: words=${p.words} headings=${p.headings} sections=${p.sections} faqs=${p.faqs} intLinks=${p.intLinks} extLinks=${p.extLinks} ldjson=${p.ldjson}`));
console.log("gifts sim pairs:", JSON.stringify(r.gifts.summary.similarity.pairsOver25));
console.log("gifts dups:", r.gifts.summary.topDupStrings.slice(0, 5).map((d) => `[${d.pages.length}p] ${d.s.slice(0, 100)}`).join("\n  "));

console.log("\n=== PROPOSAL per page with rich fields ===");
const richFields = ["planningGuide", "costGuide", "photographyGuide", "decorationGuide", "mistakesToAvoidGuide", "afterProposalGuide", "faqExtended", "realLoveStory", "proposalChecklist", "seoContent"];
r.proposalIdeas.pages.forEach((p) => {
  const rich = richFields.filter((f) => p.fields[f] > 0);
  console.log(`${p.id}: w=${p.words} faqQ=${p.faqs} rich=[${rich.join(",")}]`);
});

console.log("\n=== LOVE STORIES: pages missing storyIntroduction ===");
r.loveStories.pages.filter((p) => p.fields.storyIntroduction === 0).forEach((p) => console.log(`${p.id}: w=${p.words}`));

console.log("\n=== TRAVEL: top dup + low-word pages with field holes ===");
r.travel.pages.filter((p) => p.words < 700).forEach((p) => console.log(`${p.id}: w=${p.words} tips=${p.fields.tips} faqs=${p.fields.faqs}`));
