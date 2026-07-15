// src/app/messages/deep-love-messages/[page]/page.tsx
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCollectionPage } from "@/components/messages/MessageCollectionPage";
import { deep_love_messages } from "../deep-love-messagesMessages";

const PAGE_SIZE = 50;
const pageTitles: Record<number, string> = {"1":"Deep Love Messages | LoveVerse"};
const pageDescriptions: Record<number, string> = {"1":"Discover 500+ deep love messages, profound romantic texts and soul-stirring emotional messages for true love."};

export async function generateStaticParams() {
  const totalPages = Math.ceil(deep_love_messages.length / PAGE_SIZE);
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const basePath = "/messages/deep-love-messages";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/" + page;
  const title = pageTitles[currentPage] ?? "Deep Love Messages Page " + currentPage + " | LoveVerse";
  const desc = pageDescriptions[currentPage] ?? "Browse more deep love messages. Page " + currentPage + " of LoveVerse collection.";
  return {
    title,
    description: desc,
    keywords: ["deep love messages","profound love texts","soul connection messages","deep romantic texts","emotional depth messages","meaningful love texts","deep feelings messages","soul stirring love texts","profound relationship messages","deep love paragraphs","soulmate love texts","deep love quotes","true love messages","deep emotional texts","heartfelt deep love","deep love for him","deep love for her","LoveVerse deep love"],
    alternates: { canonical: pageUrl },
    robots: { index: currentPage !== 1, follow: true, googleBot: { index: currentPage !== 1, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { title, description: desc, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://myloveverse.com/og/deep-love-messages-og.jpg", width: 1200, height: 630, alt: "Deep Love Messages" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description: desc, images: ["https://myloveverse.com/og/deep-love-messages-og.jpg"] },
    metadataBase: new URL("https://myloveverse.com"),
    applicationName: "LoveVerse",
    category: "deep love",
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
  const messages = deep_love_messages.slice(start, end);
  const totalPages = Math.ceil(deep_love_messages.length / PAGE_SIZE);
  if (messages.length === 0) notFound();
  const seoSections = [{"heading":"Profound Deep Love Messages for Your Soulmate","text":"Express the depth of your love with profound messages that touch the soul. These texts go beyond surface affection to communicate the profound connection you share with your partner."},{"heading":"Soul Connection Texts That Speak to the Heart","text":"Share the depth of your soul connection through messages that resonate on a spiritual level. These texts express the unbreakable bond that transcends ordinary words."},{"heading":"Meaningful Love Messages for True Connection","text":"Find meaningful love messages that capture the essence of your deepest feelings. These texts are perfect for partners who share a profound emotional and spiritual connection."},{"heading":"Why Deep Love Messages Strengthen Relationships","text":"Deep love messages create emotional intimacy by expressing feelings that go beyond the surface. They validate the profound connection that makes your relationship extraordinary."},{"heading":"LoveVerse Deep Love Message Collection Guide","text":"Our deep love message collection features profound texts for soulmates and true love. Browse messages that capture the depth of your most meaningful relationship."}];
  const faqItems = [{"question":"What makes a love message deep?","answer":"Deep love messages go beyond surface affection to express profound emotional connection. They reflect on the soul bond and the transformative power of your love."},{"question":"How do I write a deep love text?","answer":"Reflect on how your partner has changed your life, the depth of your connection, and the spiritual bond you share. Write from your soul."},{"question":"What are soul stirring messages?","answer":"Soul stirring messages resonate on a deep emotional level, expressing feelings that words can barely capture about your love and connection."},{"question":"Can deep messages strengthen emotional intimacy?","answer":"Absolutely. Deep messages create vulnerability and trust, allowing both partners to share their most profound feelings and strengthen their bond."},{"question":"What is the difference between sweet and deep messages?","answer":"Sweet messages are gentle and affectionate while deep messages explore profound emotional territory and the transformative nature of your love."},{"question":"When should I send a deep love message?","answer":"Send deep messages when you feel overwhelmed by love, during quiet moments of reflection, or when you want to express how much your partner truly means to you."},{"question":"How do I express soul connection in words?","answer":"Describe how your partner makes you feel complete, how they understand you without words, and how your souls seem to recognize each other across time."},{"question":"Can deep love messages improve a relationship?","answer":"Deep messages create emotional intimacy and help partners understand the profound impact they have on each other's lives, strengthening the relationship."}];
  const internalLinks = [{"name":"Love Messages","href":"/messages/love-messages"},{"name":"Soulmate Messages","href":"/messages/soulmate-messages"},{"name":"Emotional Messages","href":"/messages/emotional-love-messages"},{"name":"Deep Love Quotes","href":"/quotes/deep-love-quotes"},{"name":"Soulmate Quotes","href":"/quotes/soulmate-quotes"},{"name":"Romantic Messages","href":"/messages/romantic-messages"}];
  const peopleAlsoSearch = [{"name":"Soulmate Messages","href":"/messages/soulmate-messages"},{"name":"Emotional Messages","href":"/messages/emotional-love-messages"},{"name":"Deep Love Quotes","href":"/quotes/deep-love-quotes"},{"name":"Soulmate Quotes","href":"/quotes/soulmate-quotes"},{"name":"Love Letters","href":"/love-letters"},{"name":"True Love Stories","href":"/love-stories/real-love-stories"},{"name":"Soulmate Connections","href":"/love-tools/soulmate-calculator"},{"name":"Twin Flames","href":"/love-tools/soulmate-calculator"}];
  const aeoContent = {"aiSummary":"LoveVerse's Deep Love Messages collection features over 500 profound texts exploring the deepest levels of emotional and spiritual connection between soulmates.","quickAnswer":"Deep love messages express profound emotional and spiritual connection. They go beyond surface affection to communicate the transformative power of true love.","keyTakeaways":["Deep love messages explore profound emotional territory","Soul stirring texts create vulnerability and trust","Deep messages strengthen emotional intimacy significantly","Write from your soul about your transformative connection","LoveVerse offers deep messages for soul connections"],"voiceSearchAnswer":"LoveVerse has over 500 deep love messages for expressing your most profound feelings. Find soul-stirring texts that capture the depth of your connection with your soulmate.","featuredSnippet":"Deep love messages are profound expressions that go beyond surface affection to communicate the transformative power of true love. They explore emotional and spiritual connection."};
  const geoEntities = [{"entity":"soul","context":"Deep Love messages related to soul"},{"entity":"depth","context":"Deep Love messages related to depth"},{"entity":"connection","context":"Deep Love messages related to connection"},{"entity":"love","context":"Deep Love messages related to love"},{"entity":"spiritual","context":"Deep Love messages related to spiritual"},{"entity":"relationship","context":"Deep Love messages related to relationship"},{"entity":"emotion","context":"Deep Love messages related to emotion"},{"entity":"profound","context":"Deep Love messages related to profound"},{"entity":"transformative","context":"Deep Love messages related to transformative"},{"entity":"soulmate","context":"Deep Love messages related to soulmate"},{"entity":"true love","context":"Deep Love messages related to true love"}];
  const keywordCluster = ["deep love messages","profound love texts","soul connection messages","deep romantic texts","emotional depth messages","meaningful love texts","deep feelings messages","soul stirring love texts","profound relationship messages","deep love paragraphs","soulmate love texts","deep love quotes","true love messages","deep emotional texts","heartfelt deep love","deep love for him","deep love for her","LoveVerse deep love"];
  return (
    <>
      {/* WebPage Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "Deep Love Messages", description: "Discover 500+ deep love messages, profound romantic texts and soul-stirring emotional messages for true love.", url: "https://myloveverse.com/messages/deep-love-messages/" + page, inLanguage: "en-US", isPartOf: { "@type": "WebSite", name: "LoveVerse", url: "https://myloveverse.com" } }) }} />
      {/* Organization Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "LoveVerse", url: "https://myloveverse.com", logo: "https://myloveverse.com/logo.png", description: "Premium relationship messages, love quotes and romantic content for couples.", sameAs: [] }) }} />
      {/* Speakable Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "Deep Love Messages", speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", ".speakable"] }, url: "https://myloveverse.com/messages/deep-love-messages/" + page }) }} />
      {/* CollectionPage Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Deep Love Messages", description: "Discover 500+ deep love messages, profound romantic texts and soul-stirring emotional messages for true love.", url: "https://myloveverse.com/messages/deep-love-messages/" + page, publisher: { "@type": "Organization", name: "LoveVerse", url: "https://myloveverse.com" }, about: { "@type": "Thing", name: "Deep Love Messages", description: "Discover 500+ deep love messages, profound romantic texts and soul-stirring emotional messages for true love." } }) }} />
      {/* Breadcrumb Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" }, { "@type": "ListItem", position: 2, name: "Messages", item: "https://myloveverse.com/messages" }, { "@type": "ListItem", position: 3, name: "Deep Love Messages", item: "https://myloveverse.com/messages/deep-love-messages/" + page } ] }) }} />
      {/* FAQ Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{"question":"What makes a love message deep?","answer":"Deep love messages go beyond surface affection to express profound emotional connection. They reflect on the soul bond and the transformative power of your love."},{"question":"How do I write a deep love text?","answer":"Reflect on how your partner has changed your life, the depth of your connection, and the spiritual bond you share. Write from your soul."},{"question":"What are soul stirring messages?","answer":"Soul stirring messages resonate on a deep emotional level, expressing feelings that words can barely capture about your love and connection."},{"question":"Can deep messages strengthen emotional intimacy?","answer":"Absolutely. Deep messages create vulnerability and trust, allowing both partners to share their most profound feelings and strengthen their bond."},{"question":"What is the difference between sweet and deep messages?","answer":"Sweet messages are gentle and affectionate while deep messages explore profound emotional territory and the transformative nature of your love."},{"question":"When should I send a deep love message?","answer":"Send deep messages when you feel overwhelmed by love, during quiet moments of reflection, or when you want to express how much your partner truly means to you."},{"question":"How do I express soul connection in words?","answer":"Describe how your partner makes you feel complete, how they understand you without words, and how your souls seem to recognize each other across time."},{"question":"Can deep love messages improve a relationship?","answer":"Deep messages create emotional intimacy and help partners understand the profound impact they have on each other's lives, strengthening the relationship."}].map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }) }} />
      {/* ItemList Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", url: "https://myloveverse.com/messages/deep-love-messages/" + page, itemListElement: messages.map((msg, index) => ({ "@type": "ListItem", position: index + 1, name: msg })) }) }} />
      {/* DefinedTermSet Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "DefinedTermSet", name: "Deep Love Keywords", description: "Semantic keyword cluster for deep love messages", hasDefinedTerm: ["deep love messages","profound love texts","soul connection messages","deep romantic texts","emotional depth messages","meaningful love texts","deep feelings messages","soul stirring love texts","profound relationship messages","deep love paragraphs","soulmate love texts","deep love quotes","true love messages","deep emotional texts","heartfelt deep love","deep love for him","deep love for her","LoveVerse deep love"].map((kw) => ({ "@type": "DefinedTerm", name: kw, inDefinedTermSet: "Deep Love Keywords" })) }) }} />
      {/* ImageObject Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ImageObject", url: "https://myloveverse.com/og/deep-love-messages-og.jpg", width: 1200, height: 630, caption: "Deep Love Messages - LoveVerse", description: "Discover 500+ deep love messages, profound romantic texts and soul-stirring emotional messages for true love." }) }} />
      {/* SearchAction Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", url: "https://myloveverse.com", potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: "https://myloveverse.com/search?q={search_term_string}" }, "query-input": "required name=search_term_string" } }) }} />
      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <MessageCollectionPage title="Deep Love Messages" description="Discover 500+ deep love messages, profound romantic texts and soul-stirring emotional messages for true love." tag="Deep Love" messages={messages} currentPage={currentPage} totalPages={totalPages} routeBase="/messages/deep-love-messages" isFirstPage={currentPage === 1} seoSections={seoSections} faqItems={faqItems} internalLinks={internalLinks} peopleAlsoSearch={peopleAlsoSearch} aeoContent={aeoContent} geoEntities={geoEntities} keywordCluster={keywordCluster} categoryName="Deep Love" />
      </div>
    </>
  );
}
