import { buildPaginationCanonicalUrl } from "@/lib/seo-utils";
﻿import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { sadQuotes } from "../sadQuotes";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {
  "1": "Sad Love Quotes | Heart Touching Quotes About Love & Heartbreak | LoveVerse",
  "2": "Heartbreak Quotes That Make You Cry | Sad Love Quotes | LoveVerse",
  "3": "Deep Sad Love Quotes & Emotional Messages | LoveVerse",
  "4": "Moving On Quotes After Heartbreak | Sad Love Quotes | LoveVerse",
};

const pageDescriptions: Record<number, string> = {
  "1": "Explore the best sad love quotes, heart touching sad love quotes, and emotional heartbreak quotes for love, pain, healing, and moving on.",
  "2": "Read heartbreak quotes that express the pain of lost love, the ache of separation, and the raw emotions of a broken heart searching for healing and hope.",
  "3": "Discover deep sad love quotes and emotional messages that capture the complexity of heartache, grief, and the courage to keep going.",
  "4": "Find moving on quotes after heartbreak that offer comfort, perspective, and the gentle reminder that healing takes time and every ending leads to a new beginning.",
};

const seoSections = [{"heading":"Heartbreak Quotes","text":"Heartbreak quotes give voice to the pain of lost love and the ache of a heart learning to heal. These emotional words validate your feelings and remind you that heartbreak, though painful, is a natural part of love's journey."},{"heading":"Missing Someone Quotes","text":"Missing someone quotes capture the deep longing for a person who was once your everything. Whether it's a recent separation or an old wound, these words honor the love that still lives in your heart."},{"heading":"Emotional Sad Love Messages","text":"Emotional sad love messages express the rawness of heartache with honesty and depth. These heartfelt words help you process grief, find solace, and feel understood during your most vulnerable moments."},{"heading":"Healing Quotes","text":"Healing quotes offer comfort and perspective when your heart is mending. They remind you that pain is temporary, growth comes from struggle, and every broken heart eventually learns to love again."},{"heading":"Broken Heart Quotes","text":"Broken heart quotes articulate the indescribable feeling of love turned to loss. They speak to the emptiness, the memories that linger, and the quiet strength it takes to wake up and try again each day."},{"heading":"Moving On Quotes","text":"Moving on quotes encourage you to release what no longer serves you and embrace the possibility of new love. These powerful words inspire hope, resilience, and the courage to close one chapter and begin another."}];

const faqItems = [{"question":"What are the best sad love quotes?","answer":"The best sad love quotes express genuine emotion without being overly dramatic. They capture the complexity of heartbreak, the beauty of memories, and the hope that healing will come with time."},{"question":"How do sad love quotes help with healing?","answer":"Sad love quotes validate your feelings and let you know you're not alone in your pain. Reading words that mirror your emotions can be deeply therapeutic and help you process heartbreak."},{"question":"What are heartbreak quotes for Instagram?","answer":"Heartbreak quotes for Instagram are short, emotional, and relatable. They pair well with moody photos and help express feelings when words don't come easily."},{"question":"Can sad quotes help me move on?","answer":"Yes, sad quotes can help you move on by giving voice to your emotions and offering perspective. They remind you that heartache is universal and that healing is possible with time and self-care."},{"question":"What are broken heart quotes for him?","answer":"Broken heart quotes for him express the pain of losing someone you loved deeply. They honor the relationship while acknowledging the need to heal and grow stronger from the experience."},{"question":"How do I use sad love quotes in messages?","answer":"Use sad love quotes in messages when you want to express your feelings honestly. A carefully chosen quote can communicate emotions that are hard to put into your own words."},{"question":"What are crying love quotes?","answer":"Crying love quotes capture moments of overwhelming emotion when tears become the only release. They speak to the depth of your feelings and the pain of loving someone you can no longer have."},{"question":"Are there positive moving on quotes?","answer":"Yes, moving on quotes focus on hope, growth, and new beginnings. They acknowledge the pain while encouraging you to look forward to the love and happiness that still await you."}];

export async function generateStaticParams() {
  const totalPages = Math.ceil(sadQuotes.length / QUOTES_PER_PAGE);
  if (totalPages <= 0) return [{ page: "1" }];
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = sadQuotes.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/sad-love-quotes";
  const pageUrl = buildPaginationCanonicalUrl(basePath, currentPage);
  const title = pageTitles[currentPage] ?? `Sad Love Quotes - Page ${currentPage} | LoveVerse`;
  const description = pageDescriptions[currentPage] ?? `Discover beautiful sad love quotes, romantic messages, and heartfelt wishes. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: [
      "sad love quotes",
      "heart touching sad love quotes",
      "sad quotes about love",
      "sad quotes on love",
      "heartbreak quotes",
      "missing someone quotes",
      "broken heart quotes",
      "painful love quotes",
      "sad love status",
      "sad captions about love",
      "deep sad love quotes",
      "moving on quotes",
    ],
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=630&fit=crop", width: 1200, height: 630, alt: "Sad Love Quotes by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=630&fit=crop"] },
  };
}

export default async function QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (!Number.isInteger(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = sadQuotes.slice(start, end);
  const totalPages = Math.ceil(sadQuotes.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/sad-love-quotes";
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
          name: "451 Sad Love Quotes",
          description: "Discover sad love quotes, heartbreak quotes, emotional missing someone messages, broken heart sayings, and healing words for moving on from love and loss.",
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
            { "@type": "ListItem", position: 3, name: "Sad Love Quotes", item: pageUrl },
          ],
        }),
      }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="Sad Love Quotes"
          description="Discover the best sad love quotes, heart touching sad love quotes, and emotional heartbreak quotes for love, pain, healing, and moving on."
          tag="Emotional Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/sad-love-quotes"
          isFirstPage={currentPage === 1}
          heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781438719/pexels-cottonbro-6636912_xojo6g.jpg"
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={["sad love quotes","heartbreak quotes","missing someone quotes","broken heart quotes","emotional sad messages","moving on quotes","healing quotes after breakup","crying love quotes","sad relationship quotes","painful love sayings","emotional heartbreak captions","letting go quotes"]}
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
