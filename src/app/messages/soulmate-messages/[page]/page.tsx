// src/app/messages/soulmate-messages/[page]/page.tsx
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCollectionPage } from "@/components/messages/MessageCollectionPage";
import { soulmate_messages } from "../soulmate-messagesMessages";

const PAGE_SIZE = 50;
const pageTitles: Record<number, string> = {"1":"Soulmate Messages | LoveVerse"};
const pageDescriptions: Record<number, string> = {"1":"Discover 500+ soulmate messages, twin flame texts and eternal love notes for your one true love."};

export async function generateStaticParams() {
  const totalPages = Math.ceil(soulmate_messages.length / PAGE_SIZE);
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const basePath = "/messages/soulmate-messages";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/" + page;
  const title = pageTitles[currentPage] ?? "Soulmate Messages Page " + currentPage + " | LoveVerse";
  const desc = pageDescriptions[currentPage] ?? "Browse more soulmate messages. Page " + currentPage + " of LoveVerse collection.";
  return {
    title,
    description: desc,
    keywords: ["soulmate messages","twin flame texts","soul connection messages","eternal love notes","soulmate quotes","twin flame messages","soulmate texts for him","soulmate texts for her","soul connection texts","kindred spirit messages","soulmate love letters","LoveVerse soulmate messages"],
    alternates: { canonical: pageUrl },
    robots: { index: currentPage !== 1, follow: true, googleBot: { index: currentPage !== 1, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { title, description: desc, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://myloveverse.com/og/soulmate-messages-og.jpg", width: 1200, height: 630, alt: "Soulmate Messages" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description: desc, images: ["https://myloveverse.com/og/soulmate-messages-og.jpg"] },
    metadataBase: new URL("https://myloveverse.com"),
    applicationName: "LoveVerse",
    category: "soulmate",
    referrer: "origin-when-cross-origin",
    formatDetection: { telephone: false, date: true, address: false, email: false },
    publisher: "LoveVerse Editorial Team",
    creator: "LoveVerse",
    authors: [{ name: "LoveVerse Editorial Team", url: "https://myloveverse.com/about" }],
  };
}

export default async function MessagesCategoryPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();
  const start = (currentPage - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const messages = soulmate_messages.slice(start, end);
  const totalPages = Math.ceil(soulmate_messages.length / PAGE_SIZE);
  if (messages.length === 0) notFound();
  const seoSections = [{"heading":"Beautiful Soulmate Messages for Your True Love","text":"Express the unique bond you share with your soulmate through messages that honor your eternal connection. These texts celebrate finding your one true love."},{"heading":"Twin Flame Connection Messages","text":"Capture the intensity of your twin flame connection with messages that resonate on a spiritual level. These texts express the magnetic pull between destined lovers."},{"heading":"Soul Connection Texts That Transcend Words","text":"Some connections go beyond ordinary relationship. These soul connection messages express the deep knowing and understanding that defines true soulmate love."},{"heading":"Why Soulmate Messages Strengthen Eternal Bonds","text":"Soulmate messages validate the extraordinary nature of your connection. They celebrate the rarity and beauty of finding your destined partner."},{"heading":"LoveVerse Soulmate Message Collection Guide","text":"Our soulmate message collection features texts for your true love, twin flame, and kindred spirit. Find words that honor your eternal bond."}];
  const faqItems = [{"question":"What is a soulmate message?","answer":"A soulmate message expresses the unique, profound connection between two people destined to be together. It acknowledges the spiritual bond you share."},{"question":"How do I write a message for my soulmate?","answer":"Acknowledge how you recognized them, describe the depth of your connection, and express gratitude for finding your destined partner."},{"question":"What are twin flame texts?","answer":"Twin flame texts acknowledge the intense spiritual connection between twin flames, often describing the magnetic pull and soul recognition."},{"question":"How do I know if someone is my soulmate?","answer":"Signs include feeling an instant connection, understanding each other without words, and feeling complete when you are together."},{"question":"Can soulmate messages deepen connection?","answer":"Absolutely. Expressing the soulmate bond validates the unique connection and strengthens the spiritual dimension of your relationship."},{"question":"What is the difference between soulmate and twin flame?","answer":"Soulmates are compatible partners who share a deep bond while twin flames are believed to be the other half of your soul."},{"question":"How do I describe soulmate connection in words?","answer":"Describe how you feel complete with them, how you understand each other without speaking, and how your souls recognize each other."},{"question":"Are soulmate messages only for romantic partners?","answer":"While primarily romantic, soulmate messages can also honor the deep platonic connections that feel destined or fated."}];
  const internalLinks = [{"name":"Deep Love Messages","href":"/messages/deep-love-messages"},{"name":"Love Messages","href":"/messages/love-messages"},{"name":"Emotional Messages","href":"/messages/emotional-love-messages"},{"name":"Soulmate Quotes","href":"/quotes/soulmate-quotes"},{"name":"Twin Flame Quotes","href":"/quotes/soulmate-quotes"},{"name":"Romantic Messages","href":"/messages/romantic-messages"}];
  const peopleAlsoSearch = [{"name":"Soulmate Quotes","href":"/quotes/soulmate-quotes"},{"name":"Twin Flame Signs","href":"/love-tools/soulmate-calculator"},{"name":"Deep Love Messages","href":"/messages/deep-love-messages"},{"name":"Love Letters","href":"/love-letters"},{"name":"Soulmate Stories","href":"/love-stories/soulmate-stories"},{"name":"Soulmate Test","href":"/love-tools/soulmate-calculator"},{"name":"Twin Flame Quotes","href":"/quotes/soulmate-quotes"},{"name":"Soulmate Connection","href":"/love-tools/soulmate-calculator"}];
  const aeoContent = {"aiSummary":"LoveVerse's Soulmate Messages collection features over 500 texts celebrating the unique bond between destined partners. From twin flame connections to eternal soul love.","quickAnswer":"Soulmate messages express the profound connection between two people destined to be together. Acknowledge your soul recognition and eternal bond.","keyTakeaways":["Soulmate messages honor the spiritual dimension of love","Twin flame texts capture intense magnetic connection","Express gratitude for finding your destined partner","Soul connection texts transcend ordinary relationship words","LoveVerse offers soulmate messages for every destined couple"],"voiceSearchAnswer":"LoveVerse has over 500 soulmate messages for your true love. Find twin flame texts, soul connection messages, and eternal love notes for your destined partner.","featuredSnippet":"Soulmate messages are heartfelt expressions that honor the unique spiritual connection between destined partners. They celebrate the recognition of a bond that feels fated and eternal."};
  const geoEntities = [{"entity":"soulmate","context":"Soulmate messages related to soulmate"},{"entity":"twin flame","context":"Soulmate messages related to twin flame"},{"entity":"soul","context":"Soulmate messages related to soul"},{"entity":"destiny","context":"Soulmate messages related to destiny"},{"entity":"love","context":"Soulmate messages related to love"},{"entity":"connection","context":"Soulmate messages related to connection"},{"entity":"eternal","context":"Soulmate messages related to eternal"},{"entity":"spiritual","context":"Soulmate messages related to spiritual"},{"entity":"fate","context":"Soulmate messages related to fate"},{"entity":"bond","context":"Soulmate messages related to bond"},{"entity":"kindred spirit","context":"Soulmate messages related to kindred spirit"}];
  const keywordCluster = ["soulmate messages","twin flame texts","soul connection messages","eternal love notes","soulmate quotes","twin flame messages","soulmate texts for him","soulmate texts for her","soul connection texts","kindred spirit messages","soulmate love letters","LoveVerse soulmate messages"];
  return (
    <>
      {/* WebPage Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "Soulmate Messages", description: "Discover 500+ soulmate messages, twin flame texts and eternal love notes for your one true love.", url: "https://myloveverse.com/messages/soulmate-messages/" + page, inLanguage: "en-US", isPartOf: { "@type": "WebSite", name: "LoveVerse", url: "https://myloveverse.com" } }) }} />
      {/* Organization Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "LoveVerse", url: "https://myloveverse.com", logo: "https://myloveverse.com/logo.png", description: "Premium relationship messages, love quotes and romantic content for couples.", sameAs: [] }) }} />
      {/* Speakable Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "Soulmate Messages", speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", ".speakable"] }, url: "https://myloveverse.com/messages/soulmate-messages/" + page }) }} />
      {/* CollectionPage Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Soulmate Messages", description: "Discover 500+ soulmate messages, twin flame texts and eternal love notes for your one true love.", url: "https://myloveverse.com/messages/soulmate-messages/" + page, publisher: { "@type": "Organization", name: "LoveVerse", url: "https://myloveverse.com" }, about: { "@type": "Thing", name: "Soulmate Messages", description: "Discover 500+ soulmate messages, twin flame texts and eternal love notes for your one true love." } }) }} />
      {/* Breadcrumb Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" }, { "@type": "ListItem", position: 2, name: "Messages", item: "https://myloveverse.com/messages" }, { "@type": "ListItem", position: 3, name: "Soulmate Messages", item: "https://myloveverse.com/messages/soulmate-messages/" + page } ] }) }} />
      {/* FAQ Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{"question":"What is a soulmate message?","answer":"A soulmate message expresses the unique, profound connection between two people destined to be together. It acknowledges the spiritual bond you share."},{"question":"How do I write a message for my soulmate?","answer":"Acknowledge how you recognized them, describe the depth of your connection, and express gratitude for finding your destined partner."},{"question":"What are twin flame texts?","answer":"Twin flame texts acknowledge the intense spiritual connection between twin flames, often describing the magnetic pull and soul recognition."},{"question":"How do I know if someone is my soulmate?","answer":"Signs include feeling an instant connection, understanding each other without words, and feeling complete when you are together."},{"question":"Can soulmate messages deepen connection?","answer":"Absolutely. Expressing the soulmate bond validates the unique connection and strengthens the spiritual dimension of your relationship."},{"question":"What is the difference between soulmate and twin flame?","answer":"Soulmates are compatible partners who share a deep bond while twin flames are believed to be the other half of your soul."},{"question":"How do I describe soulmate connection in words?","answer":"Describe how you feel complete with them, how you understand each other without speaking, and how your souls recognize each other."},{"question":"Are soulmate messages only for romantic partners?","answer":"While primarily romantic, soulmate messages can also honor the deep platonic connections that feel destined or fated."}].map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }) }} />
      {/* ItemList Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", url: "https://myloveverse.com/messages/soulmate-messages/" + page, itemListElement: messages.map((msg, index) => ({ "@type": "ListItem", position: index + 1, name: msg })) }) }} />
      {/* DefinedTermSet Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "DefinedTermSet", name: "Soulmate Keywords", description: "Semantic keyword cluster for soulmate messages", hasDefinedTerm: ["soulmate messages","twin flame texts","soul connection messages","eternal love notes","soulmate quotes","twin flame messages","soulmate texts for him","soulmate texts for her","soul connection texts","kindred spirit messages","soulmate love letters","LoveVerse soulmate messages"].map((kw) => ({ "@type": "DefinedTerm", name: kw, inDefinedTermSet: "Soulmate Keywords" })) }) }} />
      {/* ImageObject Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ImageObject", url: "https://myloveverse.com/og/soulmate-messages-og.jpg", width: 1200, height: 630, caption: "Soulmate Messages - LoveVerse", description: "Discover 500+ soulmate messages, twin flame texts and eternal love notes for your one true love." }) }} />
      {/* SearchAction Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", url: "https://myloveverse.com", potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: "https://myloveverse.com/search?q={search_term_string}" }, "query-input": "required name=search_term_string" } }) }} />
      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <MessageCollectionPage title="Soulmate Messages" description="Discover 500+ soulmate messages, twin flame texts and eternal love notes for your one true love." tag="Soulmates" messages={messages} currentPage={currentPage} totalPages={totalPages} routeBase="/messages/soulmate-messages" isFirstPage={currentPage === 1} seoSections={seoSections} faqItems={faqItems} internalLinks={internalLinks} peopleAlsoSearch={peopleAlsoSearch} aeoContent={aeoContent} geoEntities={geoEntities} keywordCluster={keywordCluster} categoryName="Soulmate" />
      </div>
    </>
  );
}
