import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { goodMorningLoveQuotes } from "../goodMorningLoveQuotes";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {"1":"500+ Good Morning Love Quotes for Couples | LoveVerse","2":"Sweet Good Morning Messages for Him and Her | LoveVerse","3":"Romantic Sunrise Quotes to Start Your Day | LoveVerse","4":"Cute Morning Love Notes for Your Partner | LoveVerse"};

const pageDescriptions: Record<number, string> = {"1":"Discover sweet good morning love quotes, romantic wake-up messages, beautiful sunrise captions, emotional morning wishes, and heartfelt words to start your partner's day with love.","2":"Sweet good morning messages for him and her that make waking up feel magical. These romantic words fill the start of each day with warmth, affection, and the promise of love.","3":"Romantic sunrise quotes to start your day with intention and love. These beautiful messages pair perfectly with morning photos and express the joy of loving someone from the moment you wake.","4":"Cute morning love notes for your partner that surprise them with affection and make their day brighter from the very first moment they read your words."};

const seoSections = [{"heading":"Sweet Good Morning Messages","text":"Sweet good morning messages are the perfect way to let your partner know they are the first thought on your mind. These heartfelt words create a beautiful start to the day and fill their heart with love."},{"heading":"Romantic Wake Up Quotes","text":"Romantic wake up quotes transform an ordinary morning into a moment of connection. They express the joy of waking up to the thought of your loved one and the gratitude of having them in your life."},{"heading":"Beautiful Sunrise Captions","text":"Beautiful sunrise captions pair the magic of a new day with the warmth of love. These poetic words capture the promise of fresh beginnings and the blessing of sharing another day with someone special."},{"heading":"Heartfelt Morning Wishes For Couples","text":"Heartfelt morning wishes for couples strengthen your bond before the day even begins. A simple good morning message with love and intention sets a positive tone and reminds your partner they are cherished."},{"heading":"How Morning Messages Strengthen Relationships","text":"Morning messages strengthen relationships by creating a daily ritual of connection and affection. This simple habit keeps your bond strong, even on busy days, and reminds your partner they are a priority."},{"heading":"Morning Love Notes For Text Messages","text":"Morning love notes for text messages are quick, sweet, and incredibly meaningful. A few thoughtful words sent early in the day can make your partner feel loved, valued, and excited to start their morning."}];

const faqItems = [{"question":"What are the best good morning love quotes?","answer":"The best good morning love quotes are warm, sincere, and make your partner feel special. Choose quotes that express your love in a way that feels personal and genuine to your relationship."},{"question":"How do I send a romantic good morning text?","answer":"Send a romantic good morning text by combining a beautiful quote with a personal message. Mention something you love about them or look forward to sharing with them that day."},{"question":"What are sweet wake up messages for him?","answer":"Sweet wake up messages for him express your love in a way that makes him feel appreciated and desired. Keep them warm, genuine, and reflective of your unique connection."},{"question":"What are cute morning captions for Instagram?","answer":"Cute morning captions for Instagram pair beautifully with sunrise photos or couple pictures. They express the joy of a new day and the happiness of being in love."},{"question":"Can good morning quotes improve my relationship?","answer":"Yes, sending good morning quotes regularly creates a habit of daily affection that strengthens your emotional connection. Small consistent gestures of love have a powerful cumulative effect."},{"question":"What are romantic sunrise quotes?","answer":"Romantic sunrise quotes capture the beauty of a new day dawning and the blessing of sharing it with someone you love. They symbolize hope, fresh starts, and endless love."},{"question":"How do I make my partner feel special in the morning?","answer":"Make your partner feel special in the morning with a personalized message that shows you're thinking of them. Include a specific compliment or memory to make it uniquely meaningful."},{"question":"Are there short good morning wishes for couples?","answer":"Yes, short good morning wishes are perfect for busy mornings when you still want to express your love. Even a few heartfelt words can make a significant impact on your partner's day."}];

export async function generateStaticParams() {
  const totalPages = Math.ceil(goodMorningLoveQuotes.length / QUOTES_PER_PAGE);
  if (totalPages <= 0) return [{ page: "1" }];
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = goodMorningLoveQuotes.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/good-morning-love-quotes";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;
  const title = pageTitles[currentPage] ?? `Good Morning Love Quotes - Page ${currentPage} | LoveVerse`;
  const description = pageDescriptions[currentPage] ?? `Discover beautiful good morning love quotes, romantic messages, and heartfelt wishes. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: ["good morning love quotes","romantic morning quotes","sweet wake up messages","morning love captions","cute morning relationship quotes","good morning romantic sayings","heart touching morning messages","morning wishes for couples","sunrise love quotes","beautiful morning messages","morning love greetings","romantic wake up quotes"],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://myloveverse.com/images/good-morning-og.jpg", width: 1200, height: 630, alt: "Good Morning Love Quotes by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["https://myloveverse.com/images/good-morning-og.jpg"] },
  };
}

export default async function QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = goodMorningLoveQuotes.slice(start, end);
  const totalPages = Math.ceil(goodMorningLoveQuotes.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/good-morning-love-quotes";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;

  if (quotes.length === 0) notFound();

  const relatedCollections = [{"title":"Anniversary Quotes","label":"Romantic Collection","href":"/quotes/anniversary-quotes","desc":"Celebrate relationship milestones, forever moments and romantic memories with the most beautiful anniversary quotes."},{"title":"Quotes For Wife","label":"Wife Collection","href":"/quotes/quotes-for-wife","desc":"Romantic quotes for wife, heartfelt love messages, and emotional husband to wife sayings."},{"title":"Quotes For Husband","label":"Husband Collection","href":"/quotes/quotes-for-husband","desc":"Romantic quotes for husband, appreciation messages, and deep love words from wife to husband."},{"title":"Cute Love Quotes","label":"Cute Collection","href":"/quotes/cute-love-quotes","desc":"Adorable cute love quotes, sweet couple messages, and romantic relationship captions."},{"title":"Heart Touching Quotes","label":"Emotional Collection","href":"/quotes/heart-touching-love-quotes","desc":"Deep emotional love messages, soulmate feelings, forever-love words and heartfelt romantic quotes."},{"title":"Love Proposal Quotes","label":"Proposal Collection","href":"/quotes/love-proposal-quotes","desc":"Beautiful proposal quotes, romantic confession lines, and emotional words for unforgettable moments."}];
  const siteLinks = [{"title":"Proposal Ideas","href":"/proposal-ideas","desc":"Romantic proposal inspiration, surprise ideas, engagement plans and luxury proposal moments."},{"title":"Travel Destinations","href":"/travel","desc":"Romantic getaways, honeymoon guides, proposal destinations and unforgettable travel experiences."},{"title":"Love Stories","href":"/love-stories","desc":"True love stories, soulmate journeys, romantic memories and emotional relationship reads."},{"title":"Love Games","href":"/love-games","desc":"Couple quizzes, love challenges and playful activities to deepen your bond."}];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "500+ Good Morning Love Quotes",
          description: "Discover sweet good morning love quotes, romantic wake-up messages, beautiful sunrise captions, emotional morning wishes, and heartfelt words to start your partner's day with love.",
          url: pageUrl,
          publisher: { "@type": "Organization", name: "LoveVerse", url: "https://myloveverse.com" },
        }),
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" },
            { "@type": "ListItem", position: 2, name: "Quotes", item: "https://myloveverse.com/quotes" },
            { "@type": "ListItem", position: 3, name: "Good Morning Love Quotes", item: pageUrl },
          ],
        }),
      }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="Good Morning Love Quotes"
          description="Discover sweet good morning love quotes, romantic wake-up messages, beautiful sunrise captions, emotional morning wishes, and heartfelt words to start your partner's day with love."
          tag="Morning Romantic Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/good-morning-love-quotes"
          isFirstPage={currentPage === 1}
          heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780858392/quino-al-mBQIfKlvowM-unsplash_d7gfr9.jpg"
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={["good morning love quotes","romantic morning quotes","sweet wake up messages","morning love captions","cute morning relationship quotes","good morning romantic sayings","heart touching morning messages","morning wishes for couples","sunrise love quotes","beautiful morning messages","morning love greetings","romantic wake up quotes"]}
        />

        {/* RELATED COLLECTIONS */}
        <section className="relative max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-28 overflow-hidden">
          <div className="relative z-10 px-1">
            {/* Section Header */}
            <div className="text-center max-w-7xl mx-auto mb-24">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 backdrop-blur border border-[#D4AF37]/20 shadow-sm text-[#6B7280] text-sm font-medium tracking-[0.15em] uppercase mb-8">
                ♡ More Romantic Collections
              </div>
              <h2 className="text-[32px] sm:text-[48px] md:text-[64px] lg:text-[78px] leading-[1] tracking-[-0.04em] font-serif text-[#1B1B1B] text-center">
                Explore More Love Quotes
              </h2>
              <p className="mt-6 text-[15px] sm:text-[18px] md:text-[22px] text-[#6B7280] leading-[1.8] max-w-7xl mx-auto font-light">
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
              <div className="max-w-7xl mx-auto">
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
