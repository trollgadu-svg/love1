import { Metadata } from "next";
import { buildPaginationCanonicalUrl } from "@/lib/seo-utils";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { romanticLoveQuotes } from "../romanticLoveQuotes";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {
  1: "Romantic Love Quotes | Love & Romance Quotes for Couples | LoveVerse",
  2: "Romantic Love Quotes for Him & Her | Deep Love Sayings | LoveVerse",
  3: "Romantic Love Quotes for Couples | Soulmate Love Lines & Captions | LoveVerse",
  4: "Best Romantic Love Quotes & Love Sayings for Your Partner | LoveVerse",
};

const pageDescriptions: Record<number, string> = {
  1: "Discover heartfelt romantic love quotes, romantic love quotations, and sweet love and romantic quotes for couples who want to express true love beautifully.",
  2: "Find deep romantic love quotes, love romantic lines, and passionate messages that celebrate love, soulmates, and emotional connection.",
  3: "Explore romantic love quotes for couples, romantic relationship love quotes, and beautiful words for lovers who want to say how much they care.",
  4: "Read romantic love sayings, love quotes romantic, and heartfelt messages that capture passion, devotion, and the beauty of being in love.",
};

export async function generateStaticParams() {
  const totalPages = Math.ceil(romanticLoveQuotes.length / QUOTES_PER_PAGE);
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = romanticLoveQuotes.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/romantic-love-quotes";
  const pageUrl = buildPaginationCanonicalUrl(basePath, currentPage);
  const title = pageTitles[currentPage] ?? `Romantic Love Quotes - Page ${currentPage} | LoveVerse`;
  const description = pageDescriptions[currentPage] ?? `Discover beautiful romantic love quotes, heartfelt messages, and romantic wishes for couples. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: [
      "romantic love quotes",
      "romantic love quotation",
      "romantic love quotations",
      "love and romantic quotes",
      "romantic quotes for love",
      "love romantic quotes",
      "love quotes romantic",
      "romantic quotes love",
      "love quotes for couples",
      "romantic love quotes for couples",
      "couple romantic love quotes",
      "love quotes for my love",
      "romantic love sayings",
      "love romantic lines",
      "romantic relationship quotes",
      "romantic relationship love quotes",
      "sweet sayings for her",
      "love sayings for husband"
    ],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: "LoveVerse",
      images: [{ url: "https://www.myloveverse.com/images/romantic-og.jpg", width: 1200, height: 630, alt: "Romantic Love Quotes by LoveVerse" }],
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://www.myloveverse.com/images/romantic-og.jpg"],
    },
  };
}

export default async function RomanticLoveQuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (!Number.isInteger(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = romanticLoveQuotes.slice(start, end);
  const totalPages = Math.ceil(romanticLoveQuotes.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/romantic-love-quotes";
  const pageUrl = buildPaginationCanonicalUrl(basePath, currentPage);

  if (quotes.length === 0) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "276 Romantic Love Quotes",
          description: "Discover heartfelt romantic love quotes, soulmate messages, deep relationship captions, forever love sayings, and emotional wishes for couples deeply in love.",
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
            { "@type": "ListItem", position: 3, name: "Romantic Love Quotes", item: pageUrl },
          ],
        }),
      }} />
      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="Romantic Love Quotes"
          description="Discover heartfelt romantic love quotes, love and romantic quotes, romantic love quotations, and beautiful messages for couples deeply in love."
          tag="Romantic Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/romantic-love-quotes"
          isFirstPage={currentPage === 1}
          heroImage="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=500&fit=crop"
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
              {[{"title":"Anniversary Quotes","label":"Anniversary Collection","href":"/quotes/anniversary-quotes","desc":"Celebrate relationship milestones and forever moments with the most beautiful anniversary quotes for couples."},{"title":"Heart Touching Quotes","label":"Emotional Collection","href":"/quotes/heart-touching-love-quotes","desc":"Deep emotional love messages, soulmate feelings, forever-love words and heartfelt romantic quotes."},{"title":"Love Proposal Quotes","label":"Proposal Collection","href":"/quotes/love-proposal-quotes","desc":"Beautiful proposal quotes, romantic confession lines, and emotional words for unforgettable moments."},{"title":"Long Distance Quotes","label":"Distance Collection","href":"/quotes/long-distance-love-quotes","desc":"Emotional long-distance relationship quotes, missing-you captions and soulmate connection messages."},{"title":"Good Morning Quotes","label":"Morning Collection","href":"/quotes/good-morning-love-quotes","desc":"Sweet good morning love quotes, romantic sunrise wishes and heartfelt morning captions."},{"title":"Marriage Quotes","label":"Forever Collection","href":"/quotes/marriage-quotes","desc":"Timeless marriage quotes, forever-love sayings, wedding captions and emotional couple messages."}].map((item) => (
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