import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { friendshipQuotes } from "../friendshipQuotes";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {"1":"500+ Beautiful Friendship Quotes for Friends | LoveVerse","2":"Heart Touching Best Friend Quotes That Make You Cry | LoveVerse","3":"Emotional Friendship Messages for Your Bestie | LoveVerse","4":"Deep Friendship Quotes About True Bonds | LoveVerse"};

const pageDescriptions: Record<number, string> = {"1":"Explore beautiful friendship quotes, heart touching best friend messages, emotional friendship captions, deep true friend sayings, and meaningful words for your bestie.","2":"Heart touching best friend quotes that express the depth of your bond, the gratitude for their presence, and the beautiful truth that some friends are truly soulmates.","3":"Emotional friendship messages for your bestie that celebrate the laughs, the tears, and the unwavering support that defines a friendship strong enough to last a lifetime.","4":"Deep friendship quotes about true bonds that honor the rare connection between souls who found each other and became chosen family, standing by each other through everything."};

const seoSections = [{"heading":"True Friendship Quotes","text":"True friendship quotes celebrate the rare and beautiful bond between souls who choose each other. These heartfelt words honor the trust, loyalty, and unconditional love that define a friendship built to last forever."},{"heading":"Best Friend Quotes From The Heart","text":"Best friend quotes from the heart express the gratitude you feel for having someone who knows you completely and loves you anyway. They speak to the laughter, the secrets, and the beautiful chaos of true friendship."},{"heading":"Emotional Friendship Messages","text":"Emotional friendship messages capture the depth of a bond that goes beyond words. They honor the late-night conversations, the shoulder to cry on, and the unwavering presence of a friend who feels like home."},{"heading":"Heart Touching Bestie Quotes","text":"Heart touching bestie quotes remind your best friend how much they mean to you. These emotional words express appreciation for their support, their honesty, and the beautiful way they make life better."},{"heading":"How Friendship Quotes Deepen Bonds","text":"Friendship quotes deepen bonds by giving voice to feelings we often keep inside. Sharing meaningful words with your friend reinforces your connection and reminds them that their presence in your life is cherished."},{"heading":"Using Friendship Quotes In Cards And Letters","text":"Friendship quotes shine in birthday cards, thank you notes, and surprise letters to your best friend. A carefully chosen quote can express emotions that are hard to put into your own words."}];

const faqItems = [{"question":"What are the best friendship quotes?","answer":"The best friendship quotes are genuine, emotional, and reflect the unique bond you share with your best friend. Choose quotes that celebrate your history, your connection, and your future together."},{"question":"How do I express love for my best friend?","answer":"Express love for your best friend through words that acknowledge their importance in your life. Share memories, express gratitude, and let them know they are cherished beyond measure."},{"question":"What are emotional friendship quotes for Instagram?","answer":"Emotional friendship quotes for Instagram pair beautifully with photos of you and your best friend. They capture your bond in a way that resonates with others and celebrates your special connection."},{"question":"Can friendship quotes make someone cry happy tears?","answer":"Absolutely. A heartfelt friendship quote that reflects your shared journey and deep bond can move your best friend to tears of joy and gratitude."},{"question":"What makes a friendship quote memorable?","answer":"The most memorable friendship quotes combine emotional truth with personal meaning. Quotes that reflect your unique experiences and genuine feelings will resonate deeply."},{"question":"How do I choose the right friendship quote?","answer":"Choose a friendship quote that matches your friend's personality and your shared story. The right quote feels authentic and speaks directly to the bond you've built together."},{"question":"What are short friendship captions?","answer":"Short friendship captions are perfect for social media posts, quick messages, or adding a meaningful touch to a simple photo. Even a few words can express deep appreciation."},{"question":"What are deep friendship quotes?","answer":"Deep friendship quotes explore the profound connection between true friends—the trust, the understanding, and the beautiful reality that some friends are soulmates in every sense."}];

export async function generateStaticParams() {
  const totalPages = Math.ceil(friendshipQuotes.length / QUOTES_PER_PAGE);
  if (totalPages <= 0) return [{ page: "1" }];
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = friendshipQuotes.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/friendship-love-quotes";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;
  const title = pageTitles[currentPage] ?? `Beautiful Friendship Quotes - Page ${currentPage} | LoveVerse`;
  const description = pageDescriptions[currentPage] ?? `Discover beautiful beautiful friendship quotes, romantic messages, and heartfelt wishes. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: ["friendship quotes","best friend quotes","friendship captions","heart touching friendship quotes","meaningful friendship sayings","bestie quotes","deep friendship messages","friendship love quotes","emotional friendship words","true friend quotes","friendship day quotes","quotes for best friends"],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://myloveverse.com/images/friendship-og.jpg", width: 1200, height: 630, alt: "Beautiful Friendship Quotes by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["https://myloveverse.com/images/friendship-og.jpg"] },
  };
}

export default async function QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = friendshipQuotes.slice(start, end);
  const totalPages = Math.ceil(friendshipQuotes.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/friendship-love-quotes";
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
          name: "500+ Beautiful Friendship Quotes",
          description: "Explore beautiful friendship quotes, heart touching best friend messages, emotional friendship captions, deep true friend sayings, and meaningful words for your bestie.",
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
            { "@type": "ListItem", position: 3, name: "Beautiful Friendship Quotes", item: pageUrl },
          ],
        }),
      }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="Beautiful Friendship Quotes"
          description="Explore beautiful friendship quotes, heart touching best friend messages, emotional friendship captions, deep true friend sayings, and meaningful words for your bestie."
          tag="Friendship Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/friendship-love-quotes"
          isFirstPage={currentPage === 1}
          heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781439518/resized_pexels-tima-miroshnichenko-6549584_g60qvv.webp"
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={["friendship quotes","best friend quotes","friendship captions","heart touching friendship quotes","meaningful friendship sayings","bestie quotes","deep friendship messages","friendship love quotes","emotional friendship words","true friend quotes","friendship day quotes","quotes for best friends"]}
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
