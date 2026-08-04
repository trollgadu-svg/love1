const fs = require("fs");
const path = require("path");

const MESSAGES_DIR = path.join(__dirname, "..", "src", "app", "messages");

const categories = [
  {
    slug: "appreciation-messages", name: "Appreciation", title: "Appreciation Messages",
    desc: "Discover 500+ appreciation messages, gratitude love texts and heartfelt thank you notes for your partner.",
    tag: "Appreciation", ogSlug: "appreciation-messages",
    keywords: ["appreciation messages", "gratitude texts", "thank you love messages", "appreciation texts for partner", "grateful love messages", "thank you texts for him", "thank you texts for her", "appreciation notes", "gratitude love notes", "thanks for everything messages", "appreciation paragraphs", "gratitude quotes", "thank you boyfriend", "thank you girlfriend", "thank you husband", "thank you wife", "appreciation captions", "grateful heart messages", "LoveVerse appreciation messages", "sweet thank you texts", "thank you love paragraphs", "appreciation SMS", "gratitude captions", "thanks my love", "appreciation for partner", "thank you sweetheart", "you are amazing texts", "I appreciate you messages", "grateful for you messages", "thank you for loving me", "appreciation romance texts", "meaningful thank you texts", "heartfelt appreciation", "gratitude relationship messages", "you mean so much to me", "blessed to have you texts", "thank you for everything love", "appreciation love notes", "cherish you messages", "gratitude love quotes"],
    seoSections: [
      { heading: "Heartfelt Appreciation Messages for Your Partner", text: "Express genuine gratitude with appreciation messages that show your partner how much they mean to you. These texts celebrate the everyday ways your partner makes your life better and more beautiful." },
      { heading: "Thank You Love Texts That Deepen Bonds", text: "A simple thank you can strengthen your relationship in profound ways. These appreciation texts acknowledge your partner's efforts and remind them they are seen, valued, and deeply loved." },
      { heading: "Gratitude Messages for Every Relationship Moment", text: "Whether for grand gestures or everyday kindness, gratitude messages enrich your relationship. Expressing thanks regularly creates a culture of appreciation and mutual respect." },
      { heading: "Why Gratitude Strengthens Love", text: "Couples who regularly express gratitude have stronger, more resilient relationships. Appreciation messages validate your partner's contributions and create positive emotional cycles." },
      { heading: "LoveVerse Appreciation Message Collection Guide", text: "Our appreciation message collection helps you express gratitude in beautiful, meaningful ways. Find the perfect thank you for every moment you cherish with your partner." },
    ],
    faqItems: [
      { question: "Why are appreciation messages important?", answer: "Appreciation messages make your partner feel valued and seen. They strengthen emotional bonds and create a positive relationship culture." },
      { question: "How do I write a thank you message to my partner?", answer: "Be specific about what you are grateful for. Mention particular actions or qualities and explain how they positively impact your life." },
      { question: "What are sweet appreciation texts?", answer: "Sweet appreciation texts express gratitude in a warm, affectionate way. They can be simple thank yous or elaborate expressions of gratitude for who your partner is." },
      { question: "How often should I show appreciation?", answer: "Show appreciation as often as you feel it. Regular expressions of gratitude strengthen relationships and create lasting positive patterns." },
      { question: "Can appreciation texts improve a relationship?", answer: "Absolutely. Regular appreciation creates a positive emotional climate and helps partners feel valued, respected, and deeply loved." },
      { question: "What should I appreciate in my partner?", answer: "Appreciate both big gestures and small everyday kindnesses. Notice their efforts, qualities, and the ways they make your life better." },
      { question: "How do I make appreciation messages genuine?", answer: "Be specific and sincere. Mention exact moments or qualities and explain how they affect you. Generic thanks feel less meaningful." },
      { question: "What if my partner is bad at receiving compliments?", answer: "Some people struggle with praise. Be consistent and patient. Your genuine appreciation will eventually be received and valued." },
    ],
    internalLinks: [
      { name: "Thank You Love Messages", href: "/messages/thank-you-love-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "I Love You Messages", href: "/messages/i-love-you-messages/1" },
      { name: "Gratitude Quotes", href: "/quotes/gratitude-quotes/1" },
      { name: "Relationship Messages", href: "/messages/relationship-messages/1" },
    ],
    peopleAlsoSearch: [
      { name: "Thank You Messages", href: "/messages/thank-you-love-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Gratitude Quotes", href: "/quotes/gratitude-quotes/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "I Love You Messages", href: "/messages/i-love-you-messages/1" },
      { name: "Relationship Advice", href: "/love-tools/relationship-advice" },
      { name: "Happiness Quotes", href: "/quotes/happiness-quotes/1" },
      { name: "Blessed Quotes", href: "/quotes/blessed-quotes/1" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Appreciation Messages collection features over 500 gratitude texts, thank you love notes, and heartfelt appreciation messages for your partner.",
      quickAnswer: "The best appreciation messages are specific and sincere. Mention exactly what you are grateful for and how it affects your life. LoveVerse offers 500+ appreciation messages.",
      keyTakeaways: ["Regular appreciation strengthens emotional bonds", "Specific thanks feel more genuine", "Appreciation creates positive relationship patterns", "Acknowledge both big and small gestures", "LoveVerse offers appreciation messages for every occasion"],
      voiceSearchAnswer: "LoveVerse has over 500 appreciation messages to help you show gratitude. Find heartfelt thank you texts for boyfriends, girlfriends, husbands, and wives.",
      featuredSnippet: "Appreciation messages are expressions of gratitude designed to make partners feel valued and cherished. The most meaningful appreciation messages are specific, sincere, and focus on what your partner brings to your life.",
    },
    geoEntities: ["gratitude", "appreciation", "love", "relationship", "thanks", "kindness", "value", "respect", "affection", "blessings", "joy"],
  },
  {
    slug: "flirty-text-messages", name: "Flirty", title: "Flirty Text Messages",
    desc: "Discover 500+ flirty text messages, playful teasing texts and romantic flirtatious notes to spark chemistry and keep things exciting.",
    tag: "Flirty", ogSlug: "flirty-text-messages",
    keywords: ["flirty text messages", "flirty texts", "playful texts", "teasing messages", "sexy texts", "flirty messages for him", "flirty messages for her", "cute flirty texts", "romantic flirty messages", "spicy texts", "flirty SMS", "flirty quotes", "flirty pick up lines", "flirty texts to boyfriend", "flirty texts to girlfriend", "flirty good morning texts", "flirty good night texts", "sexy flirty texts", "playful love messages", "teasing love texts", "LoveVerse flirty texts", "flirty captions", "flirty WhatsApp messages", "sweet flirty texts", "bold flirty messages"],
    seoSections: [
      { heading: "Playful Flirty Texts to Spark Chemistry", text: "Keep the spark alive with playful flirty texts that create anticipation and excitement. These messages add fun, passion, and a touch of mischief to your relationship." },
      { heading: "Cute Teasing Messages for Your Crush", text: "Whether you are in a new relationship or a longtime partnership, cute teasing messages keep things light and exciting. Flirtation is the playful language of love." },
      { heading: "Romantic Flirtatious Notes for Every Stage", text: "Flirtation evolves with your relationship. From early dating butterflies to playful married couple banter, find the perfect flirty words for your relationship stage." },
      { heading: "Why Flirting Keeps Relationships Exciting", text: "Flirting reminds your partner you desire them and keeps the romantic energy alive. Regular playful exchanges prevent relationships from becoming too routine." },
      { heading: "LoveVerse Flirty Text Collection Guide", text: "Our flirty text collection features playful, passionate, and cheeky messages designed to create chemistry and keep your relationship exciting and fun." },
    ],
    faqItems: [
      { question: "What are flirty texts?", answer: "Flirty texts are playful, teasing, or suggestive messages that create romantic chemistry and show romantic interest in a lighthearted way." },
      { question: "How do I send a flirty text?", answer: "Keep it light and playful. Use humor, compliments, or playful teasing. The goal is to create a fun, exciting exchange." },
      { question: "What are good flirty texts for him?", answer: "Playful challenges, compliments about his attractiveness, and teasing messages that build anticipation work well for him." },
      { question: "What are good flirty texts for her?", answer: "Sweet compliments wrapped in playful charm, messages that make her smile, and hints that show you are thinking of her romantically." },
      { question: "Can flirty texts strengthen a relationship?", answer: "Absolutely. Flirtation keeps the romantic spark alive and reminds partners to see each other through playful, desiring eyes." },
      { question: "How often should I send flirty texts?", answer: "Regular flirty exchanges maintain excitement. However, balance flirtation with genuine, sincere communication for a healthy relationship." },
      { question: "What if I am not good at flirting?", answer: "Start simple. A playful compliment or a teasing question can be an easy way to begin. Confidence grows with practice." },
      { question: "Are flirty texts appropriate in long term relationships?", answer: "Especially important in long term relationships! Flirtation keeps the spark alive and reminds you to see your partner as desirable and exciting." },
    ],
    internalLinks: [
      { name: "Cute Texts", href: "/messages/cute-text-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Good Morning Messages", href: "/messages/good-morning-messages/1" },
      { name: "Good Night Messages", href: "/messages/good-night-messages/1" },
      { name: "Flirty Quotes", href: "/quotes/flirty-quotes/1" },
    ],
    peopleAlsoSearch: [
      { name: "Cute Texts", href: "/messages/cute-text-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Flirty Quotes", href: "/quotes/flirty-quotes/1" },
      { name: "Pick Up Lines", href: "/pick-up-lines" },
      { name: "Date Night Ideas", href: "/date-ideas/date-night-ideas" },
      { name: "Romantic Texts", href: "/messages/romantic-messages/1" },
      { name: "Relationship Advice", href: "/love-tools/relationship-advice" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Flirty Text Messages collection features over 500 playful teasing texts, romantic flirtatious notes, and spicy messages designed to spark chemistry.",
      quickAnswer: "The best flirty texts are playful, lighthearted, and build anticipation. Use humor, compliments, and teasing to create exciting exchanges. LoveVerse offers 500+ flirty texts.",
      keyTakeaways: ["Flirtation keeps relationships exciting and fresh", "Playful teasing creates chemistry and anticipation", "Balance flirtation with genuine communication", "Flirting is essential even in long term relationships", "LoveVerse offers flirty texts for every relationship stage"],
      voiceSearchAnswer: "LoveVerse has over 500 flirty text messages to spark chemistry. Find playful teasing texts, romantic flirtatious notes, and spicy messages for your crush or partner.",
      featuredSnippet: "Flirty text messages are playful, teasing communications designed to spark romantic chemistry and keep relationships exciting. They combine humor, compliments, and lighthearted desire.",
    },
    geoEntities: ["flirt", "playful", "chemistry", "romance", "teasing", "desire", "attraction", "fun", "passion", "excitement", "love"],
  },
];

// Get existing slugs that were already updated
const updatedSlugs = [
  "anniversary-messages", "apology-messages", "romantic-messages", "love-messages",
  "good-morning-messages", "good-night-messages", "miss-you-messages",
  "deep-love-messages", "i-love-you-messages", "emotional-love-messages", "soulmate-messages"
];

// Generate function (same as batch 1)
function generatePageContent(cat) {
  const importName = cat.slug.replace(/-/g, "_");
  const dataImport = `../${cat.slug}Messages`;
  const dataVar = `${importName}`;

  const seoSectionsStr = JSON.stringify(cat.seoSections);
  const faqItemsStr = JSON.stringify(cat.faqItems);
  const internalLinksStr = JSON.stringify(cat.internalLinks);
  const peopleAlsoSearchStr = JSON.stringify(cat.peopleAlsoSearch);
  const aeoStr = JSON.stringify(cat.aeo);
  const geoEntitiesStr = JSON.stringify(cat.geoEntities.map(e => ({ entity: e, context: `${cat.name} messages related to ${e}` })));
  const keywordsStr = JSON.stringify(cat.keywords);
  const geoStr = JSON.stringify(cat.geoEntities);

  return `// src/app/messages/${cat.slug}/[page]/page.tsx
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCollectionPage } from "@/components/messages/MessageCollectionPage";
import { ${dataVar} } from "${dataImport}";

const PAGE_SIZE = 50;
const pageTitles: Record<number, string> = {"1":"${cat.title} | LoveVerse"};
const pageDescriptions: Record<number, string> = {"1":"${cat.desc}"};

export async function generateStaticParams() {
  const totalPages = Math.ceil(${dataVar}.length / PAGE_SIZE);
  return Array.from({ length: totalPages }, (_, i) => ({ page: String(i + 1) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const pageUrl = "https://www.myloveverse.com/messages/${cat.slug}/" + page;
  const title = pageTitles[currentPage] ?? "${cat.name} Messages Page " + currentPage + " | LoveVerse";
  const desc = pageDescriptions[currentPage] ?? "Browse more ${cat.name.toLowerCase()} messages. Page " + currentPage + " of LoveVerse collection.";
  return {
    title,
    description: desc,
    keywords: ${keywordsStr},
    alternates: { canonical: pageUrl },
    robots: { index: currentPage === 1, follow: true, googleBot: { index: currentPage === 1, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { title, description: desc, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://www.myloveverse.com/images/${cat.ogSlug}-og.jpg", width: 1200, height: 630, alt: "${cat.title}" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description: desc, images: ["https://www.myloveverse.com/images/${cat.ogSlug}-og.jpg"] },
    metadataBase: new URL("https://www.myloveverse.com"),
    applicationName: "LoveVerse",
    category: "${cat.name.toLowerCase()}",
    referrer: "origin-when-cross-origin",
    formatDetection: { telephone: false, date: true, address: false, email: false },
    publisher: "LoveVerse Editorial Team",
    creator: "LoveVerse",
    authors: [{ name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/about" }],
  };
}

export default async function MessagesCategoryPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();
  const start = (currentPage - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const messages = ${dataVar}.slice(start, end);
  const totalPages = Math.ceil(${dataVar}.length / PAGE_SIZE);
  if (messages.length === 0) notFound();
  const seoSections = ${seoSectionsStr};
  const faqItems = ${faqItemsStr};
  const internalLinks = ${internalLinksStr};
  const peopleAlsoSearch = ${peopleAlsoSearchStr};
  const aeoContent = ${aeoStr};
  const geoEntities = ${geoEntitiesStr};
  const keywordCluster = ${keywordsStr};
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "${cat.title}", description: "${cat.desc}", url: "https://www.myloveverse.com/messages/${cat.slug}/" + page, inLanguage: "en-US", isPartOf: { "@type": "WebSite", name: "LoveVerse", url: "https://www.myloveverse.com" } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com", logo: "https://www.myloveverse.com/logo.png", description: "Premium relationship messages, love quotes and romantic content for couples.", sameAs: [] }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "${cat.title}", speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", ".speakable"] }, url: "https://www.myloveverse.com/messages/${cat.slug}/" + page }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "${cat.title}", description: "${cat.desc}", url: "https://www.myloveverse.com/messages/${cat.slug}/" + page, publisher: { "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com" }, about: { "@type": "Thing", name: "${cat.title}", description: "${cat.desc}" } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" }, { "@type": "ListItem", position: 2, name: "Messages", item: "https://www.myloveverse.com/messages" }, { "@type": "ListItem", position: 3, name: "${cat.title}", item: "https://www.myloveverse.com/messages/${cat.slug}/" + page } ] }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: ${faqItemsStr}.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", url: "https://www.myloveverse.com/messages/${cat.slug}/" + page, itemListElement: messages.map((msg, index) => ({ "@type": "ListItem", position: index + 1, name: msg })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "DefinedTermSet", name: "${cat.name} Keywords", description: "Semantic keyword cluster for ${cat.name.toLowerCase()} messages", hasDefinedTerm: ${keywordsStr}.map((kw) => ({ "@type": "DefinedTerm", name: kw, inDefinedTermSet: "${cat.name} Keywords" })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ImageObject", url: "https://www.myloveverse.com/images/${cat.ogSlug}-og.jpg", width: 1200, height: 630, caption: "${cat.title} - LoveVerse", description: "${cat.desc}" }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", url: "https://www.myloveverse.com", potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: "https://www.myloveverse.com/search?q={search_term_string}" }, "query-input": "required name=search_term_string" } }) }} />
      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <MessageCollectionPage title="${cat.title}" description="${cat.desc}" tag="${cat.tag}" messages={messages} currentPage={currentPage} totalPages={totalPages} routeBase="/messages/${cat.slug}" isFirstPage={currentPage === 1} seoSections={seoSections} faqItems={faqItems} internalLinks={internalLinks} peopleAlsoSearch={peopleAlsoSearch} aeoContent={aeoContent} geoEntities={geoEntities} keywordCluster={keywordCluster} categoryName="${cat.name}" />
      </div>
    </>
  );
}
`;
}

let updatedCount = 0;
for (const cat of categories) {
  const pageDir = path.join(MESSAGES_DIR, cat.slug, "[page]");
  const pageFile = path.join(pageDir, "page.tsx");
  if (fs.existsSync(pageDir)) {
    const content = generatePageContent(cat);
    fs.writeFileSync(pageFile, content, "utf8");
    console.log(`✓ Updated: ${cat.slug}/[page]/page.tsx`);
    updatedCount++;
  } else {
    console.log(`✗ Skipped (not found): ${cat.slug}/[page]/page.tsx`);
  }
}
console.log(`\n✅ Updated ${updatedCount} category page files (batch 2)`);