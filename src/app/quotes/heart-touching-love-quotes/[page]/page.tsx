import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { heartTouchingLoveQuotes } from "../heartTouchingLoveQuotes";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {"1":"500+ Heart Touching Love Quotes for Couples | LoveVerse","2":"Deep Emotional Love Quotes That Make You Cry | LoveVerse","3":"Soulful Relationship Sayings for True Love | LoveVerse","4":"Unforgettable Love Messages for Your Soulmate | LoveVerse"};

const pageDescriptions: Record<number, string> = {"1":"Discover emotional heart touching love quotes, deep romantic feelings, unforgettable relationship words, soulful messages, and beautiful captions for couples deeply in love.","2":"Deep emotional love quotes that make you cry with their beauty and truth. These soul-stirring words capture the profound depth of loving someone with your whole heart.","3":"Soulful relationship sayings for true love that express the spiritual connection between two souls destined to find each other and share a love that transcends ordinary romance.","4":"Unforgettable love messages for your soulmate that speak to the core of your bond—the trust, the vulnerability, and the beautiful surrender of giving your heart completely."};

const seoSections = [{"heading":"Deep Emotional Love Quotes","text":"Deep emotional love quotes reach into the soul and express feelings that ordinary words cannot capture. These profound messages speak to the vulnerability, passion, and beautiful intensity of true romantic love."},{"heading":"Soul Touching Relationship Sayings","text":"Soul touching relationship sayings honor the spiritual connection between two people who are meant to be together. They celebrate the synchronicity, the understanding, and the peace of finding your home in another heart."},{"heading":"Unforgettable Love Words For Soulmates","text":"Unforgettable love words for soulmates capture the magic of recognizing your other half. They speak to the moment you knew, the journey that confirmed it, and the beautiful certainty of a love destined to last."},{"heading":"Emotional Romantic Captions","text":"Emotional romantic captions express the depth of your feelings in beautifully crafted words. Perfect for sharing your love story, these captions resonate with authenticity and touch the hearts of everyone who reads them."},{"heading":"How Deep Words Transform Relationships","text":"Deep emotional words transform relationships by creating moments of profound connection and understanding. When couples share their innermost feelings, they build trust and intimacy that strengthens their bond."},{"heading":"Writing Heart Touching Love Letters","text":"Heart touching love letters combine vulnerability with eloquence to create messages that are cherished forever. These words help you express the deepest corners of your heart in a way that feels authentic and timeless."}];

const faqItems = [{"question":"What are the most heart touching love quotes?","answer":"The most heart touching love quotes combine emotional depth with beautiful language. They capture the universal experience of love while feeling personally meaningful to every reader."},{"question":"How do I express deep feelings through quotes?","answer":"Express deep feelings through quotes that reflect your authentic emotions. Choose words that resonate with your experience and share them in moments of vulnerability and connection."},{"question":"What are soul touching relationship quotes?","answer":"Soul touching relationship quotes explore the spiritual dimension of love—the feeling of recognizing your soulmate, the peace of being truly understood, and the magic of a connection that defies explanation."},{"question":"Can emotional quotes help couples connect?","answer":"Yes, emotional quotes help couples connect by giving words to feelings that are often left unspoken. Sharing deep quotes creates moments of intimacy and mutual understanding."},{"question":"What makes a love quote unforgettable?","answer":"Unforgettable love quotes combine honesty, beauty, and universal truth. They capture something essential about love that resonates across time and speaks directly to the heart."},{"question":"How do deep romantic sayings strengthen bonds?","answer":"Deep romantic sayings strengthen bonds by encouraging vulnerability and emotional expression. When partners share meaningful words, they create a foundation of trust and deep connection."},{"question":"What are emotional captions for couple photos?","answer":"Emotional captions for couple photos express the love, joy, and gratitude you feel for your partner. They transform a simple picture into a meaningful declaration of your bond."},{"question":"Are there quotes for true love and soulmates?","answer":"Yes, quotes for true love and soulmates celebrate the extraordinary connection between two people destined to find each other. They honor the rarity and beauty of a love that feels written in the stars."}];

export async function generateStaticParams() {
  const totalPages = Math.ceil(heartTouchingLoveQuotes.length / QUOTES_PER_PAGE);
  if (totalPages <= 0) return [{ page: "1" }];
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = heartTouchingLoveQuotes.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/heart-touching-love-quotes";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;
  const title = pageTitles[currentPage] ?? `Heart Touching Love Quotes - Page ${currentPage} | LoveVerse`;
  const description = pageDescriptions[currentPage] ?? `Discover beautiful heart touching love quotes, romantic messages, and heartfelt wishes. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: ["heart touching love quotes","deep emotional love quotes","romantic emotional sayings","soul touching relationship quotes","deep love captions","emotional romantic messages","heartfelt love quotes","true love sayings","relationship feelings quotes","unforgettable love words","soulful romantic captions","deep love messages","touching relationship words"],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://myloveverse.com/images/heart-touching-og.jpg", width: 1200, height: 630, alt: "Heart Touching Love Quotes by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["https://myloveverse.com/images/heart-touching-og.jpg"] },
  };
}

export default async function QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = heartTouchingLoveQuotes.slice(start, end);
  const totalPages = Math.ceil(heartTouchingLoveQuotes.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/heart-touching-love-quotes";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;

  if (quotes.length === 0) notFound();

  const relatedCollections = [{"title":"Anniversary Quotes","label":"Romantic Collection","href":"/quotes/anniversary-quotes","desc":"Celebrate relationship milestones, forever moments and romantic memories with the most beautiful anniversary quotes."},{"title":"Quotes For Wife","label":"Wife Collection","href":"/quotes/quotes-for-wife","desc":"Romantic quotes for wife, heartfelt love messages, and emotional husband to wife sayings."},{"title":"Quotes For Husband","label":"Husband Collection","href":"/quotes/quotes-for-husband","desc":"Romantic quotes for husband, appreciation messages, and deep love words from wife to husband."},{"title":"Cute Love Quotes","label":"Cute Collection","href":"/quotes/cute-love-quotes","desc":"Adorable cute love quotes, sweet couple messages, and romantic relationship captions."},{"title":"Love Proposal Quotes","label":"Proposal Collection","href":"/quotes/love-proposal-quotes","desc":"Beautiful proposal quotes, romantic confession lines, and emotional words for unforgettable moments."},{"title":"Long Distance Quotes","label":"Distance Collection","href":"/quotes/long-distance-love-quotes","desc":"Emotional long-distance relationship quotes, missing-you captions and soulmate connection messages."}];
  const siteLinks = [{"title":"Proposal Ideas","href":"/proposal-ideas","desc":"Romantic proposal inspiration, surprise ideas, engagement plans and luxury proposal moments."},{"title":"Travel Destinations","href":"/travel","desc":"Romantic getaways, honeymoon guides, proposal destinations and unforgettable travel experiences."},{"title":"Love Stories","href":"/love-stories","desc":"True love stories, soulmate journeys, romantic memories and emotional relationship reads."},{"title":"Love Games","href":"/love-games","desc":"Couple quizzes, love challenges and playful activities to deepen your bond."}];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "500+ Heart Touching Love Quotes",
          description: "Discover emotional heart touching love quotes, deep romantic feelings, unforgettable relationship words, soulful messages, and beautiful captions for couples deeply in love.",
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
            { "@type": "ListItem", position: 3, name: "Heart Touching Love Quotes", item: pageUrl },
          ],
        }),
      }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="Heart Touching Love Quotes"
          description="Discover emotional heart touching love quotes, deep romantic feelings, unforgettable relationship words, soulful messages, and beautiful captions for couples deeply in love."
          tag="Emotional Romantic Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/heart-touching-love-quotes"
          isFirstPage={currentPage === 1}
          heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911167/oleg-illarionov-Oy2DiS1XXGc-unsplash_mt4qxk.jpg"
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={["heart touching love quotes","deep emotional love quotes","romantic emotional sayings","soul touching relationship quotes","deep love captions","emotional romantic messages","heartfelt love quotes","true love sayings","relationship feelings quotes","unforgettable love words","soulful romantic captions","deep love messages","touching relationship words"]}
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
