// src/app/messages/birthday-messages-for-girlfriend/[page]/page.tsx
import { Metadata } from "next";
import { buildPaginationCanonicalUrl } from "@/lib/seo-utils";
import { notFound } from "next/navigation";
import { MessageCollectionPage } from "@/components/messages/MessageCollectionPage";
import { birthday_messages_for_girlfriend } from "../birthday-messages-for-girlfriendMessages";
const PAGE_SIZE = 50;
const pageTitles: Record<number, string> = {
  "1": "Birthday Messages for Girlfriend: Romantic Wishes | LoveVerse",
};
const pageDescriptions: Record<number, string> = {
  "1": "Find 149 birthday messages for your girlfriend, from sweet texts to romantic wishes, plus ideas for making your note feel like yours.",
};
export async function generateStaticParams() {
  const totalPages = Math.ceil(birthday_messages_for_girlfriend.length / PAGE_SIZE);
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}
export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const basePath = "/messages/birthday-messages-for-girlfriend";
  const pageUrl = buildPaginationCanonicalUrl(basePath, currentPage);
  const title = pageTitles[currentPage] ?? "Birthday Girlfriend Messages Page " + currentPage + " | LoveVerse";
  const desc = pageDescriptions[currentPage] ?? "Browse more birthday girlfriend messages. Page " + currentPage + " of LoveVerse collection.";
  return {
    title,
    description: desc,
    keywords: [
      "birthday messages for girlfriend",
      "birthday message to my girlfriend",
      "happy birthday message to my girlfriend",
      "happy birthday to my girlfriend message",
      "birthday message for my girlfriend",
      "birthday messages to my girlfriend",
      "happy birthday messages for my girlfriend",
      "romantic birthday message for my girlfriend",
      "happy birthday wishes for girlfriend",
      "birthday wishes for girlfriend",
      "girlfriend birthday texts",
      "birthday quotes for girlfriend",
      "birthday love messages for her",
      "LoveVerse birthday girlfriend",
    ],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { title, description: desc, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://www.myloveverse.com/og/birthday-messages-for-girlfriend-og.jpg", width: 1200, height: 630, alt: "Birthday Messages for Girlfriend" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description: desc, images: ["https://www.myloveverse.com/og/birthday-messages-for-girlfriend-og.jpg"] },
    metadataBase: new URL("https://www.myloveverse.com"), applicationName: "LoveVerse", category: "birthday girlfriend",
    referrer: "origin-when-cross-origin", formatDetection: { telephone: false, date: true, address: false, email: false },
    publisher: "LoveVerse Editorial Team", creator: "LoveVerse", authors: [{ name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/about" }],
  };
}
export default async function MessagesCategoryPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (!Number.isInteger(currentPage) || currentPage < 1) notFound();
  const start = (currentPage - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const messages = birthday_messages_for_girlfriend.slice(start, end);
  const totalPages = Math.ceil(birthday_messages_for_girlfriend.length / PAGE_SIZE);
  if (messages.length === 0) notFound();
  const seoSections = [{"heading":"Romantic Birthday Messages for Your Girlfriend","text":"Make your girlfriend's birthday magical with romantic messages that celebrate her and your love. These texts show her how deeply you care."},{"heading":"Sweet Birthday Wishes for Her","text":"Send sweet birthday wishes that make your girlfriend feel adored and cherished. Each message is designed to bring a smile to her face."},{"heading":"Girlfriend Birthday Texts from the Heart","text":"Express your love on her special day with heartfelt birthday texts. These messages combine celebration with genuine emotion."},{"heading":"Why Birthday Messages Strengthen Your Bond","text":"Thoughtful birthday messages show your girlfriend she is valued and loved. They create beautiful memories and deepen your emotional connection."},{"heading":"LoveVerse Birthday Girlfriend Collection Guide","text":"Our girlfriend birthday collection features messages for every relationship stage. Find the perfect words to celebrate her special day."}];
  const introHeading = "Choose a Birthday Message That Feels Personal";
  const introText = ["Pick the format first: a short birthday text for the morning, a longer note for a card, or a message you can read aloud. Choose a wish that sounds like your relationship, whether it is playful, romantic, or quietly thankful.","Add one memory from the past year and one thing you genuinely admire about her. If you are posting publicly, check that she enjoys public attention; a private message may mean more. Edit any borrowed wording until it sounds like something you would say."];
  const faqItems = [{"question":"What do I write in a birthday message for my girlfriend?","answer":"Express your love, compliment her, wish her happiness, and let her know how special she is to you."},{"question":"How do I make my girlfriend feel special on her birthday?","answer":"Combine a heartfelt message with thoughtful gestures. Make the entire day about celebrating her."},{"question":"What are romantic birthday texts for her?","answer":"Romantic birthday texts express love and admiration while celebrating her special day."},{"question":"Can birthday messages improve your relationship?","answer":"Absolutely. Thoughtful messages show you care and create cherished memories."},{"question":"What if I am not good with romantic words?","answer":"Keep it simple and sincere. Your genuine feelings are what matter most."},{"question":"Should I post a birthday tribute on social media?","answer":"If she appreciates public displays of affection, a sweet social media post can be wonderful."},{"question":"What are cute birthday texts for girlfriend?","answer":"Cute birthday texts are playful and sweet, mixing birthday wishes with affectionate words."},{"question":"How do I surprise my girlfriend on her birthday?","answer":"Combine a heartfelt message with a surprise party, gift, or romantic date."}];
  const internalLinks = [{"name":"Birthday Messages for Boyfriend","href":"/messages/birthday-messages-for-boyfriend"},{"name":"Birthday Messages for Wife","href":"/messages/birthday-messages-for-wife"},{"name":"Love Messages","href":"/messages/love-messages"},{"name":"Romantic Messages","href":"/messages/romantic-messages"},{"name":"Birthday Quotes","href":"/quotes/anniversary-quotes"},{"name":"Paragraphs for Girlfriend","href":"/messages/paragraphs-for-girlfriend"}];
  const peopleAlsoSearch = [{"name":"Birthday Messages for Boyfriend","href":"/messages/birthday-messages-for-boyfriend"},{"name":"Birthday Messages for Wife","href":"/messages/birthday-messages-for-wife"},{"name":"Love Messages","href":"/messages/love-messages"},{"name":"Birthday Quotes","href":"/quotes/anniversary-quotes"},{"name":"Romantic Messages","href":"/messages/romantic-messages"},{"name":"Gifts for Girlfriend","href":"/gifts/gifts-for-girlfriend"},{"name":"Date Ideas","href":"/date-ideas"},{"name":"Romantic Texts","href":"/messages/romantic-messages"}];
  const aeoContent = {"aiSummary":"LoveVerse's Birthday Messages for Girlfriend collection features over 500 romantic birthday wishes, sweet texts, and heartfelt messages for her special day.","quickAnswer":"The best birthday messages for girlfriend express love, appreciation, and birthday joy. Make her feel adored. LoveVerse offers 149 birthday messages.","keyTakeaways":["Birthday messages create cherished memories","Personal touches make messages more meaningful","Combine words with thoughtful gestures","Celebrate her and your love together","LoveVerse offers birthday messages for every relationship style"],"voiceSearchAnswer":"LoveVerse has over 500 birthday messages for girlfriend. Find romantic birthday wishes, sweet texts, and heartfelt messages to make her special day unforgettable.","featuredSnippet":"Birthday messages for girlfriend are loving texts that celebrate her special day while expressing your love and devotion. The most meaningful ones combine birthday joy with genuine affection."};
  const geoEntities = [{"entity":"birthday","context":"Birthday Girlfriend messages related to birthday"},{"entity":"celebration","context":"Birthday Girlfriend messages related to celebration"},{"entity":"love","context":"Birthday Girlfriend messages related to love"},{"entity":"girlfriend","context":"Birthday Girlfriend messages related to girlfriend"},{"entity":"romance","context":"Birthday Girlfriend messages related to romance"},{"entity":"joy","context":"Birthday Girlfriend messages related to joy"},{"entity":"happiness","context":"Birthday Girlfriend messages related to happiness"},{"entity":"affection","context":"Birthday Girlfriend messages related to affection"},{"entity":"appreciation","context":"Birthday Girlfriend messages related to appreciation"},{"entity":"special","context":"Birthday Girlfriend messages related to special"},{"entity":"relationship","context":"Birthday Girlfriend messages related to relationship"}];
  const keywordCluster = ["birthday messages for girlfriend","birthday wishes for girlfriend","girlfriend birthday texts","happy birthday girlfriend","birthday love messages for her","birthday SMS for girlfriend","birthday captions for girlfriend","birthday quotes for girlfriend","girlfriend birthday paragraphs","LoveVerse birthday girlfriend"];
  const basePath = "/messages/birthday-messages-for-girlfriend";
  const pageUrl = buildPaginationCanonicalUrl(basePath, currentPage);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "Birthday Messages for Girlfriend", description: "Discover 149 birthday messages for girlfriend, romantic birthday wishes and sweet texts for her special day.", url: pageUrl, inLanguage: "en-US", isPartOf: { "@type": "WebSite", name: "LoveVerse", url: "https://www.myloveverse.com" } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com", logo: "https://www.myloveverse.com/logo.png", description: "Premium relationship messages, love quotes and romantic content for couples.", sameAs: [] }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "Birthday Messages for Girlfriend", speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", ".speakable"] }, url: pageUrl }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Birthday Messages for Girlfriend", description: "Discover 149 birthday messages for girlfriend, romantic birthday wishes and sweet texts for her special day.", url: pageUrl, publisher: { "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com" }, about: { "@type": "Thing", name: "Birthday Messages for Girlfriend", description: "Discover 149 birthday messages for girlfriend, romantic birthday wishes and sweet texts for her special day." } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" }, { "@type": "ListItem", position: 2, name: "Messages", item: "https://www.myloveverse.com/messages" }, { "@type": "ListItem", position: 3, name: "Birthday Messages for Girlfriend", item: pageUrl } ] }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{"question":"What do I write in a birthday message for my girlfriend?","answer":"Express your love, compliment her, wish her happiness, and let her know how special she is to you."},{"question":"How do I make my girlfriend feel special on her birthday?","answer":"Combine a heartfelt message with thoughtful gestures. Make the entire day about celebrating her."},{"question":"What are romantic birthday texts for her?","answer":"Romantic birthday texts express love and admiration while celebrating her special day."},{"question":"Can birthday messages improve your relationship?","answer":"Absolutely. Thoughtful messages show you care and create cherished memories."},{"question":"What if I am not good with romantic words?","answer":"Keep it simple and sincere. Your genuine feelings are what matter most."},{"question":"Should I post a birthday tribute on social media?","answer":"If she appreciates public displays of affection, a sweet social media post can be wonderful."},{"question":"What are cute birthday texts for girlfriend?","answer":"Cute birthday texts are playful and sweet, mixing birthday wishes with affectionate words."},{"question":"How do I surprise my girlfriend on her birthday?","answer":"Combine a heartfelt message with a surprise party, gift, or romantic date."}].map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", url: pageUrl, itemListElement: messages.map((msg, index) => ({ "@type": "ListItem", position: index + 1, name: msg })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "DefinedTermSet", name: "Birthday Girlfriend Keywords", description: "Semantic keyword cluster for birthday girlfriend messages", hasDefinedTerm: ["birthday messages for girlfriend","birthday wishes for girlfriend","girlfriend birthday texts","happy birthday girlfriend","birthday love messages for her","birthday SMS for girlfriend","birthday captions for girlfriend","birthday quotes for girlfriend","girlfriend birthday paragraphs","LoveVerse birthday girlfriend"].map((kw) => ({ "@type": "DefinedTerm", name: kw, inDefinedTermSet: "Birthday Girlfriend Keywords" })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ImageObject", url: "https://www.myloveverse.com/og/birthday-messages-for-girlfriend-og.jpg", width: 1200, height: 630, caption: "Birthday Messages for Girlfriend - LoveVerse", description: "Discover 149 birthday messages for girlfriend, romantic birthday wishes and sweet texts for her special day." }) }} />
      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <MessageCollectionPage
          title="Happy Birthday Message to My Girlfriend"
          description="Find the best happy birthday message to my girlfriend, romantic birthday wishes, and sweet birthday text ideas for her special day."
          tag="Girlfriend Love"
          messages={messages}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/messages/birthday-messages-for-girlfriend"
          isFirstPage={currentPage === 1}
          seoSections={seoSections}
          faqItems={faqItems}
          internalLinks={internalLinks}
          peopleAlsoSearch={peopleAlsoSearch}
          aeoContent={aeoContent}
          geoEntities={geoEntities}
          keywordCluster={keywordCluster}
          categoryName="Birthday Girlfriend" introHeading={introHeading} introText={introText}
        />
      </div>
    </>
  );
}
