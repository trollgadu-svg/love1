import { Metadata } from "next";
import { buildPaginationCanonicalUrl } from "@/lib/seo-utils";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { longDistanceLoveQuotes } from "../longDistanceLoveQuotes";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {
  1: "Long Distance Love Quotes | Romantic Distance Love Captions & Messages | LoveVerse",
  2: "Long Distance Love Quotes for Him & Her | Missing You Love Messages | LoveVerse",
  3: "Love Quotes Long Distance | Emotional Couple Quotes & Distance Captions | LoveVerse",
  4: "Best Long Distance Love Quotes & Distance Relationship Messages | LoveVerse"
};

const pageDescriptions: Record<number, string> = {
  1: "Discover heartfelt long distance love quotes, distance love captions, and emotional love messages for couples separated by miles but connected by love.",
  2: "Read romantic long distance love quotes and missing you messages that express hope, devotion, and the strength of love that survives distance.",
  3: "Find beautiful love quotes long distance, emotional couple quotes, and long distance relationship messages for every moment of missing each other.",
  4: "Explore long distance love quotes, love captions for couples, and deep messages that keep your bond strong even when miles are apart."
};

const seoSections = [{"heading":"Missing You Quotes","text":"Missing you quotes express the deep longing for someone who is far away but never far from your heart. These emotional words capture the bittersweet ache of loving someone across the miles."},{"heading":"Long Distance Relationship Quotes","text":"Long distance relationship quotes honor the unique strength required to love someone from afar. They celebrate the patience, trust, and unwavering commitment that make distance relationships truly special."},{"heading":"Love Across Distance","text":"Love across distance proves that true connection transcends physical separation. These beautiful words remind couples that the heart doesn't recognize miles and that real love grows stronger through every challenge."},{"heading":"Emotional Reunion Quotes","text":"Emotional reunion quotes celebrate that magical moment when distance disappears and two hearts come together again. They capture the joy, relief, and overwhelming love of finally being in each other's arms."},{"heading":"Forever Love Messages","text":"Forever love messages for distance couples declare that no amount of miles can diminish true love. They speak to the promise of a future together and the unshakeable bond that keeps hearts connected."},{"heading":"Distance Makes Love Stronger Quotes","text":"Distance makes love stronger quotes reassure couples that separation is temporary but your bond is permanent. These powerful words transform longing into hope and doubt into unwavering faith in your love."}];

const faqItems = [{"question":"What are the best long distance love quotes?","answer":"The best long distance love quotes are heartfelt, encouraging, and acknowledge the challenges while celebrating the strength of your bond. Choose quotes that resonate with your unique journey and give you hope."},{"question":"How do I express missing someone through quotes?","answer":"Express missing someone through quotes that capture the specific feelings you experience—the emptiness, the memories, and the anticipation of being together again. Honest words resonate most deeply."},{"question":"What are good morning quotes for long distance?","answer":"Good morning quotes for long distance relationships remind your partner they are the first thought on your mind. These sweet messages bridge the gap and start their day with love."},{"question":"Can long distance quotes help strengthen a relationship?","answer":"Yes, sharing meaningful long distance quotes can strengthen your bond by reminding both partners of their commitment, love, and the beautiful future they are building together despite the distance."},{"question":"What are emotional distance relationship captions?","answer":"Emotional distance relationship captions express the complex feelings of loving someone far away—the longing, the hope, the tears, and the joy of knowing your love is worth the wait."},{"question":"How do I survive a long distance relationship?","answer":"Surviving a long distance relationship requires trust, consistent communication, shared goals, and a positive mindset. Remind each other why the distance is worth it and plan for your future together."},{"question":"What are reunion quotes for long distance couples?","answer":"Reunion quotes for long distance couples celebrate that incredible moment when the waiting ends and you're finally together again. They capture the relief, joy, and overwhelming happiness of being reunited."},{"question":"Are there romantic night messages for distance couples?","answer":"Yes, romantic night messages for distance couples help end the day on a loving note. They express how much you miss them and look forward to the day when distance is just a memory."}];

export async function generateStaticParams() {
  const totalPages = Math.ceil(longDistanceLoveQuotes.length / QUOTES_PER_PAGE);
  if (totalPages <= 0) return [{ page: "1" }];
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = longDistanceLoveQuotes.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/long-distance-love-quotes";
  const pageUrl = buildPaginationCanonicalUrl(basePath, currentPage);
  const title = pageTitles[currentPage] ?? `Long Distance Love Quotes - Page ${currentPage} | LoveVerse`;
  const description = pageDescriptions[currentPage] ?? `Discover beautiful long distance love quotes, romantic messages, and heartfelt wishes. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: [
      "long distance love quotes",
      "love quotes long distance",
      "long distance love captions",
      "love quotes for long distance couples",
      "long distance relationship quotes",
      "distance couple quotes",
      "quotes for long distance couples",
      "long distance couple quotes",
      "missing you quotes",
      "love quote long distance",
      "emotional couple quotes",
      "love quotes in distance",
      "long distance true love quotes",
      "distance love quotes",
      "long distance anniversary quotes",
      "couple quotes long distance",
      "love quotes for her long distance",
      "long distance quotes for husband",
      "love messages for long distance relationship",
      "long distance relationship captions"
    ],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=1200&h=630&fit=crop", width: 1200, height: 630, alt: "Long Distance Love Quotes by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=1200&h=630&fit=crop"] },
  };
}

export default async function QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (!Number.isInteger(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = longDistanceLoveQuotes.slice(start, end);
  const totalPages = Math.ceil(longDistanceLoveQuotes.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/long-distance-love-quotes";
  const pageUrl = buildPaginationCanonicalUrl(basePath, currentPage);

  if (quotes.length === 0) notFound();

  const relatedCollections = [{"title":"Anniversary Quotes","label":"Romantic Collection","href":"/quotes/anniversary-quotes","desc":"Celebrate relationship milestones, forever moments and romantic memories with the most beautiful anniversary quotes."},{"title":"Quotes For Wife","label":"Wife Collection","href":"/quotes/quotes-for-wife","desc":"Romantic quotes for wife, heartfelt love messages, and emotional husband to wife sayings."},{"title":"Quotes For Husband","label":"Husband Collection","href":"/quotes/quotes-for-husband","desc":"Romantic quotes for husband, appreciation messages, and deep love words from wife to husband."},{"title":"Cute Love Quotes","label":"Cute Collection","href":"/quotes/cute-love-quotes","desc":"Adorable cute love quotes, sweet couple messages, and romantic relationship captions."},{"title":"Heart Touching Quotes","label":"Emotional Collection","href":"/quotes/heart-touching-love-quotes","desc":"Deep emotional love messages, soulmate feelings, forever-love words and heartfelt romantic quotes."},{"title":"Love Proposal Quotes","label":"Proposal Collection","href":"/quotes/love-proposal-quotes","desc":"Beautiful proposal quotes, romantic confession lines, and emotional words for unforgettable moments."}];
  const siteLinks = [{"title":"Proposal Ideas","href":"/proposal-ideas","desc":"Romantic proposal inspiration, surprise ideas, engagement plans and luxury proposal moments."},{"title":"Travel Destinations","href":"/travel","desc":"Romantic getaways, honeymoon guides, proposal destinations and unforgettable travel experiences."},{"title":"Love Stories","href":"/love-stories","desc":"True love stories, soulmate journeys, romantic memories and emotional relationship reads."},{"title":"Love Games","href":"/love-games","desc":"Couple quizzes, love challenges and playful activities to deepen your bond."}];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "500+ Long Distance Love Quotes",
          description: "Discover emotional long distance love quotes, missing you messages, distance relationship captions, forever love sayings, and romantic words for couples separated by miles.",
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
            { "@type": "ListItem", position: 3, name: "Long Distance Love Quotes", item: pageUrl },
          ],
        }),
      }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="Long Distance Love Quotes"
          description="Discover heartfelt long distance love quotes, emotional love messages, long distance love captions, and romantic words for couples missing each other across the miles."
          tag="Distance Romantic Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/long-distance-love-quotes"
          isFirstPage={currentPage === 1}
          heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781119763/nadine-e-ypyaaEf2ntM-unsplash_qtiqvi.jpg"
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={["long distance love quotes","long distance relationship quotes","missing you quotes","distance relationship captions","forever love quotes","love across distance","longing love messages","distance romance quotes","soulmate distance quotes","missing him quotes","emotional distance messages","love knows no distance"]}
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
