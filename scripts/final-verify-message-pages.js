/**
 * Final verification of all upgraded message category pages.
 * Checks: imports, Metadata, schemas, props passed to MessageCollectionPage
 */
const fs = require("fs");
const path = require("path");

const MESSAGES_DIR = path.join(__dirname, "..", "src", "app", "messages");

const requiredFeatures = [
  { name: "Import Metadata", pattern: /import \{ Metadata \} from "next"/ },
  { name: "Import notFound", pattern: /import \{ notFound \} from "next\/navigation"/ },
  { name: "Import MessageCollectionPage", pattern: /import \{ MessageCollectionPage \} from "@\/components\/messages\/MessageCollectionPage"/ },
  { name: "generateStaticParams", pattern: /export async function generateStaticParams/ },
  { name: "generateMetadata", pattern: /export async function generateMetadata/ },
  { name: "Metadata return type", pattern: /Promise<Metadata>/ },
  { name: "canonical URL", pattern: /alternates:.*canonical/ },
  { name: "robots index/follow", pattern: /index: currentPage === 1, follow: true/ },
  { name: "googleBot", pattern: /googleBot:/ },
  { name: "openGraph", pattern: /openGraph:/ },
  { name: "twitter card", pattern: /twitter:/ },
  { name: "metadataBase", pattern: /metadataBase:/ },
  { name: "applicationName", pattern: /applicationName:/ },
  { name: "category", pattern: /category:/ },
  { name: "referrer", pattern: /referrer:/ },
  { name: "formatDetection", pattern: /formatDetection:/ },
  { name: "publisher", pattern: /publisher:/ },
  { name: "creator", pattern: /creator:/ },
  { name: "authors", pattern: /authors:/ },
  { name: "WebPage Schema", pattern: /"@type": "WebPage"/ },
  { name: "Organization Schema", pattern: /"@type": "Organization"/ },
  { name: "Speakable Schema", pattern: /"SpeakableSpecification"/ },
  { name: "CollectionPage Schema", pattern: /"@type": "CollectionPage"/ },
  { name: "BreadcrumbList Schema", pattern: /"BreadcrumbList"/ },
  { name: "FAQPage Schema", pattern: /"FAQPage"/ },
  { name: "ItemList Schema", pattern: /"ItemList"/ },
  { name: "DefinedTermSet Schema", pattern: /"DefinedTermSet"/ },
  { name: "ImageObject Schema", pattern: /"ImageObject"/ },
  { name: "SearchAction Schema", pattern: /"SearchAction"/ },
  { name: "seoSections prop", pattern: /seoSections=\{seoSections\}/ },
  { name: "faqItems prop", pattern: /faqItems=\{faqItems\}/ },
  { name: "internalLinks prop", pattern: /internalLinks=\{internalLinks\}/ },
  { name: "peopleAlsoSearch prop", pattern: /peopleAlsoSearch=\{peopleAlsoSearch\}/ },
  { name: "aeoContent prop", pattern: /aeoContent=\{aeoContent\}/ },
  { name: "geoEntities prop", pattern: /geoEntities=\{geoEntities\}/ },
  { name: "keywordCluster prop", pattern: /keywordCluster=\{keywordCluster\}/ },
  { name: "categoryName prop", pattern: /categoryName=/ },
  { name: "isFirstPage", pattern: /isFirstPage=\{currentPage === 1\}/ },
];

let allPassed = true;
let totalFiles = 0;
let totalChecks = 0;
let passedChecks = 0;
let failedChecks = 0;

// Get all [page] directories
const pageDirs = [];
const items = fs.readdirSync(MESSAGES_DIR, { withFileTypes: true });
for (const item of items) {
  if (item.isDirectory()) {
    const pageDir = path.join(MESSAGES_DIR, item.name, "[page]");
    if (fs.existsSync(pageDir)) {
      const pageFile = path.join(pageDir, "page.tsx");
      if (fs.existsSync(pageFile)) {
        pageDirs.push({ slug: item.name, file: pageFile });
      }
    }
  }
}

console.log(`\n🔍 VERIFYING ${pageDirs.length} CATEGORY PAGES\n`);

for (const { slug, file } of pageDirs) {
  const content = fs.readFileSync(file, "utf8");
  totalFiles++;
  const fileFailures = [];

  for (const feature of requiredFeatures) {
    totalChecks++;
    if (feature.pattern.test(content)) {
      passedChecks++;
    } else {
      failedChecks++;
      fileFailures.push(`  ❌ Missing: ${feature.name}`);
    }
  }

  if (fileFailures.length === 0) {
    // Check line count is reasonable (not too small = empty/broken)
    const lines = content.split("\n").length;
    const hasProps = (content.match(/MessageCollectionPage/g) || []).length >= 2;
    console.log(`✅ ${slug}${lines < 60 ? ` ⚠️ small file (${lines} lines)` : ""}${!hasProps ? " ⚠️ missing component usage" : ""}`);
  } else {
    allPassed = false;
    console.log(`❌ ${slug}/[page]/page.tsx`);
    fileFailures.forEach(f => console.log(f));
  }
}

console.log(`\n📊 SUMMARY`);
console.log(`   Total files: ${totalFiles}`);
console.log(`   Total checks: ${totalChecks}`);
console.log(`   Passed: ${passedChecks}`);
console.log(`   Failed: ${failedChecks}`);
console.log(`   Pass rate: ${((passedChecks/totalChecks)*100).toFixed(1)}%`);

if (allPassed) {
  console.log(`\n🎉 ALL FILES PASSED VERIFICATION!`);
} else {
  console.log(`\n⚠️ Some files have issues. Review above.`);
}

// Additional check: ensure unique number of files equals expected
const batch1 = 11, batch2 = 2, batch3 = 10, batch4 = 10, batch5 = 10;
console.log(`\n📋 Expected: ${batch1 + batch2 + batch3 + batch4 + batch5} files (11+2+10+10+10)`);