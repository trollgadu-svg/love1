import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { marriageQuotes } from "../marriageQuotes";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {"1":"500+ Marriage Quotes for Couples | LoveVerse","2":"Forever Love Quotes for Married Couples | LoveVerse","3":"Heartfelt Wedding Anniversary Messages | LoveVerse","4":"Deep Marriage Quotes About Lasting Love | LoveVerse"};

const pageDescriptions: Record<number, string> = {"1":"Discover timeless marriage quotes, forever love sayings, wedding captions, emotional couple messages, and beautiful words that celebrate the sacred bond of marriage.","2":"Forever love quotes for married couples that honor commitment, celebrate partnership, and express the beautiful truth that true love only grows stronger with time.","3":"Heartfelt wedding anniversary messages that celebrate the milestones, the memories, and the deepening love that comes from a lifetime of choosing each other every single day.","4":"Deep marriage quotes about lasting love that explore the beauty of growing old together, the wisdom gained through years of partnership, and the sacred bond that holds two souls as one."};

const seoSections = [{"heading":"Beautiful Wedding Captions","text":"Beautiful wedding captions celebrate the joy and romance of your special day. These heartfelt words capture the magic of your wedding and express the depth of your commitment in a way that feels timeless and true."},{"heading":"Forever Love Sayings","text":"Forever love sayings honor the eternal bond of marriage and the beautiful commitment to a lifetime together. They speak to the promises made, the life built, and the love that grows deeper with every passing year."},{"heading":"Marriage Quotes About Commitment","text":"Marriage quotes about commitment celebrate the choice to love someone through every season of life. They honor the dedication, the growth, and the beautiful resilience of a love that refuses to give up."},{"heading":"Husband And Wife Quotes","text":"Husband and wife quotes capture the unique beauty of a married partnership. They celebrate the friendship, the romance, and the sacred bond between two people who have chosen to walk through life as one."},{"heading":"How Marriage Quotes Inspire Couples","text":"Marriage quotes inspire couples by reminding them of the beauty of their commitment. In challenging times, these words offer perspective, hope, and the reassurance that every marriage is a journey worth taking."},{"heading":"Using Marriage Quotes In Vows And Speeches","text":"Marriage quotes are perfect for wedding vows, anniversary speeches, and love letters. They add elegance and depth to your words, helping you express feelings that come straight from the heart."}];

const faqItems = [{"question":"What are the best marriage quotes?","answer":"The best marriage quotes are timeless, heartfelt, and reflect the beauty of a committed partnership. Choose quotes that honor your journey and celebrate the love you continue to build together."},{"question":"How do I express love through marriage quotes?","answer":"Express love through marriage quotes by choosing words that reflect your unique relationship. Whether it's gratitude, admiration, or playful affection, the right quote captures your feelings beautifully."},{"question":"What are romantic wedding captions?","answer":"Romantic wedding captions celebrate your special day with words that are as beautiful as your memories. They capture the joy, the tears, and the overwhelming love of your wedding celebration."},{"question":"Can marriage quotes strengthen a relationship?","answer":"Yes, sharing marriage quotes can strengthen a relationship by reminding couples of their commitment and the beauty of their bond. Meaningful words inspire appreciation and deepen emotional connection."},{"question":"What are forever together quotes?","answer":"Forever together quotes celebrate your commitment to a lifetime of love and partnership. They honor the vows you made and the beautiful future you continue to build hand in hand."},{"question":"How do I use marriage quotes in anniversary cards?","answer":"Use marriage quotes in anniversary cards to express your feelings with elegance and depth. Pair a meaningful quote with your own words to create a message that touches your partner's heart."},{"question":"What are short marriage captions for Instagram?","answer":"Short marriage captions for Instagram are perfect for sharing wedding photos or anniversary celebrations. They express your love in a concise, beautiful way that resonates with your followers."},{"question":"Are there quotes for husband and wife?","answer":"Yes, quotes for husband and wife celebrate the beautiful partnership of marriage. They honor the roles, the love, and the sacred bond between two people committed to a lifetime together."}];

export async function generateStaticParams() {
  const totalPages = Math.ceil(marriageQuotes.length / QUOTES_PER_PAGE);
  if (totalPages <= 0) return [{ page: "1" }];
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = marriageQuotes.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/marriage-quotes";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;
  const title = pageTitles[currentPage] ?? `Marriage Quotes - Page ${currentPage} | LoveVerse`;
  const description = pageDescriptions[currentPage] ?? `Discover beautiful marriage quotes, romantic messages, and heartfelt wishes. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: ["marriage quotes","forever love quotes","wedding captions","married couple quotes","romantic marriage sayings","husband and wife quotes","marriage captions","love and marriage quotes","wedding love quotes","timeless marriage sayings","commitment quotes","forever together quotes","marriage blessings"],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=630&fit=crop", width: 1200, height: 630, alt: "Marriage Quotes by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=630&fit=crop"] },
  };
}

export default async function QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = marriageQuotes.slice(start, end);
  const totalPages = Math.ceil(marriageQuotes.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/marriage-quotes";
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
          name: "500+ Marriage Quotes",
          description: "Discover timeless marriage quotes, forever love sayings, wedding captions, emotional couple messages, and beautiful words that celebrate the sacred bond of marriage.",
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
            { "@type": "ListItem", position: 3, name: "Marriage Quotes", item: pageUrl },
          ],
        }),
      }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="Marriage Quotes"
          description="Discover timeless marriage quotes, forever love sayings, wedding captions, emotional couple messages, and beautiful words that celebrate the sacred bond of marriage."
          tag="Marriage Romantic Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/marriage-quotes"
          isFirstPage={currentPage === 1}
          heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932094/jonathan-borba-kpfu1ZnaVBM-unsplash_x7qpa2.jpg"
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={["marriage quotes","forever love quotes","wedding captions","married couple quotes","romantic marriage sayings","husband and wife quotes","marriage captions","love and marriage quotes","wedding love quotes","timeless marriage sayings","commitment quotes","forever together quotes","marriage blessings"]}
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
