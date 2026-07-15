// src/app/messages/i-love-you-messages/[page]/page.tsx
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCollectionPage } from "@/components/messages/MessageCollectionPage";
import { i_love_you_messages } from "../i-love-you-messagesMessages";

const PAGE_SIZE = 50;
const pageTitles: Record<number, string> = {"1":"I Love You Messages | LoveVerse"};
const pageDescriptions: Record<number, string> = {"1":"Discover 500+ I love you messages, romantic love confessions and heartfelt ways to express your love in beautiful words."};

export async function generateStaticParams() {
  const totalPages = Math.ceil(i_love_you_messages.length / PAGE_SIZE);
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const basePath = "/messages/i-love-you-messages";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/" + page;
  const title = pageTitles[currentPage] ?? "I Love You Messages Page " + currentPage + " | LoveVerse";
  const desc = pageDescriptions[currentPage] ?? "Browse more i love you messages. Page " + currentPage + " of LoveVerse collection.";
  return {
    title,
    description: desc,
    keywords: ["i love you messages","love confessions","i love you texts","ways to say i love you","romantic i love you messages","i love you quotes","i love you paragraphs","i love you notes","saying i love you","i love you for him","i love you for her","i love you captions","creative i love you","i love you status","i love you SMS","LoveVerse i love you messages","i love you more","i love you always","i love you forever"],
    alternates: { canonical: pageUrl },
    robots: { index: currentPage !== 1, follow: true, googleBot: { index: currentPage !== 1, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { title, description: desc, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://myloveverse.com/og/i-love-you-messages-og.jpg", width: 1200, height: 630, alt: "I Love You Messages" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description: desc, images: ["https://myloveverse.com/og/i-love-you-messages-og.jpg"] },
    metadataBase: new URL("https://myloveverse.com"),
    applicationName: "LoveVerse",
    category: "i love you",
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
  const messages = i_love_you_messages.slice(start, end);
  const totalPages = Math.ceil(i_love_you_messages.length / PAGE_SIZE);
  if (messages.length === 0) notFound();
  const seoSections = [{"heading":"Beautiful I Love You Messages for Your Partner","text":"Express your love with beautiful I love you messages that go beyond three simple words. These texts capture the depth and sincerity of your feelings in ways that touch the heart."},{"heading":"Creative Ways to Say I Love You Through Text","text":"Discover creative and heartfelt ways to say I love you that keep your relationship fresh and exciting. Each message expresses your love in a unique and meaningful way."},{"heading":"Romantic Love Confessions for Every Moment","text":"Whether it is your first I love you or your thousandth, these romantic confessions help you express your feelings with sincerity and passion every single time."},{"heading":"Why Saying I Love You Matters in Relationships","text":"Regular expressions of love reinforce your commitment and remind your partner of your deep feelings. Each I love you strengthens the foundation of your relationship."},{"heading":"LoveVerse I Love You Message Collection Guide","text":"Our I love you message collection features hundreds of heartfelt ways to express your love. Find perfect words for every relationship stage and occasion."}];
  const faqItems = [{"question":"What is the best way to say I love you?","answer":"The best way is from your heart, in your own words. Be genuine and specific about why you love them and what they mean to your life."},{"question":"How do I say I love you for the first time?","answer":"Choose a meaningful moment, speak from your heart, and let them know exactly how they make you feel. Sincerity matters more than perfect timing."},{"question":"What are creative I love you messages?","answer":"Creative messages express love in unique ways through metaphors, memories, or specific details about why you love your partner."},{"question":"How often should I say I love you?","answer":"Say it as often as you feel it. Regular expressions of love maintain emotional intimacy, but ensure each one feels genuine."},{"question":"Can saying I love you too much be a problem?","answer":"When genuine, you cannot say I love you too much. The key is sincerity and ensuring your actions match your words."},{"question":"What should I write after I love you?","answer":"Explain why you love them, what they add to your life, or how they make you feel. Details make I love you messages more meaningful."},{"question":"How do men like to hear I love you?","answer":"Men appreciate hearing I love you with sincerity and sometimes with actions that back up the words. Be direct and genuine."},{"question":"What if I struggle to say I love you?","answer":"Start with written messages. Text or write a note expressing your feelings. Writing can be easier than speaking for some people."}];
  const internalLinks = [{"name":"Love Messages","href":"/messages/love-messages"},{"name":"Romantic Messages","href":"/messages/romantic-messages"},{"name":"Deep Love Messages","href":"/messages/deep-love-messages"},{"name":"I Love You Quotes","href":"/quotes/i-love-you-quotes"},{"name":"Love Letters","href":"/love-letters"},{"name":"Soulmate Messages","href":"/messages/soulmate-messages"}];
  const peopleAlsoSearch = [{"name":"I Love You Quotes","href":"/quotes/i-love-you-quotes"},{"name":"Love Messages","href":"/messages/love-messages"},{"name":"Romantic Messages","href":"/messages/romantic-messages"},{"name":"Deep Love Messages","href":"/messages/deep-love-messages"},{"name":"Love Letters","href":"/love-letters"},{"name":"Proposal Messages","href":"/messages/proposal-messages"},{"name":"Valentine Messages","href":"/messages/valentine-messages"},{"name":"Anniversary Messages","href":"/messages/anniversary-messages"}];
  const aeoContent = {"aiSummary":"LoveVerse's I Love You Messages collection features over 500 heartfelt love confessions, creative ways to say I love you, and romantic texts for every relationship moment.","quickAnswer":"The best I love you messages are genuine and specific. Explain why you love them and what they mean to your life. LoveVerse offers 500+ I love you messages.","keyTakeaways":["Genuine I love you messages strengthen emotional bonds","Creative expressions keep the sentiment fresh","Specific details make each message more meaningful","Regular expressions of love maintain intimacy","LoveVerse offers I love you messages for every occasion"],"voiceSearchAnswer":"LoveVerse has over 500 I love you messages to help you express your feelings. Find romantic love confessions and creative ways to say I love you for your partner.","featuredSnippet":"I love you messages are heartfelt expressions of romantic affection that go beyond three simple words. The most meaningful I love you messages include specific reasons and genuine emotion."};
  const geoEntities = [{"entity":"love","context":"I Love You messages related to love"},{"entity":"confession","context":"I Love You messages related to confession"},{"entity":"romance","context":"I Love You messages related to romance"},{"entity":"relationship","context":"I Love You messages related to relationship"},{"entity":"affection","context":"I Love You messages related to affection"},{"entity":"emotion","context":"I Love You messages related to emotion"},{"entity":"connection","context":"I Love You messages related to connection"},{"entity":"devotion","context":"I Love You messages related to devotion"},{"entity":"commitment","context":"I Love You messages related to commitment"},{"entity":"passion","context":"I Love You messages related to passion"},{"entity":"sincerity","context":"I Love You messages related to sincerity"}];
  const keywordCluster = ["i love you messages","love confessions","i love you texts","ways to say i love you","romantic i love you messages","i love you quotes","i love you paragraphs","i love you notes","saying i love you","i love you for him","i love you for her","i love you captions","creative i love you","i love you status","i love you SMS","LoveVerse i love you messages","i love you more","i love you always","i love you forever"];
  return (
    <>
      {/* WebPage Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "I Love You Messages", description: "Discover 500+ I love you messages, romantic love confessions and heartfelt ways to express your love in beautiful words.", url: "https://myloveverse.com/messages/i-love-you-messages/" + page, inLanguage: "en-US", isPartOf: { "@type": "WebSite", name: "LoveVerse", url: "https://myloveverse.com" } }) }} />
      {/* Organization Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "LoveVerse", url: "https://myloveverse.com", logo: "https://myloveverse.com/logo.png", description: "Premium relationship messages, love quotes and romantic content for couples.", sameAs: [] }) }} />
      {/* Speakable Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "I Love You Messages", speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", ".speakable"] }, url: "https://myloveverse.com/messages/i-love-you-messages/" + page }) }} />
      {/* CollectionPage Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "I Love You Messages", description: "Discover 500+ I love you messages, romantic love confessions and heartfelt ways to express your love in beautiful words.", url: "https://myloveverse.com/messages/i-love-you-messages/" + page, publisher: { "@type": "Organization", name: "LoveVerse", url: "https://myloveverse.com" }, about: { "@type": "Thing", name: "I Love You Messages", description: "Discover 500+ I love you messages, romantic love confessions and heartfelt ways to express your love in beautiful words." } }) }} />
      {/* Breadcrumb Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" }, { "@type": "ListItem", position: 2, name: "Messages", item: "https://myloveverse.com/messages" }, { "@type": "ListItem", position: 3, name: "I Love You Messages", item: "https://myloveverse.com/messages/i-love-you-messages/" + page } ] }) }} />
      {/* FAQ Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{"question":"What is the best way to say I love you?","answer":"The best way is from your heart, in your own words. Be genuine and specific about why you love them and what they mean to your life."},{"question":"How do I say I love you for the first time?","answer":"Choose a meaningful moment, speak from your heart, and let them know exactly how they make you feel. Sincerity matters more than perfect timing."},{"question":"What are creative I love you messages?","answer":"Creative messages express love in unique ways through metaphors, memories, or specific details about why you love your partner."},{"question":"How often should I say I love you?","answer":"Say it as often as you feel it. Regular expressions of love maintain emotional intimacy, but ensure each one feels genuine."},{"question":"Can saying I love you too much be a problem?","answer":"When genuine, you cannot say I love you too much. The key is sincerity and ensuring your actions match your words."},{"question":"What should I write after I love you?","answer":"Explain why you love them, what they add to your life, or how they make you feel. Details make I love you messages more meaningful."},{"question":"How do men like to hear I love you?","answer":"Men appreciate hearing I love you with sincerity and sometimes with actions that back up the words. Be direct and genuine."},{"question":"What if I struggle to say I love you?","answer":"Start with written messages. Text or write a note expressing your feelings. Writing can be easier than speaking for some people."}].map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }) }} />
      {/* ItemList Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", url: "https://myloveverse.com/messages/i-love-you-messages/" + page, itemListElement: messages.map((msg, index) => ({ "@type": "ListItem", position: index + 1, name: msg })) }) }} />
      {/* DefinedTermSet Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "DefinedTermSet", name: "I Love You Keywords", description: "Semantic keyword cluster for i love you messages", hasDefinedTerm: ["i love you messages","love confessions","i love you texts","ways to say i love you","romantic i love you messages","i love you quotes","i love you paragraphs","i love you notes","saying i love you","i love you for him","i love you for her","i love you captions","creative i love you","i love you status","i love you SMS","LoveVerse i love you messages","i love you more","i love you always","i love you forever"].map((kw) => ({ "@type": "DefinedTerm", name: kw, inDefinedTermSet: "I Love You Keywords" })) }) }} />
      {/* ImageObject Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ImageObject", url: "https://myloveverse.com/og/i-love-you-messages-og.jpg", width: 1200, height: 630, caption: "I Love You Messages - LoveVerse", description: "Discover 500+ I love you messages, romantic love confessions and heartfelt ways to express your love in beautiful words." }) }} />
      {/* SearchAction Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", url: "https://myloveverse.com", potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: "https://myloveverse.com/search?q={search_term_string}" }, "query-input": "required name=search_term_string" } }) }} />
      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <MessageCollectionPage title="I Love You Messages" description="Discover 500+ I love you messages, romantic love confessions and heartfelt ways to express your love in beautiful words." tag="Love Expression" messages={messages} currentPage={currentPage} totalPages={totalPages} routeBase="/messages/i-love-you-messages" isFirstPage={currentPage === 1} seoSections={seoSections} faqItems={faqItems} internalLinks={internalLinks} peopleAlsoSearch={peopleAlsoSearch} aeoContent={aeoContent} geoEntities={geoEntities} keywordCluster={keywordCluster} categoryName="I Love You" />
      </div>
    </>
  );
}
