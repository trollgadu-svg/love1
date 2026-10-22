import { Metadata } from "next";
import { buildPaginationCanonicalUrl } from "@/lib/seo-utils";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { iLoveYouQuotes } from "../iLoveYouQuotes";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {
  1: "I Love You Quotes | Romantic Love Quotes, Captions & Messages | LoveVerse",
  2: "I Love You Messages for Him & Her | Sweet Romantic Quotes | LoveVerse",
  3: "I Love You Captions & Love You Quotes for Your Partner | LoveVerse",
  4: "Best I Love You Quotes & Emotional Love Sayings | LoveVerse",
  5: "Short I Love You Quotes, Captions & Beautiful Love Messages | LoveVerse",
  6: "Sweet I Love You Quotes for Her & Him | Heartfelt Messages | LoveVerse",
  7: "Touching I Love You Quotes & Romantic Messages from the Heart | LoveVerse"
};

const pageDescriptions: Record<number, string> = {
  1: "Discover heartfelt i love you quotes, romantic love messages, and beautiful i love you captions to express your feelings in a genuine and meaningful way.",
  2: "Find sweet i love you messages for him and her with romantic love quotes and warm words that show exactly how much you care.",
  3: "Browse i love you captions, love you quotes, and short romantic lines that feel personal, sincere, and perfect for your partner.",
  4: "Explore emotional i love you quotes and love sayings that capture true love, deep affection, and the strongest feelings in your heart.",
  5: "Read short i love you quotes, sweet captions, and beautiful messages that say what your heart feels in a simple, heartfelt way.",
  6: "Share sweet i love you quotes for her and him with romantic lines that make your partner smile and feel deeply loved.",
  7: "Discover touching i love you quotes and romantic messages that express love, gratitude, and the joy of being with someone special."
};

export async function generateStaticParams() {
  const totalPages = Math.ceil(iLoveYouQuotes.length / QUOTES_PER_PAGE);
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = iLoveYouQuotes.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/i-love-you-quotes";
  const pageUrl = buildPaginationCanonicalUrl(basePath, currentPage);
  const title = pageTitles[currentPage] ?? `I Love You Quotes - Page ${currentPage} | LoveVerse`;
  const description = pageDescriptions[currentPage] ?? `Discover beautiful i love you quotes, romantic messages, and heartfelt wishes for couples. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: [
      "i love you quotes",
      "i love you caption",
      "i love you captions",
      "love you quotes",
      "love you caption",
      "i love you messages",
      "i love you sayings",
      "romantic quotes",
      "sweet love quotes",
      "short i love you quotes",
      "i love you quotes for him",
      "i love you quotes for her",
      "love quotes for him",
      "love quotes for her",
      "romantic messages"
    ],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: "LoveVerse",
      images: [{ url: "https://www.myloveverse.com/images/i-love-you-og.jpg", width: 1200, height: 630, alt: "I Love You Quotes by LoveVerse" }],
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://www.myloveverse.com/images/i-love-you-og.jpg"],
    },
  };
}

export default async function ILoveYouQuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (!Number.isInteger(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = iLoveYouQuotes.slice(start, end);
  const totalPages = Math.ceil(iLoveYouQuotes.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/i-love-you-quotes";
  const pageUrl = buildPaginationCanonicalUrl(basePath, currentPage);

  if (quotes.length === 0) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "I Love You Quotes",
          description: "Discover heartfelt I love you quotes, romantic love messages, emotional ways to express your feelings, and beautiful captions that say I love you in the most touching way.",
          url: pageUrl,
          publisher: { "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com" },
        }),
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
            { "@type": "ListItem", position: 2, name: "Quotes", item: "https://www.myloveverse.com/quotes" },
            { "@type": "ListItem", position: 3, name: "I Love You Quotes", item: pageUrl },
          ],
        }),
      }} />
      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="I Love You Quotes"
          description="Discover heartfelt i love you quotes, romantic i love you captions, love you quotes, and beautiful messages that express your feelings in the sweetest way."
          tag="Love Expression Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/i-love-you-quotes"
          isFirstPage={currentPage === 1}
          heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780933234/michael-fenton-0ZQ8vojHNuc-unsplash_yleymj.jpg"
        />
        <section className="relative max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-28 overflow-hidden">
          <div className="relative z-10 px-1">
            <div className="text-center max-w-6xl mx-auto mb-24">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 backdrop-blur border border-[#D4AF37]/20 shadow-sm text-[#6B7280] text-sm font-medium tracking-[0.15em] uppercase mb-8">
                ♡ More Romantic Collections
              </div>
              <h2 className="text-[32px] sm:text-[48px] md:text-[64px] lg:text-[78px] leading-[1] tracking-[-0.04em] font-serif text-[#1B1B1B] text-center">
                Explore More Love Quotes
              </h2>
              <p className="mt-6 text-[15px] sm:text-[18px] md:text-[22px] text-[#6B7280] leading-[1.8] max-w-6xl mx-auto font-light">
                Discover emotional soulmate messages, deep romantic feelings, heartfelt captions, forever-love sayings, and timeless words written for couples deeply in love.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {[{"title":"Cute Love Quotes","label":"Romantic Collection","href":"/quotes/cute-love-quotes","desc":"Romantic love quotes, emotional captions, relationship sayings, and beautiful words for couples deeply in love."},{"title":"Heart Touching Quotes","label":"Emotional Collection","href":"/quotes/heart-touching-love-quotes","desc":"Deep emotional love messages, soulmate feelings, forever-love words and heartfelt romantic quotes."},{"title":"Love Proposal Quotes","label":"Proposal Collection","href":"/quotes/love-proposal-quotes","desc":"Beautiful proposal quotes, romantic confession lines, and emotional words for unforgettable moments."},{"title":"Long Distance Quotes","label":"Distance Collection","href":"/quotes/long-distance-love-quotes","desc":"Emotional long-distance relationship quotes, missing-you captions and soulmate connection messages."},{"title":"Good Morning Quotes","label":"Morning Collection","href":"/quotes/good-morning-love-quotes","desc":"Sweet good morning love quotes, romantic sunrise wishes and heartfelt morning captions."},{"title":"Marriage Quotes","label":"Forever Collection","href":"/quotes/marriage-quotes","desc":"Timeless marriage quotes, forever-love sayings, wedding captions and emotional couple messages."}].map((item) => (
                <Link key={item.title} href={item.href} className="group relative rounded-[24px] sm:rounded-[32px] border border-white/40 bg-white/70 backdrop-blur-2xl p-6 sm:p-8 lg:p-10 h-full flex flex-col shadow-sm hover:shadow-lg transition-all duration-700 hover:-translate-y-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-[#FAF8F5] to-[#FAF8F5]/20 opacity-0 group-hover:opacity-100 transition duration-700" />
                  <div className="absolute inset-0 rounded-[38px] border border-[#D4AF37]/20 opacity-0 group-hover:opacity-100 transition duration-700" />
                  <div className="absolute -top-20 -right-20 w-52 h-52 bg-[#D4AF37]/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition duration-700" />
                  <div className="relative z-10 px-1">
                    <div className="inline-flex items-center rounded-full px-5 py-1.5 bg-white/80 backdrop-blur border border-[#D4AF37]/20 text-[#6B7280] text-[10px] sm:text-xs font-medium uppercase tracking-[0.15em] mb-5 ml-1">
                      {item.label}
                    </div>
                    <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] leading-[1.15] tracking-[-0.03em] font-serif text-[#1B1B1B] group-hover:text-[#D4AF37] transition">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.8] text-[#6B7280] flex-grow font-light">
                      {item.desc}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-[#D4AF37] font-medium text-sm sm:text-base group-hover:gap-4 transition-all duration-300">
                      Explore Collection
                      <span>→</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-20 rounded-[32px] border border-[#D4AF37]/10 bg-white/90 p-8 sm:p-10 lg:p-12 shadow-sm">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-10">
                  <p className="text-[#6B7280] uppercase tracking-[0.2em] text-xs font-medium mb-4">Discover More LoveVerse Sections</p>
                  <h3 className="text-3xl sm:text-4xl font-serif font-medium text-[#1B1B1B]">Explore other ways to celebrate love across the site</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {[{"title":"Proposal Ideas","href":"/proposal-ideas","desc":"Romantic proposal inspiration, surprise ideas, engagement plans and luxury proposal moments."},{"title":"Travel Destinations","href":"/travel","desc":"Romantic getaways, honeymoon guides, proposal destinations and unforgettable travel experiences."},{"title":"Love Stories","href":"/love-stories","desc":"True love stories, soulmate journeys, romantic memories and emotional relationship reads."},{"title":"Love Games","href":"/love-games","desc":"Couple quizzes, love challenges and playful activities to deepen your bond."}].map((item) => (
                    <Link key={item.title} href={item.href} className="group rounded-3xl border border-[#EDE8E2] bg-[#FAF8F5] p-6 hover:bg-white transition duration-300">
                      <h4 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] mb-3 group-hover:text-[#D4AF37] transition">{item.title}</h4>
                      <p className="text-sm sm:text-base leading-7 text-[#6B7280] font-light">{item.desc}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-[#D4AF37] font-medium">Visit {item.title}<span>→</span></span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}