import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { shortAnniversaryCaptions } from "../shortAnniversaryCaptions";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {
  1: "500+ Short Anniversary Captions | LoveVerse",
  2: "Sweet Love Sayings for Anniversaries | LoveVerse",
  3: "Brief Romantic Messages for Couples | LoveVerse",
  4: "Small Forever Wishes and Captions | LoveVerse",
};

export async function generateStaticParams() {
  const totalPages = Math.ceil(shortAnniversaryCaptions.length / QUOTES_PER_PAGE);
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = shortAnniversaryCaptions.slice(start, start + 3).join(" • ");
  const basePath = "/quotes/short-anniversary-captions";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/" + page;
  const title = pageTitles[currentPage] ?? `Short Anniversary Captions - Page ${currentPage} | LoveVerse`;
  const description = `Explore short anniversary captions, sweet love sayings, brief romantic messages and small forever wishes. ${currentPage > 1 ? `Page ${currentPage}.` : ""} Featuring captions like: ${quotesPreview}`;

  return {
    title, description,
    keywords: ["short anniversary captions", "sweet anniversary sayings", "short love quotes", "brief anniversary messages", "small anniversary wishes", "short romantic captions", "Instagram anniversary captions", "cute short love quotes", "quick love messages", "anniversary caption ideas"],
    alternates: { canonical: pageUrl },
    robots: { index: currentPage !== 1, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=630&fit=crop", width: 1200, height: 630, alt: "Short Anniversary Captions by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=630&fit=crop"] },
  };
}

export default async function ShortAnniversaryCaptionsPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = shortAnniversaryCaptions.slice(start, end);
  const totalPages = Math.ceil(shortAnniversaryCaptions.length / QUOTES_PER_PAGE);
  if (quotes.length === 0) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "500+ Short Anniversary Captions", description: "Short anniversary captions, sweet love sayings, brief romantic messages and small forever wishes.", url: `https://myloveverse.com/quotes/short-anniversary-captions/${page}`, publisher: { "@type": "Organization", name: "LoveVerse", url: "https://myloveverse.com" } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" }, { "@type": "ListItem", position: 2, name: "Quotes", item: "https://myloveverse.com/quotes" }, { "@type": "ListItem", position: 3, name: "Short Anniversary Captions", item: `https://myloveverse.com/quotes/short-anniversary-captions/${page}` }] }) }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage title="Short Anniversary Captions" description="Explore short anniversary captions, sweet love sayings, brief romantic messages and small forever wishes." tag="Captions Collection" quotes={quotes} currentPage={currentPage} totalPages={totalPages} routeBase="/quotes/short-anniversary-captions" isFirstPage={currentPage === 1} />

        <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-28 overflow-hidden">
          <div className="relative z-10 px-1">
            <div className="text-center max-w-6xl mx-auto mb-24">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 backdrop-blur border border-[#D4AF37]/20 shadow-sm text-[#6B7280] text-sm font-medium tracking-[0.15em] uppercase mb-8">♡ More Romantic Collections</div>
              <h2 className="text-[32px] sm:text-[48px] md:text-[64px] lg:text-[78px] leading-[1] tracking-[-0.04em] font-serif text-[#1B1B1B] text-center">Explore More Love Quotes</h2>
              <p className="mt-6 text-[15px] sm:text-[18px] md:text-[22px] text-[#6B7280] leading-[1.8] max-w-4xl mx-auto font-light">Discover emotional soulmate messages, deep romantic feelings, heartfelt captions, forever-love sayings, and timeless words written for couples deeply in love.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {[
                { title: "Quotes For Husband", label: "Husband Collection", href: "/quotes/quotes-for-husband", desc: "Romantic quotes for husband, emotional love messages, sweet husband sayings and heartfelt anniversary wishes for your husband." },
                { title: "Quotes For Wife", label: "Wife Collection", href: "/quotes/quotes-for-wife", desc: "Romantic quotes for wife, emotional love messages, sweet wife sayings and heartfelt anniversary wishes for your wife." },
                { title: "Funny Anniversary Quotes", label: "Funny Collection", href: "/quotes/funny-anniversary-quotes", desc: "Funny anniversary quotes, hilarious marriage sayings, humorous love messages and witty couple captions." },
                { title: "Instagram Anniversary Captions", label: "Instagram Collection", href: "/quotes/instagram-anniversary-captions", desc: "Beautiful Instagram anniversary captions, romantic social media quotes, aesthetic couple captions and love hashtags." },
                { title: "Anniversary Quotes", label: "Anniversary Collection", href: "/quotes/anniversary-quotes", desc: "Timeless anniversary quotes, wedding anniversary wishes, celebration captions and emotional couple messages." },
                { title: "Cute Love Quotes", label: "Romantic Collection", href: "/quotes/cute-love-quotes", desc: "Romantic love quotes, emotional captions, relationship sayings, and beautiful words for couples deeply in love." },
              ].map((item) => (
                <Link key={item.title} href={item.href} className="group relative rounded-[24px] sm:rounded-[32px] border border-white/40 bg-white/70 backdrop-blur-2xl p-6 sm:p-8 lg:p-10 h-full flex flex-col shadow-sm hover:shadow-lg transition-all duration-700 hover:-translate-y-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-[#FAF8F5] to-[#FAF8F5]/20 opacity-0 group-hover:opacity-100 transition duration-700" />
                  <div className="absolute inset-0 rounded-[38px] border border-[#D4AF37]/20 opacity-0 group-hover:opacity-100 transition duration-700" />
                  <div className="absolute -top-20 -right-20 w-52 h-52 bg-[#D4AF37]/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition duration-700" />
                  <div className="relative z-10 px-1">
                    <div className="inline-flex items-center rounded-full px-5 py-1.5 bg-white/80 backdrop-blur border border-[#D4AF37]/20 text-[#6B7280] text-[10px] sm:text-xs font-medium uppercase tracking-[0.15em] mb-5 ml-1">{item.label}</div>
                    <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] leading-[1.15] tracking-[-0.03em] font-serif text-[#1B1B1B] group-hover:text-[#D4AF37] transition">{item.title}</h3>
                    <p className="mt-4 text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.8] text-[#6B7280] flex-grow font-light">{item.desc}</p>
                    <div className="mt-6 inline-flex items-center gap-2 text-[#D4AF37] font-medium text-sm sm:text-base group-hover:gap-4 transition-all duration-300">Explore Collection<span>→</span></div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
          <div className="rounded-[32px] border border-[#D4AF37]/10 bg-white/90 p-8 sm:p-10 lg:p-12 shadow-sm">
            <div className="text-center mb-10">
              <p className="text-[#6B7280] uppercase tracking-[0.2em] text-xs font-medium mb-4">More LoveVerse Inspiration</p>
              <h3 className="text-3xl sm:text-4xl font-serif font-medium text-[#1B1B1B]">Explore related sections across LoveVerse</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {[
                { title: "Proposal Ideas", href: "/proposal-ideas", desc: "Romantic proposal inspiration, surprise ideas, engagement plans and luxury proposal moments." },
                { title: "Travel Guides", href: "/travel", desc: "Romantic getaways, honeymoon destinations, proposal destinations and unforgettable couple travel experiences." },
                { title: "Love Stories", href: "/love-stories", desc: "True love stories, soulmate journeys, romantic memories and emotional relationship reads." },
                { title: "Love Games", href: "/love-games", desc: "Couple quizzes, love challenges and playful activities to deepen your bond." },
              ].map((item) => (
                <Link key={item.title} href={item.href} className="group rounded-3xl border border-[#EDE8E2] bg-[#FAF8F5] p-6 hover:bg-white transition duration-300">
                  <h4 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] mb-3 group-hover:text-[#D4AF37] transition">{item.title}</h4>
                  <p className="text-sm sm:text-base leading-7 text-[#6B7280] font-light">{item.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[#D4AF37] font-medium">Visit {item.title}<span>→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}