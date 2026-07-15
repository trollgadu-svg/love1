import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { instagramCaptions } from "../instagramCaptions";

const QUOTES_PER_PAGE = 120;

const pageTitles: Record<number, string> = {
  1: "500+ Romantic Instagram Captions | LoveVerse",
  2: "Instagram Love Quotes for Couples | LoveVerse",
  3: "Hashtag-Ready Couple Captions | LoveVerse",
  4: "Beautiful Instagram Posts About Love | LoveVerse",
};

const pageDescriptions: Record<number, string> = {
  1: "Discover Instagram captions for love, romantic social media quotes, beautiful couple captions, hashtag-ready love messages, and stunning caption ideas for your posts.",
  2: "Instagram love quotes for couples that capture the beauty of your relationship and pair perfectly with your most cherished photos together.",
  3: "Hashtag-ready couple captions designed to boost your social media presence while celebrating your unique love story in an authentic and engaging way.",
  4: "Beautiful Instagram posts about love that express your feelings with elegance and style. Perfect for sharing your happiest moments with the world.",
};

const seoSections = [
  {
    heading: "Romantic Instagram Love Captions",
    text: "Romantic Instagram love captions transform your photos into beautiful love stories. These carefully chosen words add depth and emotion to your posts, making every shared moment even more meaningful.",
  },
  {
    heading: "Couple Captions For Social Media",
    text: "Couple captions for social media celebrate your relationship in a way that feels both personal and relatable. They capture your unique bond while inspiring others with your beautiful love story.",
  },
  {
    heading: "Hashtag-Ready Love Messages",
    text: "Hashtag-ready love messages combine romance with social media strategy. These captions are designed to be discoverable, engaging, and shareable while expressing the depth of your feelings.",
  },
  {
    heading: "Short And Sweet Instagram Quotes",
    text: "Short and sweet Instagram quotes prove that brevity can be beautiful. A few carefully chosen words can express more than paragraphs, letting your photos shine while your message resonates.",
  },
  {
    heading: "How Captions Enhance Your Love Posts",
    text: "Captions enhance your love posts by providing context, emotion, and personality to your photos. The right words turn a simple image into a treasured memory that tells your unique story.",
  },
  {
    heading: "Choosing The Perfect Couple Caption",
    text: "Choosing the perfect couple caption means finding words that reflect your relationship's authentic energy—whether that's romantic, playful, adventurous, or beautifully ordinary.",
  },
];

const faqItems = [
  {
    question: "What are the best Instagram captions for couples?",
    answer: "The best Instagram captions for couples are authentic, emotional, and pair beautifully with your photos. Choose words that reflect your unique relationship and the joy you share.",
  },
  {
    question: "How do I write a love caption for Instagram?",
    answer: "Write a love caption by focusing on genuine emotions, including personal details, and keeping your tone authentic. The most engaging captions feel real and relatable to your audience.",
  },
  {
    question: "What are popular hashtags for couple photos?",
    answer: "Popular hashtags for couple photos include #CoupleGoals, #RelationshipGoals, #LoveWins, #CoupleOfTheDay, #TrueLove, #BetterTogether, and #CouplePhotography.",
  },
  {
    question: "Can Instagram captions strengthen my relationship?",
    answer: "While captions themselves don't replace real connection, publicly celebrating your partner can make them feel valued and appreciated. It's a small gesture that contributes to a positive dynamic.",
  },
  {
    question: "What are romantic Instagram quotes?",
    answer: "Romantic Instagram quotes are short, beautiful expressions of love that capture the essence of your feelings. They're designed to resonate emotionally and complement your visual content.",
  },
  {
    question: "How do I choose the right hashtags?",
    answer: "Choose hashtags that are relevant to your post, popular enough to be discoverable, and specific enough to connect with your target audience. Mix broad and niche hashtags for best results.",
  },
  {
    question: "What are short love captions for Instagram?",
    answer: "Short love captions deliver maximum emotion in minimal words. They're perfect for letting your photos speak while adding a touch of romance to your post.",
  },
  {
    question: "Are there captions for new relationships on Instagram?",
    answer: "Yes, captions for new relationships capture the excitement, butterflies, and beautiful uncertainty of falling in love. They celebrate the beginning of a beautiful journey together.",
  },
];

export async function generateStaticParams() {
  const totalPages = Math.ceil(instagramCaptions.length / QUOTES_PER_PAGE);
  return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = instagramCaptions
    .slice(start, start + 3)
    .join(" • ");
  const basePath = "/quotes/instagram-captions";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;
  const title =
    pageTitles[currentPage] ??
    `Instagram Captions - Page ${currentPage} | LoveVerse`;
  const description =
    pageDescriptions[currentPage] ??
    `Discover beautiful Instagram captions, romantic messages, and heartfelt wishes. Page ${currentPage} of our collection. Featuring quotes like: ${quotesPreview}`;

  return {
    title,
    description,
    keywords: [
      "Instagram captions",
      "love captions for Instagram",
      "romantic Instagram quotes",
      "couple captions",
      "Instagram love messages",
      "social media love captions",
      "romantic captions for Instagram",
      "Instagram couple quotes",
      "love Instagram posts",
      "Instagram romance captions",
      "Insta captions for couples",
      "relationship Instagram captions",
    ],
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: "LoveVerse",
      images: [
        {
          url: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=1200&h=630&fit=crop",
          width: 1200,
          height: 630,
          alt: "Instagram Captions by LoveVerse",
        },
      ],
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=1200&h=630&fit=crop",
      ],
    },
  };
}

export default async function InstagramCaptionsPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const currentPage = Number(page);

  if (isNaN(currentPage) || currentPage < 1) {
    notFound();
  }

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = instagramCaptions.slice(start, end);
  const totalPages = Math.ceil(instagramCaptions.length / QUOTES_PER_PAGE);
  const basePath = "/quotes/instagram-captions";
  const pageUrl = currentPage === 1 ? "https://myloveverse.com" + basePath : "https://myloveverse.com" + basePath + "/page/" + currentPage;

  if (quotes.length === 0) {
    notFound();
  }

  return (
    <>
      {/* JSON-LD SEO - Page level */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "500+ Instagram Captions",
            description:
              "Discover Instagram captions for love, romantic social media quotes, beautiful couple captions, hashtag-ready love messages, and stunning caption ideas for your posts.",
            url: pageUrl,
            publisher: {
              "@type": "Organization",
              name: "LoveVerse",
              url: "https://myloveverse.com",
            },
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://myloveverse.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Quotes",
                item: "https://myloveverse.com/quotes",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Instagram Captions",
                item: pageUrl,
              },
            ],
          }),
        }}
      />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="Instagram Captions"
          description="Discover Instagram captions for love, romantic social media quotes, beautiful couple captions, hashtag-ready love messages, and stunning caption ideas for your posts."
          tag="Social Media Collection"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/instagram-captions"
          isFirstPage={currentPage === 1}
          heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781000841/absolutvision-82TpEld0_e4-unsplash_trt93m.jpg"
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={[
            "Instagram captions",
            "love captions for Instagram",
            "romantic Instagram quotes",
            "couple captions",
            "Instagram love messages",
            "social media love captions",
            "romantic captions for Instagram",
            "Instagram couple quotes",
            "love Instagram posts",
            "Instagram romance captions",
            "Insta captions for couples",
            "relationship Instagram captions",
          ]}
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
              {[
                {
                  title: "Anniversary Quotes",
                  label: "Romantic Collection",
                  href: "/quotes/anniversary-quotes",
                  desc: "Celebrate relationship milestones, forever moments and romantic memories with the most beautiful anniversary quotes.",
                },
                {
                  title: "Quotes For Wife",
                  label: "Wife Collection",
                  href: "/quotes/quotes-for-wife",
                  desc: "Romantic quotes for wife, heartfelt love messages, and emotional husband to wife sayings.",
                },
                {
                  title: "Quotes For Husband",
                  label: "Husband Collection",
                  href: "/quotes/quotes-for-husband",
                  desc: "Romantic quotes for husband, appreciation messages, and deep love words from wife to husband.",
                },
                {
                  title: "Cute Love Quotes",
                  label: "Cute Collection",
                  href: "/quotes/cute-love-quotes",
                  desc: "Adorable cute love quotes, sweet couple messages, and romantic relationship captions.",
                },
                {
                  title: "Heart Touching Quotes",
                  label: "Emotional Collection",
                  href: "/quotes/heart-touching-love-quotes",
                  desc: "Deep emotional love messages, soulmate feelings, forever-love words and heartfelt romantic quotes.",
                },
                {
                  title: "Love Proposal Quotes",
                  label: "Proposal Collection",
                  href: "/quotes/love-proposal-quotes",
                  desc: "Beautiful proposal quotes, romantic confession lines, and emotional words for unforgettable moments.",
                },
              ].map((item) => (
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
                  {[
                    { title: "Proposal Ideas", href: "/proposal-ideas", desc: "Romantic proposal inspiration, surprise ideas, engagement plans and luxury proposal moments." },
                    { title: "Travel Destinations", href: "/travel", desc: "Romantic getaways, honeymoon guides, proposal destinations and unforgettable travel experiences." },
                    { title: "Love Stories", href: "/love-stories", desc: "True love stories, soulmate journeys, romantic memories and emotional relationship reads." },
                    { title: "Love Games", href: "/love-games", desc: "Couple quizzes, love challenges and playful activities to deepen your bond." },
                  ].map((item) => (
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