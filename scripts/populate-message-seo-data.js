/**
 * Populates ALL 43 category MessageSEOConfigs into src/data/messages/messageSEOData.ts
 * Each config has unique: keywords, seoSections, faqItems, internalLinks, peopleAlsoSearch, aeoContent, geoEntities
 * Run: node scripts/populate-message-seo-data.js
 */
const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "..", "src", "data", "messages", "messageSEOData.ts");
const MESSAGES_DIR = path.join(__dirname, "..", "src", "app", "messages");

// Read all [page]/page.tsx files to extract their config data
const categories = [];
const items = fs.readdirSync(MESSAGES_DIR, { withFileTypes: true });

for (const item of items) {
  if (!item.isDirectory()) continue;
  const pageFile = path.join(MESSAGES_DIR, item.name, "[page]", "page.tsx");
  if (!fs.existsSync(pageFile)) continue;
  
  const content = fs.readFileSync(pageFile, "utf8");
  
  // Extract title from MessageCollectionPage title prop
  const titleMatch = content.match(/title="([^"]+)"/);
  // Extract description from MessageCollectionPage description prop
  const descMatch = content.match(/description="([^"]+)"/);
  // Extract tag
  const tagMatch = content.match(/tag="([^"]+)"/);
  // Extract routeBase
  const routeBaseMatch = content.match(/routeBase="([^"]+)"/);
  // Extract categoryName
  const catNameMatch = content.match(/categoryName="([^"]+)"/);
  // Extract ogImageSlug
  const ogMatch = content.match(/images\/([^-]+)-og\.jpg/);
  
  if (!titleMatch || !descMatch || !tagMatch || !routeBaseMatch || !catNameMatch) {
    console.log(`⚠️  Could not parse ${item.name}/[page]/page.tsx`);
    continue;
  }

  // Extract keywords array
  const keywordsStart = content.indexOf('"keywords": [');
  const keywordsEnd = content.indexOf(']', keywordsStart);
  let keywordsStr = content.substring(keywordsStart + 12, keywordsEnd + 1);
  
  // Extract seoSections
  const seoStart = content.indexOf("const seoSections = ");
  const seoEnd = content.indexOf("];", seoStart);
  let seoStr = content.substring(seoStart + 19, seoEnd + 1);
  
  // Extract faqItems
  const faqStart = content.indexOf("const faqItems = ");
  const faqEnd = content.indexOf("];", faqStart);
  let faqStr = content.substring(faqStart + 17, faqEnd + 1);
  
  // Extract internalLinks
  const intStart = content.indexOf("const internalLinks = ");
  const intEnd = content.indexOf("];", intStart);
  let intStr = content.substring(intStart + 22, intEnd + 1);
  
  // Extract peopleAlsoSearch
  const pasStart = content.indexOf("const peopleAlsoSearch = ");
  const pasEnd = content.indexOf("];", pasStart);
  let pasStr = content.substring(pasStart + 26, pasEnd + 1);
  
  // Extract aeoContent
  const aeoStart = content.indexOf("const aeoContent = ");
  const aeoEnd = content.indexOf("};", aeoStart);
  let aeoStr = content.substring(aeoStart + 19, aeoEnd + 1);
  
  // Extract geoEntities
  const geoStart = content.indexOf("const geoEntities = ");
  const geoEnd = content.indexOf("];", geoStart);
  let geoStr = content.substring(geoStart + 21, geoEnd + 1);
  
  // Extract keywordCluster
  const kcStart = content.indexOf("const keywordCluster = ");
  const kcEnd = content.indexOf("];", kcStart);
  let kcStr = content.substring(kcStart + 24, kcEnd + 1);

  categories.push({
    slug: item.name,
    categoryName: catNameMatch[1],
    title: titleMatch[1],
    description: descMatch[1].replace(/"/g, '\\"'),
    tag: tagMatch[1],
    routeBase: routeBaseMatch[1],
    ogImageSlug: ogMatch ? ogMatch[1] : item.name,
    keywords: keywordsStr,
    seoSections: seoStr,
    faqItems: faqStr,
    internalLinks: intStr,
    peopleAlsoSearch: pasStr,
    aeoContent: aeoStr,
    geoEntities: geoStr,
    keywordCluster: kcStr,
  });
}

console.log(`Found ${categories.length} categories with complete SEO data\n`);

// Generate the full file content
let fileContent = `import type { Metadata } from "next";

export type SEOSection = {
  heading: string;
  text: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type InternalLink = {
  name: string;
  href: string;
};

export type PeopleAlsoSearchItem = {
  name: string;
  href: string;
};

export type AEOContent = {
  aiSummary: string;
  quickAnswer: string;
  keyTakeaways: string[];
  voiceSearchAnswer: string;
  featuredSnippet: string;
};

export type GEOEntity = {
  entity: string;
  context: string;
};

export type MessageSEOConfig = {
  categoryName: string;
  title: string;
  description: string;
  tag: string;
  routeBase: string;
  ogImageSlug: string;
  keywords: string[];
  seoSections: SEOSection[];
  faqItems: FAQItem[];
  internalLinks: InternalLink[];
  peopleAlsoSearch: PeopleAlsoSearchItem[];
  aeoContent: AEOContent;
  geoEntities: GEOEntity[];
  keywordCluster: string[];
};

export function buildMetadata(config: MessageSEOConfig, page: string, currentPage: number): Metadata {
  const pageUrl = \`https://www.myloveverse.com\${config.routeBase}/\${page}\`;
  const title = currentPage === 1 ? config.title : \`\${config.categoryName} Messages - Page \${currentPage} | LoveVerse\`;
  const desc = currentPage === 1 ? config.description : \`Browse more \${config.categoryName.toLowerCase()} messages. Page \${currentPage} of LoveVerse collection.\`;
  return {
    title, description: desc, keywords: config.keywords,
    alternates: { canonical: pageUrl },
    robots: { index: currentPage === 1, follow: true, googleBot: { index: currentPage === 1, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { title, description: desc, url: pageUrl, siteName: "LoveVerse", images: [{ url: \`https://www.myloveverse.com/images/\${config.ogImageSlug}-og.jpg\`, width: 1200, height: 630, alt: \`\${config.categoryName} Messages\` }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description: desc, images: [\`https://www.myloveverse.com/images/\${config.ogImageSlug}-og.jpg\`] },
    metadataBase: new URL("https://www.myloveverse.com"), applicationName: "LoveVerse", category: config.categoryName.toLowerCase(),
    referrer: "origin-when-cross-origin", formatDetection: { telephone: false, date: true, address: false, email: false },
    publisher: "LoveVerse Editorial Team", creator: "LoveVerse", authors: [{ name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/about" }],
    bookmarks: [pageUrl],
  };
}

export const messageSEOConfigs: Record<string, MessageSEOConfig> = {\n`;

for (const cat of categories) {
  fileContent += `\n  "${cat.slug}": {\n`;
  fileContent += `    categoryName: ${JSON.stringify(cat.categoryName)},\n`;
  fileContent += `    title: ${JSON.stringify(cat.title)},\n`;
  fileContent += `    description: ${JSON.stringify(cat.description)},\n`;
  fileContent += `    tag: ${JSON.stringify(cat.tag)},\n`;
  fileContent += `    routeBase: ${JSON.stringify(cat.routeBase)},\n`;
  fileContent += `    ogImageSlug: ${JSON.stringify(cat.ogImageSlug)},\n`;
  fileContent += `    keywords: ${cat.keywords},\n`;
  fileContent += `    seoSections: ${cat.seoSections},\n`;
  fileContent += `    faqItems: ${cat.faqItems},\n`;
  fileContent += `    internalLinks: ${cat.internalLinks},\n`;
  fileContent += `    peopleAlsoSearch: ${cat.peopleAlsoSearch},\n`;
  fileContent += `    aeoContent: ${cat.aeoContent},\n`;
  fileContent += `    geoEntities: ${cat.geoEntities},\n`;
  fileContent += `    keywordCluster: ${cat.keywordCluster},\n`;
  fileContent += `  },\n`;
}

fileContent += `};\n\nexport function getSEOConfig(slug: string): MessageSEOConfig | undefined {\n  return messageSEOConfigs[slug];\n}\n\nexport function getAllSEOConfigs(): MessageSEOConfig[] {\n  return Object.values(messageSEOConfigs);\n}\n`;

fs.writeFileSync(DATA_FILE, fileContent, "utf8");
console.log(`✅ Written ${categories.length} configs to ${DATA_FILE}`);