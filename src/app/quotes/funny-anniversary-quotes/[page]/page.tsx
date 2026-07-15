import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { funnyAnniversaryQuotes } from "../funnyAnniversaryQuotes";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {"1":"500+ Funny Anniversary Quotes for Couples | LoveVerse","2":"Hilarious Marriage Sayings for Him and Her | LoveVerse","3":"Witty Love Messages for Anniversaries | LoveVerse","4":"Playful Couple Captions for Celebration | LoveVerse"};

const pageDescriptions: Record<number, string> = {"1":"Discover funny anniversary quotes, hilarious marriage sayings, humorous couple captions, witty love messages, and playful anniversary wishes to make your partner smile and laugh.","2":"Hilarious marriage sayings that celebrate the joy of growing old together with humor, laughter, and the beautiful realization that your partner is still your favorite person to annoy.","3":"Witty love messages for anniversaries that prove romance and humor are the perfect couple. These clever words celebrate your bond with laughter and show that love is always better with a smile.","4":"Playful couple captions for celebration that capture the fun side of your relationship. Perfect for social media, these lighthearted words share your joy with the world."};

const seoSections = [{"heading":"Funny Marriage Quotes","text":"Funny marriage quotes celebrate the beautiful chaos of sharing your life with someone who knows all your quirks and loves you anyway. These humorous words capture the joy, laughter, and delightful imperfections of married life."},{"heading":"Hilarious Couple Captions","text":"Hilarious couple captions are perfect for sharing your fun side on social media. These witty phrases celebrate the inside jokes, the playful teasing, and the laughter that makes your relationship truly special."},{"heading":"Witty Anniversary Wishes","text":"Witty anniversary wishes prove that humor and romance go hand in hand. These clever messages make your partner smile while expressing your love in a refreshingly honest and entertaining way."},{"heading":"Playful Love Messages","text":"Playful love messages keep the spark alive by reminding your partner that love doesn't have to be serious all the time. A little humor goes a long way in creating a joyful and lasting relationship."},{"heading":"How Humor Strengthens Marriages","text":"Humor strengthens marriages by creating resilience, reducing conflict, and building a foundation of shared joy. Couples who laugh together navigate challenges more easily and enjoy a deeper, more fulfilling bond."},{"heading":"Using Funny Quotes In Anniversary Cards","text":"Funny quotes add a personal and joyful touch to anniversary cards. They show your partner that you don't take yourselves too seriously and that your love is filled with laughter as well as romance."}];

const faqItems = [{"question":"What are the best funny anniversary quotes?","answer":"The best funny anniversary quotes are witty, relatable, and capture the humorous side of long-term relationships. They celebrate the joy of growing old together with laughter and love."},{"question":"How do I use funny quotes for anniversary?","answer":"Use funny anniversary quotes in cards, social media posts, or as part of your anniversary speech. They add a lighthearted touch to your celebration and show your partner you can laugh together."},{"question":"What are hilarious marriage captions for Instagram?","answer":"Hilarious marriage captions for Instagram pair perfectly with fun couple photos. They share your joy with humor and let your followers see the playful side of your relationship."},{"question":"Can humor improve a marriage?","answer":"Yes, humor improves marriage by reducing stress, increasing connection, and creating positive shared experiences. Couples who laugh together tend to have stronger and more resilient relationships."},{"question":"What are witty anniversary wishes?","answer":"Witty anniversary wishes balance humor with heart. They acknowledge the challenges of marriage while celebrating the joy of facing them together with laughter and love."},{"question":"How do I write a funny anniversary message?","answer":"Write a funny anniversary message by reflecting on shared experiences, inside jokes, and the amusing realities of your life together. Keep it loving, lighthearted, and authentic to your relationship."},{"question":"What are playful couple quotes?","answer":"Playful couple quotes celebrate the fun, adventurous side of your relationship. They capture the laughter, the teasing, and the joy of having a partner who is also your best friend."},{"question":"Are there funny quotes for husband and wife?","answer":"Yes, funny quotes for husband and wife celebrate the humor found in everyday married life. From navigating chores to sharing space, these quotes find the laughter in every situation."}];

export async function generateStaticParams() {
  const totalPages = Math.ceil(funnyAnniversaryQuotes.length / QUOTES_PER_PAGE);
  if (totalPages <= 0) return [{ page: "1" }];
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = funnyAnniversaryQuotes.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/funny-anniversary-quotes";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;
  const title = pageTitles[currentPage] ?? `Funny Anniversary Quotes - Page ${currentPage} | LoveVerse`;
  const description = pageDescriptions[currentPage] ?? `Discover beautiful funny anniversary quotes, romantic messages, and heartfelt wishes. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: ["funny anniversary quotes","hilarious marriage sayings","humorous couple captions","witty anniversary messages","playful love quotes","funny marriage quotes","anniversary jokes","funny couple captions","silly love sayings","comedy relationship quotes","funny husband wife quotes","anniversary humor"],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200&h=630&fit=crop", width: 1200, height: 630, alt: "Funny Anniversary Quotes by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200&h=630&fit=crop"] },
  };
}

export default async function QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = funnyAnniversaryQuotes.slice(start, end);
  const totalPages = Math.ceil(funnyAnniversaryQuotes.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/funny-anniversary-quotes";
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
          name: "500+ Funny Anniversary Quotes",
          description: "Discover funny anniversary quotes, hilarious marriage sayings, humorous couple captions, witty love messages, and playful anniversary wishes to make your partner smile and laugh.",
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
            { "@type": "ListItem", position: 3, name: "Funny Anniversary Quotes", item: pageUrl },
          ],
        }),
      }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="Funny Anniversary Quotes"
          description="Discover funny anniversary quotes, hilarious marriage sayings, humorous couple captions, witty love messages, and playful anniversary wishes to make your partner smile and laugh."
          tag="Humorous Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/funny-anniversary-quotes"
          isFirstPage={currentPage === 1}
          heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932645/aziz-acharki-z3V1VKhWd_M-unsplash_zdc7xp.jpg"
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={["funny anniversary quotes","hilarious marriage sayings","humorous couple captions","witty anniversary messages","playful love quotes","funny marriage quotes","anniversary jokes","funny couple captions","silly love sayings","comedy relationship quotes","funny husband wife quotes","anniversary humor"]}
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
