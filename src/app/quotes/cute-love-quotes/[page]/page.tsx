import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { cuteLoveQuotes } from "../cuteLoveQuotes";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {"1":"500+ Cute Love Quotes for Couples | LoveVerse","2":"Sweet Romantic Sayings for Him and Her | LoveVerse","3":"Adorable Love Messages for Your Boyfriend | LoveVerse","4":"Cute Relationship Quotes for New Couples | LoveVerse"};

const pageDescriptions: Record<number, string> = {"1":"Explore adorable cute love quotes, sweet couple messages, romantic relationship captions, and beautiful words written for couples deeply in love.","2":"Sweet romantic sayings for him and her that capture the joy of young love, the excitement of new relationships, and the beautiful feeling of finding your person.","3":"Adorable love messages for your boyfriend or girlfriend that express your affectionate feelings, playful romance, and the sweet moments that make your relationship special.","4":"Cute relationship quotes for new couples that celebrate the butterflies, the first milestones, and the beautiful beginning of a love story filled with promise and joy."};

const seoSections = [{"heading":"Sweet Love Quotes For Him","text":"Sweet love quotes for him capture the joy, excitement, and tenderness of loving someone special. These adorable messages make your partner smile and remind them how much they mean to you every single day."},{"heading":"Adorable Couple Quotes","text":"Adorable couple quotes celebrate the playful, loving, and heartwarming moments that make relationships beautiful. They speak to inside jokes, stolen glances, and the simple happiness of being together."},{"heading":"Romantic Cute Sayings","text":"Romantic cute sayings strike the perfect balance between sweet and passionate. They express love in a lighthearted yet meaningful way, making your partner feel cherished without being overly serious."},{"heading":"Cute Relationship Captions","text":"Cute relationship captions are perfect for sharing your love story on social media. These short, charming phrases capture your happiness and let the world know how blessed you feel to have found your person."},{"heading":"How Cute Quotes Strengthen Bonds","text":"Cute quotes strengthen bonds by creating moments of shared joy and affection. When couples exchange playful, loving words, they reinforce their connection and build a foundation of warmth and happiness together."},{"heading":"Using Cute Quotes In Everyday Love Notes","text":"Cute quotes shine in surprise text messages, sticky notes on the mirror, or sweet good morning greetings. These small gestures of love keep romance alive and remind your partner they are on your mind."}];

const faqItems = [{"question":"What are the best cute love quotes?","answer":"The best cute love quotes are simple, heartfelt, and instantly make you smile. They capture the innocent joy of loving someone and remind couples why their relationship is so special."},{"question":"How do I use cute love quotes in texts?","answer":"Send a cute love quote as a good morning text, a midday surprise, or a goodnight message. Pair it with a heartfelt emoji to make it even more adorable and personal."},{"question":"What are cute couple captions for Instagram?","answer":"Cute couple captions for Instagram are short, sweet, and visually pair well with your photos. They express happiness, love, and the special bond you share with your partner."},{"question":"Can cute quotes make my relationship stronger?","answer":"Yes, sharing cute quotes can strengthen your relationship by creating moments of shared affection and reminding both of you of the joy you find in each other."},{"question":"What are romantic but not cheesy quotes?","answer":"Romantic but not cheesy quotes strike a balance between expressing deep feelings and keeping it light. Focus on quotes that feel authentic to your relationship and genuine in their emotion."},{"question":"How do I make my partner smile with quotes?","answer":"Choose quotes that reflect your inside jokes, shared moments, or the things you love most about them. Personalized quotes always create the biggest smiles."},{"question":"Are there cute quotes for new relationships?","answer":"Yes, cute quotes for new relationships celebrate the excitement of falling in love, the butterflies of early dating, and the beautiful promise of a future together."},{"question":"What are adorable boyfriend and girlfriend quotes?","answer":"Adorable boyfriend and girlfriend quotes capture the sweetness of young love, the excitement of being together, and the simple joy of having found your perfect match."}];

export async function generateStaticParams() {
  const totalPages = Math.ceil(cuteLoveQuotes.length / QUOTES_PER_PAGE);
  if (totalPages <= 0) return [{ page: "1" }];
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = cuteLoveQuotes.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/cute-love-quotes";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;
  const title = pageTitles[currentPage] ?? `Cute Love Quotes - Page ${currentPage} | LoveVerse`;
  const description = pageDescriptions[currentPage] ?? `Discover beautiful cute love quotes, romantic messages, and heartfelt wishes. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: ["cute love quotes","adorable relationship quotes","sweet couple captions","cute romantic sayings","relationship messages","cute couple quotes","romantic captions","love sayings","heart touching love quotes","sweet romantic messages","couple relationship quotes","love captions","cute boyfriend quotes","cute girlfriend quotes"],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://myloveverse.com/images/cute-love-og.jpg", width: 1200, height: 630, alt: "Cute Love Quotes by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["https://myloveverse.com/images/cute-love-og.jpg"] },
  };
}

export default async function QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = cuteLoveQuotes.slice(start, end);
  const totalPages = Math.ceil(cuteLoveQuotes.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/cute-love-quotes";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;

  if (quotes.length === 0) notFound();

  const relatedCollections = [{"title":"Anniversary Quotes","label":"Romantic Collection","href":"/quotes/anniversary-quotes","desc":"Celebrate relationship milestones, forever moments and romantic memories with the most beautiful anniversary quotes."},{"title":"Quotes For Wife","label":"Wife Collection","href":"/quotes/quotes-for-wife","desc":"Romantic quotes for wife, heartfelt love messages, and emotional husband to wife sayings."},{"title":"Quotes For Husband","label":"Husband Collection","href":"/quotes/quotes-for-husband","desc":"Romantic quotes for husband, appreciation messages, and deep love words from wife to husband."},{"title":"Heart Touching Quotes","label":"Emotional Collection","href":"/quotes/heart-touching-love-quotes","desc":"Deep emotional love messages, soulmate feelings, forever-love words and heartfelt romantic quotes."},{"title":"Love Proposal Quotes","label":"Proposal Collection","href":"/quotes/love-proposal-quotes","desc":"Beautiful proposal quotes, romantic confession lines, and emotional words for unforgettable moments."},{"title":"Long Distance Quotes","label":"Distance Collection","href":"/quotes/long-distance-love-quotes","desc":"Emotional long-distance relationship quotes, missing-you captions and soulmate connection messages."}];
  const siteLinks = [{"title":"Proposal Ideas","href":"/proposal-ideas","desc":"Romantic proposal inspiration, surprise ideas, engagement plans and luxury proposal moments."},{"title":"Travel Destinations","href":"/travel","desc":"Romantic getaways, honeymoon guides, proposal destinations and unforgettable travel experiences."},{"title":"Love Stories","href":"/love-stories","desc":"True love stories, soulmate journeys, romantic memories and emotional relationship reads."},{"title":"Love Games","href":"/love-games","desc":"Couple quizzes, love challenges and playful activities to deepen your bond."}];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "500+ Cute Love Quotes",
          description: "Explore adorable cute love quotes, sweet couple messages, romantic relationship captions, and beautiful words written for couples deeply in love.",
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
            { "@type": "ListItem", position: 3, name: "Cute Love Quotes", item: pageUrl },
          ],
        }),
      }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="Cute Love Quotes"
          description="Explore adorable cute love quotes, sweet couple messages, romantic relationship captions, and beautiful words written for couples deeply in love."
          tag="Cute Romantic Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/cute-love-quotes"
          isFirstPage={currentPage === 1}
          heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932088/vows-on-the-move-p0vZplFhKYI-unsplash_sq5daj.jpg"
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={["cute love quotes","adorable relationship quotes","sweet couple captions","cute romantic sayings","relationship messages","cute couple quotes","romantic captions","love sayings","heart touching love quotes","sweet romantic messages","couple relationship quotes","love captions","cute boyfriend quotes","cute girlfriend quotes"]}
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
