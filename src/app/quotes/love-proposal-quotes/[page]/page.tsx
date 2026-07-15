import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { proposalQuotes } from "../proposalQuotes";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {"1":"500+ Love Proposal Quotes for Couples | LoveVerse","2":"Romantic Marriage Proposal Messages | LoveVerse","3":"Emotional Confession Quotes for Him and Her | LoveVerse","4":"Beautiful Engagement Captions for Couples | LoveVerse"};

const pageDescriptions: Record<number, string> = {"1":"Discover beautiful love proposal quotes, romantic marriage proposal messages, emotional confessional sayings, engagement captions, and heartfelt words for the perfect proposal.","2":"Romantic marriage proposal messages that capture the life-changing moment of asking the person you love to be yours forever, filled with hope, joy, and beautiful promises.","3":"Emotional confession quotes for him and her that help you express your deepest feelings and ask the most important question with sincerity, passion, and unforgettable romance.","4":"Beautiful engagement captions for couples celebrating the joyous moment when love reaches a new milestone and two hearts commit to a lifetime of togetherness."};

const seoSections = [{"heading":"Romantic Proposal Quotes","text":"Romantic proposal quotes capture the life-changing moment when you decide to ask the person you love to be yours forever. These beautiful words express the hope, joy, and commitment of taking the next step together."},{"heading":"Engagement Captions For Social Media","text":"Engagement captions for social media help you share your wonderful news with the world. These celebratory words capture your joy, your love story, and the exciting journey that lies ahead."},{"heading":"Emotional Confession Words","text":"Emotional confession words help you express the depth of your feelings when you're ready to take the next step. They speak to the certainty in your heart and the beautiful future you envision together."},{"heading":"Will You Marry Me Quotes","text":"Will you marry me quotes are timeless expressions of love and commitment. They capture the courage it takes to ask, the hope of a positive answer, and the beautiful life you dream of building together."},{"heading":"How To Pop The Question With Words","text":"Popping the question with the right words can make your proposal unforgettable. Combining heartfelt quotes with your own emotions creates a moment that captures the essence of your unique love story."},{"heading":"Planning The Perfect Proposal Speech","text":"The perfect proposal speech blends personal memories with sincere emotions. These quotes can inspire your own words and help you express the depth of your love on the most important day of your relationship."}];

const faqItems = [{"question":"What are the best love proposal quotes?","answer":"The best love proposal quotes are heartfelt, sincere, and reflect the unique love story you share. Choose words that capture your emotions and the commitment you're ready to make."},{"question":"How do I write a proposal message?","answer":"Write a proposal message by combining personal memories with your deepest feelings. Share what you love about your partner, the moment you knew they were the one, and your hopes for your future together."},{"question":"What are romantic engagement captions?","answer":"Romantic engagement captions celebrate your commitment in a way that feels authentic and joyful. They share your happiness with the world while honoring the intimacy of your special moment."},{"question":"Can quotes help with marriage proposals?","answer":"Absolutely. Well-chosen quotes can inspire your proposal speech, help you articulate your feelings, and add a touch of timeless romance to one of the most important moments of your life."},{"question":"What are emotional proposal sayings?","answer":"Emotional proposal sayings capture the vulnerability, hope, and certainty of asking someone to marry you. They honor the journey that brought you here and the beautiful future you're ready to build."},{"question":"How do I make my proposal memorable?","answer":"Make your proposal memorable by personalizing it to your love story. Choose a meaningful location, include personal details, and speak from your heart with words that reflect your unique bond."},{"question":"What are short proposal captions for Instagram?","answer":"Short proposal captions for Instagram let your ring photo shine while expressing your joy in a few beautiful words. Keep it simple, heartfelt, and celebratory."},{"question":"Are there quotes for surprise proposals?","answer":"Yes, quotes for surprise proposals capture the magic of an unexpected romantic moment. They emphasize the spontaneity, excitement, and beautiful shock of a love that keeps surprising you."}];

export async function generateStaticParams() {
  const totalPages = Math.ceil(proposalQuotes.length / QUOTES_PER_PAGE);
  if (totalPages <= 0) return [{ page: "1" }];
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = proposalQuotes.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/love-proposal-quotes";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;
  const title = pageTitles[currentPage] ?? `Love Proposal Quotes - Page ${currentPage} | LoveVerse`;
  const description = pageDescriptions[currentPage] ?? `Discover beautiful love proposal quotes, romantic messages, and heartfelt wishes. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: ["love proposal quotes","proposal messages","engagement quotes","marriage proposal sayings","romantic confession quotes","proposal captions","engagement captions","proposal romantic words","will you marry me quotes","proposal love messages","engagement love quotes","romantic proposal sayings"],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1200&h=630&fit=crop", width: 1200, height: 630, alt: "Love Proposal Quotes by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1200&h=630&fit=crop"] },
  };
}

export default async function QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = proposalQuotes.slice(start, end);
  const totalPages = Math.ceil(proposalQuotes.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/love-proposal-quotes";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;

  if (quotes.length === 0) notFound();

  const relatedCollections = [{"title":"Anniversary Quotes","label":"Romantic Collection","href":"/quotes/anniversary-quotes","desc":"Celebrate relationship milestones, forever moments and romantic memories with the most beautiful anniversary quotes."},{"title":"Quotes For Wife","label":"Wife Collection","href":"/quotes/quotes-for-wife","desc":"Romantic quotes for wife, heartfelt love messages, and emotional husband to wife sayings."},{"title":"Quotes For Husband","label":"Husband Collection","href":"/quotes/quotes-for-husband","desc":"Romantic quotes for husband, appreciation messages, and deep love words from wife to husband."},{"title":"Cute Love Quotes","label":"Cute Collection","href":"/quotes/cute-love-quotes","desc":"Adorable cute love quotes, sweet couple messages, and romantic relationship captions."},{"title":"Heart Touching Quotes","label":"Emotional Collection","href":"/quotes/heart-touching-love-quotes","desc":"Deep emotional love messages, soulmate feelings, forever-love words and heartfelt romantic quotes."},{"title":"Long Distance Quotes","label":"Distance Collection","href":"/quotes/long-distance-love-quotes","desc":"Emotional long-distance relationship quotes, missing-you captions and soulmate connection messages."}];
  const siteLinks = [{"title":"Proposal Ideas","href":"/proposal-ideas","desc":"Romantic proposal inspiration, surprise ideas, engagement plans and luxury proposal moments."},{"title":"Travel Destinations","href":"/travel","desc":"Romantic getaways, honeymoon guides, proposal destinations and unforgettable travel experiences."},{"title":"Love Stories","href":"/love-stories","desc":"True love stories, soulmate journeys, romantic memories and emotional relationship reads."},{"title":"Love Games","href":"/love-games","desc":"Couple quizzes, love challenges and playful activities to deepen your bond."}];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "500+ Love Proposal Quotes",
          description: "Discover beautiful love proposal quotes, romantic marriage proposal messages, emotional confessional sayings, engagement captions, and heartfelt words for the perfect proposal.",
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
            { "@type": "ListItem", position: 3, name: "Love Proposal Quotes", item: pageUrl },
          ],
        }),
      }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="Love Proposal Quotes"
          description="Discover beautiful love proposal quotes, romantic marriage proposal messages, emotional confessional sayings, engagement captions, and heartfelt words for the perfect proposal."
          tag="Proposal Romantic Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/love-proposal-quotes"
          isFirstPage={currentPage === 1}
          heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781442821/resized_travis-grossen--CaJIE1MiA4-unsplash_ttfkgk.webp"
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={["love proposal quotes","proposal messages","engagement quotes","marriage proposal sayings","romantic confession quotes","proposal captions","engagement captions","proposal romantic words","will you marry me quotes","proposal love messages","engagement love quotes","romantic proposal sayings"]}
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
