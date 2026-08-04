const fs = require('fs');
const path = require('path');

const configs = [
  {
    dir: 'romantic-love-quotes',
    exportName: 'romanticLoveQuotes',
    title: 'Romantic Love Quotes',
    tag: 'Romantic Collection',
    pageTitles: {
      1: "500+ Romantic Love Quotes for Him & Her | LoveVerse",
      2: "Heartfelt Romantic Love Quotes for Deep Connections | LoveVerse",
      3: "Emotional Romantic Love Messages for Soulmates | LoveVerse",
      4: "Sweet Romantic Love Quotes for Your Partner | LoveVerse",
      5: "Passionate Romantic Love Sayings for True Love | LoveVerse",
      6: "Beautiful Romantic Love Captions for Couples | LoveVerse",
      7: "Timeless Romantic Love Quotes for Relationships | LoveVerse",
      8: "Most Romantic Love Quotes for Your Special Someone | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover heartfelt romantic love quotes, soulmate messages, deep relationship captions, forever love sayings, and emotional wishes for couples deeply in love.",
      2: "Explore heart touching romantic love quotes about soul connections, deep affection, and timeless bonds that capture the true essence of romantic love.",
      3: "Emotional romantic love messages for soulmates that express the deepest feelings of passion, commitment, and the beautiful journey of two hearts becoming one.",
      4: "Sweet romantic love quotes for your partner that celebrate the joy of finding true love and the happiness of sharing life with your special someone.",
      5: "Passionate romantic love sayings for true love featuring heartfelt expressions of desire, devotion, and the powerful emotions that define real romance.",
      6: "Beautiful romantic love captions for couples that capture the magic of being in love and the special moments shared between two hearts.",
      7: "Timeless romantic love quotes for relationships that honor the enduring power of love and the unbreakable bond between soulmates.",
      8: "Most romantic love quotes for your special someone featuring the finest expressions of love, devotion, and heartfelt emotion ever written.",
    },
    heroImage: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1200&h=500&fit=crop",
    ogImage: "https://www.myloveverse.com/images/romantic-og.jpg",
    keywords: ["romantic love quotes", "romantic quotes", "love quotes", "romantic captions", "couple quotes", "soulmate quotes", "deep love quotes", "relationship quotes", "romantic messages", "love sayings"]
  },
  {
    dir: 'deep-love-quotes',
    exportName: 'deepLoveQuotes',
    title: 'Deep Love Quotes',
    tag: 'Deep Love Collection',
    pageTitles: {
      1: "200+ Deep Love Quotes for Soulful Hearts | LoveVerse",
      2: "Heartfelt Deep Love Quotes About True Connection | LoveVerse",
      3: "Emotional Deep Love Messages for Soulful Relationships | LoveVerse",
      4: "Meaningful Deep Love Sayings for True Soulmates | LoveVerse",
      5: "Profound Deep Love Captions for Couples | LoveVerse",
      6: "Powerful Deep Love Quotes About Lifelong Bonds | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover soul-stirring deep love quotes, heartfelt relationship messages, profound connection sayings, and emotional captions for couples seeking meaningful expressions of love.",
      2: "Explore heartfelt deep love quotes about true soul connections, emotional intimacy, and the profound bond shared between two souls deeply in love.",
      3: "Emotional deep love messages for soulful relationships that express the most profound feelings of devotion, understanding, and unconditional love.",
      4: "Meaningful deep love sayings for true soulmates featuring thoughtful expressions of lasting affection and the beautiful depth of committed relationships.",
      5: "Profound deep love captions for couples that capture the essence of soul-level connections and the timeless beauty of authentic love.",
      6: "Powerful deep love quotes about lifelong bonds celebrating the strength of true love and the unbreakable connection between devoted partners.",
    },
    heroImage: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=1200&h=500&fit=crop",
    ogImage: "https://www.myloveverse.com/images/deep-og.jpg",
    keywords: ["deep love quotes", "deep quotes", "love quotes", "soulmate quotes", "deep love messages", "relationship quotes", "profound love quotes", "emotional love quotes"]
  },
  {
    dir: 'i-love-you-quotes',
    exportName: 'iLoveYouQuotes',
    title: 'I Love You Quotes',
    tag: 'Love Expression Collection',
    pageTitles: {
      1: "300+ I Love You Quotes to Express Your Feelings | LoveVerse",
      2: "Heartfelt I Love You Messages for Special Moments | LoveVerse",
      3: "Romantic Ways to Say I Love You Quotes | LoveVerse",
      4: "Emotional I Love You Sayings for True Love | LoveVerse",
      5: "Beautiful I Love You Captions for Soulmates | LoveVerse",
      6: "Sweet I Love You Quotes for Your Partner | LoveVerse",
      7: "Touching I Love You Messages from the Heart | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover heartfelt I love you quotes, romantic love messages, emotional ways to express your feelings, and beautiful captions that say I love you in the most touching way.",
      2: "Heartfelt I love you messages for special moments that capture the depth of your emotions and help you express your love in the most meaningful way.",
      3: "Romantic ways to say I love you with quotes that go beyond the ordinary and express your deepest feelings of affection and devotion.",
      4: "Emotional I love you sayings for true love that convey the powerful emotions of a heart completely devoted to another soul.",
      5: "Beautiful I love you captions for soulmates featuring passionate expressions of love that resonate with the deepest feelings of your heart.",
      6: "Sweet I love you quotes for your partner that bring a smile and warm the heart with their sincerity and romantic charm.",
      7: "Touching I love you messages from the heart that express genuine feelings of love, appreciation, and the joy of having someone special.",
    },
    heroImage: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1200&h=500&fit=crop",
    ogImage: "https://www.myloveverse.com/images/i-love-you-og.jpg",
    keywords: ["I love you quotes", "I love you messages", "love quotes", "romantic quotes", "I love you captions", "love sayings", "romantic messages", "sweet love quotes"]
  },
  {
    dir: 'soulmate-quotes',
    exportName: 'soulmateQuotes',
    title: 'Soulmate Quotes',
    tag: 'Soulmate Collection',
    pageTitles: {
      1: "200+ Soulmate Quotes for True Love Connections | LoveVerse",
      2: "Heartfelt Soulmate Quotes About Finding Your One | LoveVerse",
      3: "Emotional Soulmate Messages for Your Twin Flame | LoveVerse",
      4: "Beautiful Soulmate Sayings for Eternal Love | LoveVerse",
      5: "Romantic Soulmate Quotes for True Partners | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover heartfelt soulmate quotes, twin flame messages, eternal love sayings, romantic captions for your true love, and beautiful words about finding your perfect match.",
      2: "Heartfelt soulmate quotes about finding your one true love that celebrate the magical moment when two souls recognize their eternal connection.",
      3: "Emotional soulmate messages for your twin flame that express the deep spiritual bond and unbreakable connection between destined partners.",
      4: "Beautiful soulmate sayings for eternal love that honor the timeless bond and the extraordinary journey of two souls meant to be together forever.",
      5: "Romantic soulmate quotes for true partners that celebrate the joy of finding your other half and the blessing of sharing life with your perfect match.",
    },
    heroImage: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=500&fit=crop",
    ogImage: "https://www.myloveverse.com/images/soulmate-og.jpg",
    keywords: ["soulmate quotes", "soulmate messages", "twin flame quotes", "love quotes", "soulmate sayings", "true love quotes", "eternal love quotes", "destined love quotes"]
  },
  {
    dir: 'relationship-quotes',
    exportName: 'relationshipQuotes',
    title: 'Relationship Quotes',
    tag: 'Relationship Collection',
    pageTitles: {
      1: "200+ Relationship Quotes for Strong Couples | LoveVerse",
      2: "Heartfelt Relationship Quotes About Love and Trust | LoveVerse",
      3: "Emotional Relationship Messages for Couples | LoveVerse",
      4: "Beautiful Relationship Sayings for Lasting Love | LoveVerse",
      5: "Inspiring Relationship Quotes for Strong Bonds | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover heartfelt relationship quotes, love and trust messages, commitment captions, emotional couple sayings, and inspiring words for building strong loving relationships.",
      2: "Heartfelt relationship quotes about love and trust that celebrate the foundation of every strong partnership and the beauty of mutual understanding.",
      3: "Emotional relationship messages for couples that express the depth of commitment, the joy of partnership, and the power of standing together through everything.",
      4: "Beautiful relationship sayings for lasting love that honor the journey of growing together and the strength found in true companionship.",
      5: "Inspiring relationship quotes for strong bonds that motivate couples to nurture their connection and cherish every moment of their shared journey.",
    },
    heroImage: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=500&fit=crop",
    ogImage: "https://www.myloveverse.com/images/relationship-og.jpg",
    keywords: ["relationship quotes", "love quotes", "relationship messages", "couple quotes", "commitment quotes", "trust quotes", "relationship captions", "love and relationship quotes"]
  },
  {
    dir: 'short-love-quotes',
    exportName: 'shortLoveQuotes',
    title: 'Short Love Quotes',
    tag: 'Short & Sweet Collection',
    pageTitles: {
      1: "300+ Short Love Quotes for Quick Romance | LoveVerse",
      2: "Cute Short Love Quotes for Everyday Love | LoveVerse",
      3: "Sweet Short Love Messages for Your Partner | LoveVerse",
      4: "Beautiful Short Love Captions for Couples | LoveVerse",
      5: "Powerful Short Love Sayings for True Love | LoveVerse",
      6: "Romantic Short Love Quotes for Him and Her | LoveVerse",
      7: "Adorable Short Love Notes for Soulmates | LoveVerse",
      8: "Heartfelt Short Love Quotes About Forever | LoveVerse",
      9: "Simple Short Love Words for Your Special One | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover sweet short love quotes, cute romantic messages, brief but powerful captions, tiny love sayings, and quick expressions of love perfect for any moment with your special someone.",
      2: "Cute short love quotes for everyday love that add a spark of romance to ordinary moments and remind your partner how much they mean to you.",
      3: "Sweet short love messages for your partner that pack a powerful emotional punch in just a few carefully chosen words.",
      4: "Beautiful short love captions for couples perfect for social media, photo captions, or quick little love notes that brighten someone's day.",
      5: "Powerful short love sayings for true love that prove the deepest emotions can be expressed in the simplest of words.",
      6: "Romantic short love quotes for him and her featuring concise yet heartfelt expressions of love that speak directly to the heart.",
      7: "Adorable short love notes for soulmates that capture the sweetness of romance in tiny, memorable phrases.",
      8: "Heartfelt short love quotes about forever that express eternal devotion in beautifully simple and memorable words.",
      9: "Simple short love words for your special one that are easy to remember but impossible to forget.",
    },
    heroImage: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1200&h=500&fit=crop",
    ogImage: "https://www.myloveverse.com/images/short-love-og.jpg",
    keywords: ["short love quotes", "short quotes", "love quotes", "cute love quotes", "sweet love quotes", "short love captions", "love sayings", "small love quotes"]
  },
  {
    dir: 'missing-you-quotes',
    exportName: 'missingYouQuotes',
    title: 'Missing You Quotes',
    tag: 'Missing You Collection',
    pageTitles: {
      1: "150+ Missing You Quotes for Long-Distance Love | LoveVerse",
      2: "Heartfelt Missing You Messages for Your Love | LoveVerse",
      3: "Emotional Missing You Captions for Soulmates | LoveVerse",
      4: "Touching Missing You Sayings for True Love | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover heartfelt missing you quotes, emotional long-distance love messages, I miss you captions for soulmates, and touching sayings that express the pain of separation from your loved one.",
      2: "Heartfelt missing you messages for your love that beautifully express the ache of distance and the strength of a bond that feels separation deeply.",
      3: "Emotional missing you captions for soulmates that capture the bittersweet feeling of loving someone from afar and counting days until you're together again.",
      4: "Touching missing you sayings for true love that turn the pain of separation into a powerful expression of enduring love and commitment.",
    },
    heroImage: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=1200&h=500&fit=crop",
    ogImage: "https://www.myloveverse.com/images/missing-you-og.jpg",
    keywords: ["missing you quotes", "I miss you quotes", "long distance love quotes", "missing someone quotes", "miss you messages", "love quotes", "separation quotes", "distance love quotes"]
  }
];

const relatedCollections = [
  {
    title: "Cute Love Quotes",
    label: "Romantic Collection",
    href: "/quotes/cute-love-quotes/1",
    desc: "Romantic love quotes, emotional captions, relationship sayings, and beautiful words for couples deeply in love.",
  },
  {
    title: "Heart Touching Quotes",
    label: "Emotional Collection",
    href: "/quotes/heart-touching-love-quotes/1",
    desc: "Deep emotional love messages, soulmate feelings, forever-love words and heartfelt romantic quotes.",
  },
  {
    title: "Love Proposal Quotes",
    label: "Proposal Collection",
    href: "/quotes/love-proposal-quotes/1",
    desc: "Beautiful proposal quotes, romantic confession lines, and emotional words for unforgettable moments.",
  },
  {
    title: "Long Distance Quotes",
    label: "Distance Collection",
    href: "/quotes/long-distance-love-quotes/1",
    desc: "Emotional long-distance relationship quotes, missing-you captions and soulmate connection messages.",
  },
  {
    title: "Good Morning Quotes",
    label: "Morning Collection",
    href: "/quotes/good-morning-love-quotes/1",
    desc: "Sweet good morning love quotes, romantic sunrise wishes and heartfelt morning captions.",
  },
  {
    title: "Marriage Quotes",
    label: "Forever Collection",
    href: "/quotes/marriage-quotes/1",
    desc: "Timeless marriage quotes, forever-love sayings, wedding captions and emotional couple messages.",
  },
];

const internalSiteLinks = [
  { title: "Proposal Ideas", href: "/proposal-ideas", desc: "Romantic proposal inspiration, surprise ideas, engagement plans and luxury proposal moments." },
  { title: "Travel Destinations", href: "/travel", desc: "Romantic getaways, honeymoon guides, proposal destinations and unforgettable travel experiences." },
  { title: "Love Stories", href: "/love-stories", desc: "True love stories, soulmate journeys, romantic memories and emotional relationship reads." },
  { title: "Love Games", href: "/love-games", desc: "Couple quizzes, love challenges and playful activities to deepen your bond." },
];

function generatePage(cfg) {
  const template = `import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { ${cfg.exportName} } from "../${cfg.exportName}";

const QUOTES_PER_PAGE = 40;

const pageTitles: Record<number, string> = ${JSON.stringify(cfg.pageTitles, null, 2).replace(/"(\d+)":/g, '$1:')};

const pageDescriptions: Record<number, string> = ${JSON.stringify(cfg.pageDescriptions, null, 2).replace(/"(\d+)":/g, '$1:')};

export async function generateStaticParams() {
  const totalPages = Math.ceil(${cfg.exportName}.length / QUOTES_PER_PAGE);
  return Array.from({ length: totalPages }, (_, i) => ({ page: String(i + 1) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = ${cfg.exportName}.slice(start, start + 3).join(" • ");
  const pageUrl = \`https://www.myloveverse.com/quotes/${cfg.dir}/\${page}\`;
  const title = pageTitles[currentPage] ?? \`${cfg.title} - Page \${currentPage} | LoveVerse\`;
  const description = pageDescriptions[currentPage] ?? \`Discover beautiful ${cfg.title.toLowerCase()}, romantic messages, and heartfelt wishes for couples. Page \${currentPage} of our collection. Featuring quotes like: \${quotesPreview}\`;

  return {
    title,
    description,
    keywords: ${JSON.stringify(cfg.keywords)},
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: "LoveVerse",
      images: [{ url: "${cfg.ogImage}", width: 1200, height: 630, alt: "${cfg.title} by LoveVerse" }],
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["${cfg.ogImage}"],
    },
  };
}

export default async function ${cfg.exportName.replace(/^\w/, c => c.toUpperCase()).replace(/Quotes$/, '')}QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = ${cfg.exportName}.slice(start, end);
  const totalPages = Math.ceil(${cfg.exportName}.length / QUOTES_PER_PAGE);
  const pageUrl = \`https://www.myloveverse.com/quotes/${cfg.dir}/\${page}\`;

  if (quotes.length === 0) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "${cfg.title}",
          description: "${cfg.pageDescriptions[1]}",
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
            { "@type": "ListItem", position: 3, name: "${cfg.title}", item: pageUrl },
          ],
        }),
      }} />
      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="${cfg.title}"
          description="${cfg.pageDescriptions[1]}"
          tag="${cfg.tag}"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/${cfg.dir}"
          isFirstPage={currentPage === 1}
          heroImage="${cfg.heroImage}"
        />
        <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-28 overflow-hidden">
          <div className="relative z-10 px-1">
            <div className="text-center max-w-6xl mx-auto mb-24">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 backdrop-blur border border-[#D4AF37]/20 shadow-sm text-[#6B7280] text-sm font-medium tracking-[0.15em] uppercase mb-8">
                ♡ More Romantic Collections
              </div>
              <h2 className="text-[32px] sm:text-[48px] md:text-[64px] lg:text-[78px] leading-[1] tracking-[-0.04em] font-serif text-[#1B1B1B] text-center">
                Explore More Love Quotes
              </h2>
              <p className="mt-6 text-[15px] sm:text-[18px] md:text-[22px] text-[#6B7280] leading-[1.8] max-w-4xl mx-auto font-light">
                Discover emotional soulmate messages, deep romantic feelings, heartfelt captions, forever-love sayings, and timeless words written for couples deeply in love.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {${JSON.stringify(relatedCollections)}.map((item) => (
                <Link key={item.title} href={item.href} className="group relative rounded-[24px] sm:rounded-[32px] border border-white/40 bg-white/70 backdrop-blur-2xl p-6 sm:p-8 lg:p-10 h-full flex flex-col shadow-sm hover:shadow-lg transition-all duration-700 hover:-translate-y-2">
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
            <div className="mt-20 rounded-[32px] border border-[#D4AF37]/10 bg-white/90 p-8 sm:p-10 lg:p-12 shadow-sm">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-10">
                  <p className="text-[#6B7280] uppercase tracking-[0.2em] text-xs font-medium mb-4">Discover More LoveVerse Sections</p>
                  <h3 className="text-3xl sm:text-4xl font-serif font-medium text-[#1B1B1B]">Explore other ways to celebrate love across the site</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {${JSON.stringify(internalSiteLinks)}.map((item) => (
                    <Link key={item.title} href={item.href} className="group rounded-3xl border border-[#EDE8E2] bg-[#FAF8F5] p-6 hover:bg-white transition duration-300">
                      <h4 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] mb-3 group-hover:text-[#D4AF37] transition">{item.title}</h4>
                      <p className="text-sm sm:text-base leading-7 text-[#6B7280] font-light">{item.desc}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-[#D4AF37] font-medium">Visit {item.title}<span>→</span></span>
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
}`;

  const dir = `src/app/quotes/${cfg.dir}/[page]`;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(`${dir}/page.tsx`, template);
  console.log(`✓ Created ${dir}/page.tsx`);
}

configs.forEach(generatePage);
console.log('\\nAll 7 pagination pages created successfully!');