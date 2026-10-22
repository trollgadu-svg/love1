import { Metadata } from "next";
import { buildPaginationCanonicalUrl } from "@/lib/seo-utils";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { quotesForHusband } from "../quotesForHusband";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {
  1: "Love Quotes for Husband | Romantic Husband Quotes, Captions & Messages | LoveVerse",
  2: "Love Quotes for Husband: Sweet Words for Him & Deep Appreciation | LoveVerse",
  3: "Husband Captions, Romantic Husband Quotes & Love Messages | LoveVerse",
  4: "Best Husband Quotes & Love Captions for Your Man | LoveVerse"
};

const pageDescriptions: Record<number, string> = {
  1: "Discover heartfelt love quotes for husband, romantic husband quotes, love captions for husband, and sweet words to make him feel loved and appreciated.",
  2: "Find beautiful love quotes for husband, heartfelt husband quotes, and deep love messages for the man who means the most to you.",
  3: "Browse husband captions, love quotes for husbands, and romantic husband quotes that celebrate your love, gratitude, and special bond.",
  4: "Explore emotional husband quotes, romantic husband messages, and love captions for husband that express gratitude, affection, and devotion."
};

const seoSections = [{"heading":"Romantic Quotes For Husband","text":"Find romantic quotes for husband that celebrate the man you love and the life you share together. These heartfelt messages express deep affection, gratitude, and the beautiful bond that makes your marriage special."},{"heading":"Appreciation Quotes For Husband","text":"Appreciation quotes for husband honor his love, his dedication, and the countless ways he makes your life better. Expressing gratitude strengthens your connection and reminds him how valued he truly is."},{"heading":"Anniversary Messages For Husband","text":"Anniversary messages for husband celebrate your journey together, the memories you've created, and the love that grows deeper with every passing year. These words honor your commitment and your beautiful future."},{"heading":"Deep Love Messages For Husband","text":"Deep love messages for husband reach beyond surface-level romance to touch the soul. They speak to the trust you've built, the challenges you've overcome, and the unbreakable bond you share as life partners."},{"heading":"Thank You Husband Quotes","text":"Thank you husband quotes express gratitude for his unwavering support, his strength during hard times, and the joy he brings to your everyday life. A simple thank you can mean the world to him."},{"heading":"Forever Together Quotes","text":"Forever together quotes celebrate your commitment to a lifetime of love. These expressions of lasting devotion honor your marriage vows and the beautiful future you continue to build hand in hand."}];

const faqItems = [{"question":"What are the best quotes for husband?","answer":"The best quotes for husband are heartfelt, sincere, and reflect your unique relationship. Choose quotes that celebrate his role in your life, express your love, and honor the bond you share."},{"question":"How do I express love to my husband through words?","answer":"Express love to your husband through words by choosing quotes that resonate with your journey together. Whether it's admiration for his strength or gratitude for his love, heartfelt words deepen your connection."},{"question":"What are romantic husband quotes for anniversary?","answer":"Romantic husband quotes for anniversary celebrate the years you've shared, the love that has deepened, and the future you anticipate together. They express deep appreciation and lasting commitment."},{"question":"Can husband quotes be used in greeting cards?","answer":"Absolutely. A well-chosen quote can make a greeting card more meaningful by capturing your feelings in beautiful words that resonate with your husband and honor your relationship."},{"question":"What makes a husband quote special?","answer":"The most special husband quotes combine emotional honesty with personal meaning. Quotes that reflect your unique journey and genuine feelings will touch his heart deeply."},{"question":"How can I make my husband feel appreciated with words?","answer":"Choose quotes that speak to his specific qualities—his strength, kindness, dedication, or sense of humor. Personalize the message to reflect what you admire most about him."},{"question":"Are there short quotes for husband?","answer":"Yes, short husband quotes are perfect for text messages, social media captions, or adding a loving touch to a surprise note. Even brief words can carry profound meaning."},{"question":"What are emotional quotes for husband from wife?","answer":"Emotional quotes for husband from wife express deep gratitude, admiration, and the profound love that grows through years of marriage. They honor his presence and your shared journey."}];

export async function generateStaticParams() {
  const totalPages = Math.ceil(quotesForHusband.length / QUOTES_PER_PAGE);
  if (totalPages <= 0) return [{ page: "1" }];
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = quotesForHusband.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/quotes-for-husband";
  const pageUrl = buildPaginationCanonicalUrl(basePath, currentPage);
  const title = pageTitles[currentPage] ?? `Quotes For Husband - Page ${currentPage} | LoveVerse`;
  const description = pageDescriptions[currentPage] ?? `Discover beautiful quotes for husband, romantic messages, and heartfelt wishes. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: [
      "quotes for husband",
      "love quotes for husband",
      "love quotes for husbands",
      "husband quotes",
      "husband caption",
      "love captions for husband",
      "captions for husband",
      "romantic quotes for husband",
      "romantic husband quotes",
      "best husband quotes",
      "love messages for husband",
      "husband love quotes",
      "quotes for my husband",
      "love quote for my husband",
      "wife to husband quotes",
      "appreciation quotes husband",
      "sweet quotes for my husband",
      "beautiful quotes for husband",
      "romantic caption for husband",
      "love quotes about your husband"
    ],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?w=1200&h=630&fit=crop", width: 1200, height: 630, alt: "Quotes For Husband by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?w=1200&h=630&fit=crop"] },
  };
}

export default async function QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (!Number.isInteger(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = quotesForHusband.slice(start, end);
  const totalPages = Math.ceil(quotesForHusband.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/quotes-for-husband";
  const pageUrl = buildPaginationCanonicalUrl(basePath, currentPage);

  if (quotes.length === 0) notFound();

  const relatedCollections = [{"title":"Anniversary Quotes","label":"Romantic Collection","href":"/quotes/anniversary-quotes","desc":"Celebrate relationship milestones, forever moments and romantic memories with the most beautiful anniversary quotes."},{"title":"Quotes For Wife","label":"Wife Collection","href":"/quotes/quotes-for-wife","desc":"Romantic quotes for wife, heartfelt love messages, and emotional husband to wife sayings."},{"title":"Cute Love Quotes","label":"Cute Collection","href":"/quotes/cute-love-quotes","desc":"Adorable cute love quotes, sweet couple messages, and romantic relationship captions."},{"title":"Heart Touching Quotes","label":"Emotional Collection","href":"/quotes/heart-touching-love-quotes","desc":"Deep emotional love messages, soulmate feelings, forever-love words and heartfelt romantic quotes."},{"title":"Love Proposal Quotes","label":"Proposal Collection","href":"/quotes/love-proposal-quotes","desc":"Beautiful proposal quotes, romantic confession lines, and emotional words for unforgettable moments."},{"title":"Long Distance Quotes","label":"Distance Collection","href":"/quotes/long-distance-love-quotes","desc":"Emotional long-distance relationship quotes, missing-you captions and soulmate connection messages."}];
  const siteLinks = [{"title":"Proposal Ideas","href":"/proposal-ideas","desc":"Romantic proposal inspiration, surprise ideas, engagement plans and luxury proposal moments."},{"title":"Travel Destinations","href":"/travel","desc":"Romantic getaways, honeymoon guides, proposal destinations and unforgettable travel experiences."},{"title":"Love Stories","href":"/love-stories","desc":"True love stories, soulmate journeys, romantic memories and emotional relationship reads."},{"title":"Love Games","href":"/love-games","desc":"Couple quizzes, love challenges and playful activities to deepen your bond."}];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "383 Quotes For Husband",
          description: "Discover heartfelt quotes for husband, love messages for your husband, romantic wife to husband sayings, appreciation quotes, and beautiful words to celebrate your marriage.",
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
            { "@type": "ListItem", position: 3, name: "Quotes For Husband", item: pageUrl },
          ],
        }),
      }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="Quotes For Husband"
          description="Discover heartfelt love quotes for husband, romantic husband quotes, love captions for husband, and sweet messages that celebrate your love and appreciation."
          tag="Husband Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/quotes-for-husband"
          isFirstPage={currentPage === 1}
          heroImage="https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?w=1200&h=500&fit=crop"
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={["quotes for husband","love quotes for husband","husband quotes","romantic quotes for husband","wife to husband quotes","appreciation quotes husband","heartfelt husband quotes","emotional husband messages","anniversary quotes for husband","love messages for husband","soulmate husband quotes","marriage quotes for husband"]}
        />

        {/* RELATED COLLECTIONS */}
        <section className="relative max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-28 overflow-hidden">
          <div className="relative z-10 px-1">
            {/* Section Header */}
            <div className="text-center max-w-6xl mx-auto mb-24">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 backdrop-blur border border-[#D4AF37]/20 shadow-sm text-[#6B7280] text-sm font-medium tracking-[0.15em] uppercase mb-8">
                ♡ More Romantic Collections
              </div>
              <h2 className="text-[32px] sm:text-[48px] md:text-[64px] lg:text-[78px] leading-[1] tracking-[-0.04em] font-serif text-[#1B1B1B] text-center">
                Explore More Love Quotes
              </h2>
              <p className="mt-6 text-[15px] sm:text-[18px] md:text-[22px] text-[#6B7280] leading-[1.8] max-w-6xl mx-auto font-light">
                Discover emotional soulmate messages, deep romantic feelings,
                heartfelt captions, forever-love sayings, and timeless words
                written for couples deeply in love.
              </p>
            </div>

            {/* Collection Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {relatedCollections.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group relative rounded-[24px] sm:rounded-[32px] border border-white/40 bg-white/70 backdrop-blur-2xl p-6 sm:p-8 lg:p-10 h-full flex flex-col shadow-sm hover:shadow-lg transition-all duration-700 hover:-translate-y-2"
                >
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

            {/* INTERNAL SITE LINKS */}
            <div className="mt-20 rounded-[32px] border border-[#D4AF37]/10 bg-white/90 p-8 sm:p-10 lg:p-12 shadow-sm">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-10">
                  <p className="text-[#6B7280] uppercase tracking-[0.2em] text-xs font-medium mb-4">
                    Discover More LoveVerse Sections
                  </p>
                  <h3 className="text-3xl sm:text-4xl font-serif font-medium text-[#1B1B1B]">
                    Explore other ways to celebrate love across the site
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {siteLinks.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="group rounded-3xl border border-[#EDE8E2] bg-[#FAF8F5] p-6 hover:bg-white transition duration-300"
                    >
                      <h4 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] mb-3 group-hover:text-[#D4AF37] transition">
                        {item.title}
                      </h4>
                      <p className="text-sm sm:text-base leading-7 text-[#6B7280] font-light">
                        {item.desc}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-[#D4AF37] font-medium">
                        Visit {item.title}
                        <span>→</span>
                      </span>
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
