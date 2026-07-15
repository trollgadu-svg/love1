// src/app/messages/emotional-love-messages/[page]/page.tsx
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCollectionPage } from "@/components/messages/MessageCollectionPage";
import { emotional_love_messages } from "../emotional-love-messagesMessages";

const PAGE_SIZE = 50;
const pageTitles: Record<number, string> = {"1":"Emotional Love Messages | LoveVerse"};
const pageDescriptions: Record<number, string> = {"1":"Discover 500+ emotional love messages, soul-stirring romantic texts and heartfelt feelings that touch the deepest corners of the heart."};

export async function generateStaticParams() {
  const totalPages = Math.ceil(emotional_love_messages.length / PAGE_SIZE);
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const basePath = "/messages/emotional-love-messages";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/" + page;
  const title = pageTitles[currentPage] ?? "Emotional Messages Page " + currentPage + " | LoveVerse";
  const desc = pageDescriptions[currentPage] ?? "Browse more emotional messages. Page " + currentPage + " of LoveVerse collection.";
  return {
    title,
    description: desc,
    keywords: ["emotional love messages","heartfelt love texts","soul stirring messages","emotional romantic texts","deep feelings messages","touching love messages","heart touching texts","emotional love notes","crying love messages","LoveVerse emotional love"],
    alternates: { canonical: pageUrl },
    robots: { index: currentPage !== 1, follow: true, googleBot: { index: currentPage !== 1, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { title, description: desc, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://myloveverse.com/og/emotional-love-messages-og.jpg", width: 1200, height: 630, alt: "Emotional Love Messages" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description: desc, images: ["https://myloveverse.com/og/emotional-love-messages-og.jpg"] },
    metadataBase: new URL("https://myloveverse.com"),
    applicationName: "LoveVerse",
    category: "emotional",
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
  const messages = emotional_love_messages.slice(start, end);
  const totalPages = Math.ceil(emotional_love_messages.length / PAGE_SIZE);
  if (messages.length === 0) notFound();
  const seoSections = [{"heading":"Emotional Love Messages That Touch the Soul","text":"Connect on the deepest level with emotional love messages that reach the heart. These texts are crafted to evoke genuine emotion and create unforgettable moments."},{"heading":"Heartfelt Messages for When Words Matter Most","text":"Finding the right words during emotional moments can be challenging. These messages capture exactly what your heart wants to say when it matters most."},{"heading":"Crying Love Texts for Deep Connection","text":"Some love is so powerful it brings tears of joy. These emotional texts capture those overwhelming feelings of love and gratitude that words can barely express."},{"heading":"Vulnerability and Emotional Intimacy in Love","text":"True intimacy requires vulnerability. These emotional messages help you open your heart fully and share your deepest feelings with your partner."},{"heading":"LoveVerse Emotional Love Collection Guide","text":"Our emotional love collection features messages that touch the deepest parts of the heart. Find words for when you need to express love at its most profound."}];
  const faqItems = [{"question":"What is an emotional love message?","answer":"An emotional love message expresses deep feelings that come from the heart. It often makes both the writer and receiver feel deeply connected and moved."},{"question":"How do I write an emotional text?","answer":"Be vulnerable and honest. Share your deepest feelings without holding back. Let your heart guide your words without fear of being too emotional."},{"question":"What makes a love message heart touching?","answer":"Vulnerability, honesty, and specific emotional truths make messages heart touching. When the words come from a genuine place, they resonate deeply."},{"question":"Can emotional messages bring couples closer?","answer":"Absolutely. Emotional vulnerability creates deeper intimacy and trust. Sharing your deepest feelings strengthens the emotional foundation of your relationship."},{"question":"When should I send an emotional message?","answer":"Send emotional messages when you feel overwhelmed with love, during quiet reflective moments, or when you want to deepen your emotional connection."},{"question":"What if my partner is not emotional?","answer":"Even less emotional partners appreciate knowing how deeply they are loved. Your vulnerability can inspire them to open up more over time."},{"question":"How do I express feelings without being dramatic?","answer":"Be genuine and specific. Focus on your authentic emotions rather than trying to create drama. Simple honest words are often the most powerful."},{"question":"Can emotional texts help during hard times?","answer":"Emotional messages during difficult times remind your partner of your love and commitment. They provide comfort and reassurance when it is needed most."}];
  const internalLinks = [{"name":"Deep Love Messages","href":"/messages/deep-love-messages"},{"name":"Love Messages","href":"/messages/love-messages"},{"name":"Soulmate Messages","href":"/messages/soulmate-messages"},{"name":"Romantic Messages","href":"/messages/romantic-messages"},{"name":"Emotional Quotes","href":"/quotes/heart-touching-love-quotes"},{"name":"Heart Touching Quotes","href":"/quotes/heart-touching-love-quotes"}];
  const peopleAlsoSearch = [{"name":"Deep Love Messages","href":"/messages/deep-love-messages"},{"name":"Heart Touching Quotes","href":"/quotes/heart-touching-love-quotes"},{"name":"Love Letters","href":"/love-letters"},{"name":"Romantic Messages","href":"/messages/romantic-messages"},{"name":"Soulmate Messages","href":"/messages/soulmate-messages"},{"name":"Sad Love Quotes","href":"/quotes/sad-love-quotes"},{"name":"Crying Quotes","href":"/quotes/sad-love-quotes"},{"name":"True Love Stories","href":"/love-stories/real-love-stories"}];
  const aeoContent = {"aiSummary":"LoveVerse's Emotional Love Messages collection features over 500 soul-stirring texts that touch the deepest corners of the heart. Perfect for expressing your most profound feelings.","quickAnswer":"Emotional love messages come from a place of vulnerability and truth. Share your deepest feelings without holding back. LoveVerse offers 500+ emotional messages.","keyTakeaways":["Emotional messages create deeper intimacy and trust","Vulnerability strengthens emotional bonds","Simple honest words are often the most powerful","Emotional texts provide comfort during hard times","LoveVerse offers emotional messages for deep connection"],"voiceSearchAnswer":"LoveVerse has over 500 emotional love messages to help you express your deepest feelings. Find soul-stirring texts that touch the heart and create unforgettable moments.","featuredSnippet":"Emotional love messages are heartfelt expressions that come from a place of vulnerability and deep feeling. They create intimacy, trust, and connection between partners."};
  const geoEntities = [{"entity":"emotion","context":"Emotional messages related to emotion"},{"entity":"heart","context":"Emotional messages related to heart"},{"entity":"soul","context":"Emotional messages related to soul"},{"entity":"love","context":"Emotional messages related to love"},{"entity":"vulnerability","context":"Emotional messages related to vulnerability"},{"entity":"tears","context":"Emotional messages related to tears"},{"entity":"connection","context":"Emotional messages related to connection"},{"entity":"intimacy","context":"Emotional messages related to intimacy"},{"entity":"trust","context":"Emotional messages related to trust"},{"entity":"feelings","context":"Emotional messages related to feelings"},{"entity":"relationship","context":"Emotional messages related to relationship"}];
  const keywordCluster = ["emotional love messages","heartfelt love texts","soul stirring messages","emotional romantic texts","deep feelings messages","touching love messages","heart touching texts","emotional love notes","crying love messages","LoveVerse emotional love"];
  return (
    <>
      {/* WebPage Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "Emotional Love Messages", description: "Discover 500+ emotional love messages, soul-stirring romantic texts and heartfelt feelings that touch the deepest corners of the heart.", url: "https://myloveverse.com/messages/emotional-love-messages/" + page, inLanguage: "en-US", isPartOf: { "@type": "WebSite", name: "LoveVerse", url: "https://myloveverse.com" } }) }} />
      {/* Organization Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "LoveVerse", url: "https://myloveverse.com", logo: "https://myloveverse.com/logo.png", description: "Premium relationship messages, love quotes and romantic content for couples.", sameAs: [] }) }} />
      {/* Speakable Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "Emotional Love Messages", speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", ".speakable"] }, url: "https://myloveverse.com/messages/emotional-love-messages/" + page }) }} />
      {/* CollectionPage Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Emotional Love Messages", description: "Discover 500+ emotional love messages, soul-stirring romantic texts and heartfelt feelings that touch the deepest corners of the heart.", url: "https://myloveverse.com/messages/emotional-love-messages/" + page, publisher: { "@type": "Organization", name: "LoveVerse", url: "https://myloveverse.com" }, about: { "@type": "Thing", name: "Emotional Love Messages", description: "Discover 500+ emotional love messages, soul-stirring romantic texts and heartfelt feelings that touch the deepest corners of the heart." } }) }} />
      {/* Breadcrumb Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" }, { "@type": "ListItem", position: 2, name: "Messages", item: "https://myloveverse.com/messages" }, { "@type": "ListItem", position: 3, name: "Emotional Love Messages", item: "https://myloveverse.com/messages/emotional-love-messages/" + page } ] }) }} />
      {/* FAQ Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{"question":"What is an emotional love message?","answer":"An emotional love message expresses deep feelings that come from the heart. It often makes both the writer and receiver feel deeply connected and moved."},{"question":"How do I write an emotional text?","answer":"Be vulnerable and honest. Share your deepest feelings without holding back. Let your heart guide your words without fear of being too emotional."},{"question":"What makes a love message heart touching?","answer":"Vulnerability, honesty, and specific emotional truths make messages heart touching. When the words come from a genuine place, they resonate deeply."},{"question":"Can emotional messages bring couples closer?","answer":"Absolutely. Emotional vulnerability creates deeper intimacy and trust. Sharing your deepest feelings strengthens the emotional foundation of your relationship."},{"question":"When should I send an emotional message?","answer":"Send emotional messages when you feel overwhelmed with love, during quiet reflective moments, or when you want to deepen your emotional connection."},{"question":"What if my partner is not emotional?","answer":"Even less emotional partners appreciate knowing how deeply they are loved. Your vulnerability can inspire them to open up more over time."},{"question":"How do I express feelings without being dramatic?","answer":"Be genuine and specific. Focus on your authentic emotions rather than trying to create drama. Simple honest words are often the most powerful."},{"question":"Can emotional texts help during hard times?","answer":"Emotional messages during difficult times remind your partner of your love and commitment. They provide comfort and reassurance when it is needed most."}].map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }) }} />
      {/* ItemList Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", url: "https://myloveverse.com/messages/emotional-love-messages/" + page, itemListElement: messages.map((msg, index) => ({ "@type": "ListItem", position: index + 1, name: msg })) }) }} />
      {/* DefinedTermSet Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "DefinedTermSet", name: "Emotional Keywords", description: "Semantic keyword cluster for emotional messages", hasDefinedTerm: ["emotional love messages","heartfelt love texts","soul stirring messages","emotional romantic texts","deep feelings messages","touching love messages","heart touching texts","emotional love notes","crying love messages","LoveVerse emotional love"].map((kw) => ({ "@type": "DefinedTerm", name: kw, inDefinedTermSet: "Emotional Keywords" })) }) }} />
      {/* ImageObject Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ImageObject", url: "https://myloveverse.com/og/emotional-love-messages-og.jpg", width: 1200, height: 630, caption: "Emotional Love Messages - LoveVerse", description: "Discover 500+ emotional love messages, soul-stirring romantic texts and heartfelt feelings that touch the deepest corners of the heart." }) }} />
      {/* SearchAction Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", url: "https://myloveverse.com", potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: "https://myloveverse.com/search?q={search_term_string}" }, "query-input": "required name=search_term_string" } }) }} />
      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <MessageCollectionPage title="Emotional Love Messages" description="Discover 500+ emotional love messages, soul-stirring romantic texts and heartfelt feelings that touch the deepest corners of the heart." tag="Emotional" messages={messages} currentPage={currentPage} totalPages={totalPages} routeBase="/messages/emotional-love-messages" isFirstPage={currentPage === 1} seoSections={seoSections} faqItems={faqItems} internalLinks={internalLinks} peopleAlsoSearch={peopleAlsoSearch} aeoContent={aeoContent} geoEntities={geoEntities} keywordCluster={keywordCluster} categoryName="Emotional" />
      </div>
    </>
  );
}
