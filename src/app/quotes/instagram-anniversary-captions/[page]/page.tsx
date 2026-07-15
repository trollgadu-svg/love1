import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { instagramAnniversaryCaptions } from "../instagramAnniversaryCaptions";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {"1":"500+ Instagram Anniversary Captions | LoveVerse","2":"Social Media Love Quotes for Couples | LoveVerse","3":"Hashtag-Ready Anniversary Captions | LoveVerse","4":"Romantic Instagram Posts for Anniversary | LoveVerse"};

const pageDescriptions: Record<number, string> = {"1":"Discover Instagram anniversary captions, social media love quotes, hashtag-ready romantic messages, couple captions for Instagram, and beautiful anniversary posts for your feed.","2":"Social media love quotes for couples that pair perfectly with your anniversary photos and express your joy in a way that resonates with your followers and celebrates your love.","3":"Hashtag-ready anniversary captions designed to increase engagement while sharing your beautiful love story. These captions combine romance with social media savvy for the perfect post.","4":"Romantic Instagram posts for anniversary celebrations that capture your love story in words as beautiful as your photos together."};

const seoSections = [{"heading":"Best Anniversary Captions For Instagram","text":"Best anniversary captions for Instagram help you share your love story with style and elegance. These carefully crafted words pair beautifully with your photos and express the depth of your celebration."},{"heading":"Romantic Social Media Love Quotes","text":"Romantic social media love quotes let the world witness your beautiful bond. These captions are designed to resonate with your followers while honoring the intimate joy of your anniversary celebration."},{"heading":"Couple Captions With Hashtags","text":"Couple captions with hashtags increase your post's reach while celebrating your love. Strategic hashtags combined with heartfelt words create the perfect anniversary post for maximum engagement and meaning."},{"heading":"Short Anniversary Posts For Instagram","text":"Short anniversary posts for Instagram prove that you don't need many words to express deep love. A concise, beautiful caption paired with your favorite photo creates a timeless memory."},{"heading":"How To Choose The Perfect Anniversary Caption","text":"Choosing the perfect anniversary caption depends on your relationship style, the photo you're sharing, and the emotion you want to convey. The best captions feel authentic and reflect your unique bond."},{"heading":"Anniversary Caption Ideas For Every Couple","text":"Whether you're romantic, funny, or sentimental, there's an anniversary caption that fits your style. These diverse options help every couple find the perfect words for their celebration."}];

const faqItems = [{"question":"What are the best Instagram anniversary captions?","answer":"The best Instagram anniversary captions are heartfelt, visually complementary, and express your unique love story in a way that resonates with your followers and celebrates your bond."},{"question":"How do I write an anniversary caption?","answer":"Write an anniversary caption by reflecting on your journey, expressing gratitude for your partner, and choosing words that capture the emotion of your celebration in an authentic way."},{"question":"What are popular anniversary hashtags?","answer":"Popular anniversary hashtags include #AnniversaryGoals, #CoupleGoals, #LoveAnniversary, #MarriageMilestones, #ForeverLove, #AnniversaryCelebration, and #CoupleLove."},{"question":"Can captions make my anniversary post more engaging?","answer":"Yes, well-written captions with relevant hashtags significantly increase engagement by making your post more relatable, searchable, and shareable among your followers."},{"question":"What are short anniversary quotes for Instagram?","answer":"Short anniversary quotes for Instagram are perfect for minimalistic posts. They deliver maximum emotion in just a few words, letting your photos take center stage."},{"question":"How do I choose the right caption for my photo?","answer":"Choose a caption that matches the mood of your photo and the message you want to convey. Consider whether your post is romantic, funny, sentimental, or celebratory."},{"question":"What are romantic captions for couple photos?","answer":"Romantic captions for couple photos express the love, joy, and gratitude you feel for your partner. They transform a simple picture into a meaningful celebration of your bond."},{"question":"Are there captions for milestone anniversaries?","answer":"Yes, milestone anniversaries deserve special captions that honor the significance of the occasion—whether it's your 1st, 10th, 25th, or 50th year together."}];

export async function generateStaticParams() {
  const totalPages = Math.ceil(instagramAnniversaryCaptions.length / QUOTES_PER_PAGE);
  if (totalPages <= 0) return [{ page: "1" }];
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = instagramAnniversaryCaptions.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/instagram-anniversary-captions";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;
  const title = pageTitles[currentPage] ?? `Instagram Anniversary Captions - Page ${currentPage} | LoveVerse`;
  const description = pageDescriptions[currentPage] ?? `Discover beautiful instagram anniversary captions, romantic messages, and heartfelt wishes. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: ["Instagram anniversary captions","anniversary captions for Instagram","social media love quotes","couple captions for Instagram","romantic Instagram posts","anniversary hashtags","love captions for Instagram","anniversary photo captions","couple anniversary posts","romantic social media captions","Instagram love messages","anniversary Instagram captions"],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=630&fit=crop", width: 1200, height: 630, alt: "Instagram Anniversary Captions by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=630&fit=crop"] },
  };
}

export default async function QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = instagramAnniversaryCaptions.slice(start, end);
  const totalPages = Math.ceil(instagramAnniversaryCaptions.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/instagram-anniversary-captions";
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
          name: "500+ Instagram Anniversary Captions",
          description: "Discover Instagram anniversary captions, social media love quotes, hashtag-ready romantic messages, couple captions for Instagram, and beautiful anniversary posts for your feed.",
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
            { "@type": "ListItem", position: 3, name: "Instagram Anniversary Captions", item: pageUrl },
          ],
        }),
      }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="Instagram Anniversary Captions"
          description="Discover Instagram anniversary captions, social media love quotes, hashtag-ready romantic messages, couple captions for Instagram, and beautiful anniversary posts for your feed."
          tag="Social Media Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/instagram-anniversary-captions"
          isFirstPage={currentPage === 1}
          heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780933509/zan-lazarevic-WrueFKpTlQs-unsplash_wcrp03.jpg"
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={["Instagram anniversary captions","anniversary captions for Instagram","social media love quotes","couple captions for Instagram","romantic Instagram posts","anniversary hashtags","love captions for Instagram","anniversary photo captions","couple anniversary posts","romantic social media captions","Instagram love messages","anniversary Instagram captions"]}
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
