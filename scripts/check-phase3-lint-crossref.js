const fs = require("fs");
// Files I directly edited this phase (non-sweep list; sweep-only data files are string substitutions)
const edited = [
  "src/app/about/page.tsx",
  "src/app/contact/page.tsx",
  "src/app/faq/page.tsx",
  "src/app/company/page.tsx",
  "src/app/sitemap/page.tsx",
  "src/app/editorial-policy/page.tsx",
  "src/app/affiliate-disclosure/page.tsx",
  "src/components/landing/Footer.tsx",
  "src/app/authors/loveverse-editorial-team/page.tsx",
  "src/app/relationship-advice/page.tsx",
  "src/app/would-you-rather-couples/page.tsx",
  "src/app/love-games/page.tsx",
  "src/app/love-tools/love-percentage-calculator/page.tsx",
  "src/app/love-letter-generator/page.tsx",
  "src/components/landing/RelationshipToolsSection.tsx",
  "src/components/dateIdeas/RomanticCTA.tsx",
  "src/components/editorial/TrustSignals.tsx",
  "src/data/gift-finder/giftDatabase.ts",
  "src/data/loveTools/index.ts",
  "src/modules/relationship/data/faqs.ts",
  "src/modules/relationship/data/categories.ts",
  "src/lib/sitemap-data.ts",
  "src/app/sitemap.ts",
  "src/modules/relationship/data/content/breakups/no-contact-rule.ts",
  "src/modules/relationship/data/content/communication/how-to-communicate-better-in-a-relationship.ts",
  "src/modules/relationship/data/content/dating-tips/first-date-tips.ts",
  "src/modules/relationship/data/content/love-signs/signs-someone-is-losing-interest.ts",
  "src/modules/relationship/data/content/red-flags/relationship-red-flags.ts",
  "src/modules/relationship/data/content/red-flags/signs-of-a-toxic-relationship.ts",
  "src/modules/relationship/data/content/relationship-health/healthy-relationship-checklist.ts",
  "src/modules/relationship/data/content/trust/rebuilding-trust-after-betrayal.ts",
  "src/modules/relationship/data/content/trust/relationship-anxiety.ts",
  "src/modules/relationship/data/content/trust/how-to-stop-overthinking-in-a-relationship.ts",
  "src/modules/home/components/RelationshipHub/FeaturedGuide.tsx",
  "src/modules/home/components/RelationshipHub/RelationshipCategories.tsx",
  "src/modules/relationship/components/RelationshipAdvisor/RelationshipAdvisor.tsx",
];
const lint = fs.readFileSync("phase3-lint.log", "utf8").replace(/\\/g, "/");
let found = 0;
for (const f of edited) {
  if (lint.includes(f)) {
    console.log("HAS-ISSUES: " + f);
    found++;
  }
}
console.log(found === 0 ? "ALL-CLEAN: no edited file appears in lint output" : `FILES WITH ISSUES: ${found}`);