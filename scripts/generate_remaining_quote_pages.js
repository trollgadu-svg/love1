const fs = require('fs');
const path = require('path');

const categories = [
  {
    slug: 'quotes-for-wife',
    title: 'Quotes For Wife',
    tag: 'Wife Collection',
    dataFile: 'quotesForWife',
    dataImport: '../quotesForWife',
    unsplashImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&h=630&fit=crop',
    keywords: ["quotes for wife", "love quotes for wife", "wife quotes", "romantic quotes for wife", "husband to wife quotes", "love messages for wife", "heartfelt wife quotes", "emotional quotes for wife"],
    seoDesc: 'Discover heartfelt quotes for wife, love messages for your wife, romantic wife quotes, emotional husband to wife sayings, and beautiful words to express your love.',
  },
  {
    slug: 'funny-anniversary-quotes',
    title: 'Funny Anniversary Quotes',
    tag: 'Funny Collection',
    dataFile: 'funnyAnniversaryQuotes',
    dataImport: '../funnyAnniversaryQuotes',
    unsplashImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=630&fit=crop',
    keywords: ["funny anniversary quotes", "humorous anniversary quotes", "funny marriage quotes", "hilarious anniversary wishes", "funny couple quotes", "anniversary jokes", "funny love quotes", "anniversary humor"],
    seoDesc: 'Discover funny anniversary quotes, hilarious marriage sayings, humorous couple captions, witty love messages, and playful anniversary wishes to make your partner smile.',
  },
  {
    slug: 'short-anniversary-captions',
    title: 'Short Anniversary Captions',
    tag: 'Caption Collection',
    dataFile: 'shortAnniversaryCaptions',
    dataImport: '../shortAnniversaryCaptions',
    unsplashImage: 'https://images.unsplash.com/photo-1462804993656-fac4ff489837?w=1200&h=630&fit=crop',
    keywords: ["short anniversary captions", "anniversary captions", "short love quotes", "sweet anniversary messages", "short romantic captions", "anniversary sayings", "cute anniversary captions", "short couple quotes"],
    seoDesc: 'Discover short anniversary captions, sweet love messages, concise romantic sayings, perfect Instagram captions, and brief heartfelt wishes for your anniversary celebration.',
  },
  {
    slug: 'instagram-captions',
    title: 'Instagram Anniversary Captions',
    tag: 'Social Collection',
    dataFile: 'instagramCaptions',
    dataImport: '../instagramCaptions',
    unsplashImage: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=630&fit=crop',
    keywords: ["instagram captions for anniversary", "anniversary captions for instagram", "instagram captions for couple", "social media captions anniversary", "couple instagram captions", "romantic captions for instagram", "hashtag captions anniversary", "instagram love captions"],
    seoDesc: 'Discover Instagram captions for anniversary, social media love quotes, hashtag-ready romantic messages, couple captions for Instagram, and beautiful anniversary posts.',
  },
];

function generatePageFile(cat) {
  return `import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "500+ ${cat.title} | LoveVerse",
  description: "${cat.seoDesc}",
  keywords: ${JSON.stringify(cat.keywords)},
  alternates: { canonical: "https://www.myloveverse.com/quotes/${cat.slug}" },
  openGraph: {
    title: "500+ ${cat.title} | LoveVerse",
    description: "${cat.seoDesc}",
    url: "https://www.myloveverse.com/quotes/${cat.slug}",
    siteName: "LoveVerse",
    images: [{ url: "${cat.unsplashImage}", width: 1200, height: 630, alt: "${cat.title} by LoveVerse" }],
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "500+ ${cat.title} | LoveVerse", description: "${cat.seoDesc}", images: ["${cat.unsplashImage}"] },
};

export default function Page() { redirect("/quotes/${cat.slug}/1"); }
`;
}

const pageTemplates = {
  'quotes-for-wife': {
    titles: { 1: `500+ Romantic Quotes For Wife | LoveVerse`, 2: `Heartfelt Love Quotes For Wife | LoveVerse`, 3: `Emotional Husband to Wife Quotes | LoveVerse`, 4: `Deep Romantic Wife Quotes | LoveVerse` },
    descriptions: { 1: `Discover heartfelt quotes for wife, love messages for your wife, romantic wife quotes, emotional husband to wife sayings, and beautiful words to express your love.`, 2: `Heartfelt love quotes for wife that express deep gratitude, appreciation, and the beautiful bond you share with your life partner.`, 3: `Emotional husband to wife quotes that capture the deepest feelings of love, commitment, and the joy of being married to your best friend.`, 4: `Deep romantic wife quotes celebrating the strength of your marriage, the beauty of growing together, and the forever love you share.` },
    seo: [
      { heading: `Romantic Quotes For Wife`, text: `Find beautiful romantic quotes for wife that express your deepest love and appreciation. These heartfelt messages celebrate the bond you share with your life partner and the joy of being married to your best friend.` },
      { heading: `Love Messages For Your Wife`, text: `Send touching love messages for your wife that make her feel cherished and valued. Whether it's a special occasion or an ordinary day, these words will warm her heart and strengthen your connection.` },
      { heading: `Emotional Husband to Wife Quotes`, text: `Emotional husband to wife quotes capture the depth of your feelings and the gratitude you have for having her in your life. Use these quotes to express what your heart truly feels.` },
      { heading: `How Wife Quotes Strengthen Marriages`, text: `Expressing love through words is a powerful way to nurture your marriage. When husbands share thoughtful wife quotes, they reinforce appreciation, deepen emotional intimacy, and celebrate the partnership they've built together.` },
      { heading: `Using Wife Quotes In Cards, Letters and Captions`, text: `Wife quotes shine in anniversary cards, surprise love notes, social media captions, and everyday text messages. Each quote here is crafted to make your words feel genuine, touching, and perfectly suited to the woman you love.` },
    ],
    faq: [
      { q: `What are the best quotes for wife?`, a: `The best quotes for wife are heartfelt, sincere, and reflect the unique bond you share. Choose quotes that honor her role in your life, celebrate her love, and express gratitude for the memories you've created together.` },
      { q: `How do I express love to my wife through words?`, a: `Express love to your wife through words by choosing quotes that resonate with your relationship. Whether it's appreciation for her support, admiration for her character, or gratitude for her love, heartfelt words strengthen your bond.` },
      { q: `What are romantic wife quotes for anniversary?`, a: `Romantic wife quotes for anniversary celebrate the journey you've shared, the love that has grown, and the future you look forward to building together. They express deep appreciation and commitment.` },
      { q: `Can wife quotes be used in everyday messages?`, a: `Absolutely. Sending a thoughtful wife quote in an everyday text or note can brighten her day and remind her of your love. Small gestures of appreciation go a long way in a marriage.` },
      { q: `What makes a wife quote memorable?`, a: `The most memorable wife quotes combine emotional honesty with relatable experiences. Quotes that reflect your unique story and genuine feelings will resonate deeply and be remembered.` },
      { q: `How can I make my wife feel special with words?`, a: `Choose quotes that speak to her specific qualities—her grace, kindness, beauty, or dedication. Personalize the message to reflect what you love most about her for a truly special touch.` },
      { q: `Are there short quotes for wife?`, a: `Yes, short wife quotes are perfect for quick messages, social media captions, or adding a loving touch to a simple note. Even a few words can carry deep meaning.` },
      { q: `What are emotional quotes for wife from husband?`, a: `Emotional quotes for wife from husband express gratitude, appreciation, and the deep love that grows through years of marriage. They honor the journey and the bond you share.` },
    ],
  },
  'funny-anniversary-quotes': {
    titles: { 1: `500+ Funny Anniversary Quotes & Humorous Marriage Sayings | LoveVerse`, 2: `Hilarious Anniversary Wishes For Couples | LoveVerse`, 3: `Funny Marriage Quotes & Couple Humor | LoveVerse`, 4: `Witty Anniversary Captions & Jokes | LoveVerse` },
    descriptions: { 1: `Discover funny anniversary quotes, hilarious marriage sayings, humorous couple captions, witty love messages, and playful anniversary wishes to make your partner smile.`, 2: `Hilarious anniversary wishes for couples that celebrate the fun side of marriage with laughter, inside jokes, and playful reminders of why you love each other.`, 3: `Funny marriage quotes and couple humor that capture the real, unfiltered joy of being married to your best friend and favorite person to annoy.`, 4: `Witty anniversary captions and jokes that bring laughter to your celebration and remind your partner that love is better when it's filled with joy.` },
    seo: [
      { heading: `Funny Anniversary Quotes`, text: `Find the best funny anniversary quotes that celebrate the joy, laughter, and playful moments of marriage. These hilarious sayings capture the real, unfiltered beauty of spending a lifetime with your favorite person.` },
      { heading: `Hilarious Marriage Sayings`, text: `Share hilarious marriage sayings that make your partner laugh and remind them how much fun life together really is. From snoring to stealing blankets, these quotes cover the funny side of forever.` },
      { heading: `Humorous Couple Captions`, text: `Use these humorous couple captions for your social media posts, anniversary cards, or just to brighten your partner's day. A little laughter goes a long way in keeping love strong.` },
      { heading: `Why Laughter Matters in Marriage`, text: `Laughter is one of the strongest bonds in a relationship. Couples who laugh together stay together longer, and funny anniversary quotes celebrate exactly that joyful connection that makes marriage special.` },
      { heading: `Using Funny Quotes In Cards and Messages`, text: `Funny quotes are perfect for anniversary cards, text messages, and social media captions. They add a lighthearted touch that shows your love doesn't take itself too seriously.` },
    ],
    faq: [
      { q: `What are the best funny anniversary quotes?`, a: `The best funny anniversary quotes are those that reflect your unique relationship humor. Whether it's inside jokes or playful teasing, the right quote will make your partner laugh and feel loved.` },
      { q: `How can I make my anniversary message funny?`, a: `Add a humorous quote that relates to your relationship—mention quirks, shared habits, or funny moments. Keep it lighthearted and loving for the perfect balance of humor and romance.` },
      { q: `What are funny marriage quotes for couples?`, a: `Funny marriage quotes capture the everyday humor of married life—from blanket stealing to snoring, from fridge raiding to finishing each other's sentences.` },
      { q: `Can funny quotes be romantic too?`, a: `Absolutely. The best relationships are built on laughter and love. Funny quotes that show affection while making your partner smile are both romantic and hilarious.` },
      { q: `What are the best humorous anniversary captions?`, a: `The best humorous anniversary captions are short, witty, and relatable. They capture the joy of being married without being too serious, perfect for Instagram or a card.` },
      { q: `Are funny anniversary wishes appropriate?`, a: `Yes! Funny anniversary wishes are perfect for couples who share a sense of humor. They celebrate the joy of your relationship and the laughter that keeps you together.` },
      { q: `How do I choose a funny anniversary quote?`, a: `Choose one that matches your partner's sense of humor and reflects something true about your relationship. The best funny quotes feel personal and genuine.` },
      { q: `What makes a funny anniversary message memorable?`, a: `A memorable funny anniversary message combines humor with heart. It makes your partner laugh while also reminding them how much they mean to you.` },
    ],
  },
  'short-anniversary-captions': {
    titles: { 1: `500+ Short Anniversary Captions & Sweet Love Messages | LoveVerse`, 2: `Cute Short Anniversary Captions For Instagram | LoveVerse`, 3: `Concise Romantic Sayings & Short Love Quotes | LoveVerse`, 4: `Sweet Anniversary Messages & Brief Love Notes | LoveVerse` },
    descriptions: { 1: `Discover short anniversary captions, sweet love messages, concise romantic sayings, perfect Instagram captions, and brief heartfelt wishes for your anniversary celebration.`, 2: `Cute short anniversary captions for Instagram that pack all the emotion of your love into just a few beautiful words. Perfect for your anniversary post.`, 3: `Concise romantic sayings and short love quotes that deliver powerful emotions in just a few words. Ideal for cards, captions, and quick love notes.`, 4: `Sweet anniversary messages and brief love notes that say everything you feel in the most beautiful and concise way possible.` },
    seo: [
      { heading: `Short Anniversary Captions`, text: `Find the perfect short anniversary captions that say everything you feel in just a few beautiful words. These concise messages are ideal for social media, cards, and quick love notes.` },
      { heading: `Sweet Love Messages`, text: `Send sweet love messages that warm your partner's heart. Short and meaningful, these messages capture the essence of your love and appreciation in a few carefully chosen words.` },
      { heading: `Best Captions For Anniversary Instagram Posts`, text: `These short captions are perfect for your anniversary Instagram posts. They pair beautifully with photos and deliver maximum emotion with minimum words.` },
      { heading: `Why Short Quotes Are So Powerful`, text: `Short quotes have a unique way of cutting straight to the heart. In just a few words, they can express deep love, gratitude, and commitment with clarity and elegance.` },
      { heading: `Using Short Captions In Cards and Letters`, text: `Short captions are perfect for anniversary cards, love letters, and even everyday notes. They add a touch of romance that feels both intentional and effortless.` },
    ],
    faq: [
      { q: `What are the best short anniversary captions?`, a: `The best short anniversary captions are heartfelt, concise, and capture the essence of your relationship in just a few words. They're perfect for Instagram and cards.` },
      { q: `How do I write a short anniversary caption?`, a: `Focus on the most important feeling you want to express—love, gratitude, or joy—and say it simply. A few genuine words are more powerful than a long message.` },
      { q: `What are sweet anniversary messages for husband?`, a: `Sweet anniversary messages for husband express love, appreciation, and the joy of sharing life together in a few heartfelt words that speak directly to his heart.` },
      { q: `What are cute anniversary captions for wife?`, a: `Cute anniversary captions for wife celebrate her love, beauty, and the happiness she brings to your life. Short and sweet, they're perfect for any occasion.` },
      { q: `Can short captions be used for Instagram?`, a: `Absolutely. Short captions are ideal for Instagram because they let your photos speak while adding a touch of romantic context.` },
      { q: `What makes a short anniversary quote special?`, a: `A short anniversary quote is special because it distills your feelings into a few powerful words. It's memorable, shareable, and always heartfelt.` },
      { q: `How many words should a short caption be?`, a: `Short captions typically range from 3 to 15 words. The key is to be concise while still conveying genuine emotion and meaning.` },
      { q: `Are short captions good for anniversary cards?`, a: `Yes, short captions are perfect for anniversary cards. They add a touch of elegance and romance without overwhelming the personal message you want to write.` },
    ],
  },
  'instagram-captions': {
    titles: { 1: `500+ Instagram Anniversary Captions & Social Media Love Quotes | LoveVerse`, 2: `Best Instagram Captions For Anniversary Posts | LoveVerse`, 3: `Hashtag-Ready Romantic Captions For Couples | LoveVerse`, 4: `Couple Instagram Captions & Love Hashtags | LoveVerse` },
    descriptions: { 1: `Discover Instagram captions for anniversary, social media love quotes, hashtag-ready romantic messages, couple captions for Instagram, and beautiful anniversary posts.`, 2: `Best Instagram captions for anniversary posts that are perfect for sharing your love story with the world. Complete with hashtags for maximum reach.`, 3: `Hashtag-ready romantic captions for couples that combine beautiful words with popular hashtags to make your anniversary post shine on social media.`, 4: `Couple Instagram captions and love hashtags that capture the beauty of your relationship and help your anniversary post reach more people.` },
    seo: [
      { heading: `Instagram Anniversary Captions`, text: `Find the perfect Instagram anniversary captions with hashtags that make your anniversary post beautiful, meaningful, and discoverable. These captions are crafted to pair perfectly with your photos.` },
      { heading: `Social Media Love Quotes`, text: `Share social media love quotes that express your feelings while engaging your followers. These captions combine romance with social media savvy for the perfect anniversary post.` },
      { heading: `Hashtag-Ready Anniversary Posts`, text: `These captions come with ready-to-use hashtags that help your anniversary post reach a wider audience. Express your love and grow your engagement at the same time.` },
      { heading: `Why Good Captions Matter For Social Media`, text: `A thoughtful caption transforms a simple photo into a meaningful post. For anniversary content, the right words can inspire others, celebrate your love, and create lasting memories.` },
      { heading: `Using Hashtags To Share Your Love Story`, text: `Hashtags help your love story reach people who appreciate romantic content. Using the right hashtags with beautiful captions makes your anniversary post both personal and shareable.` },
    ],
    faq: [
      { q: `What are the best Instagram captions for anniversary?`, a: `The best Instagram captions for anniversary combine heartfelt words with relevant hashtags. They express your love while making your post discoverable to a wider audience.` },
      { q: `How do I write an anniversary caption for Instagram?`, a: `Start with a heartfelt message about your love, add a few emojis for personality, and finish with relevant hashtags. Keep it authentic and true to your relationship.` },
      { q: `What hashtags should I use for anniversary posts?`, a: `Use a mix of popular hashtags like #AnniversaryLove and #CoupleGoals along with more specific ones like #AnniversaryCaptions and #LoveQuotes for better reach.` },
      { q: `Can I use emojis in anniversary captions?`, a: `Yes, emojis add personality and emotion to your captions. Heart emojis, sparkles, and celebration emojis pair perfectly with anniversary messages.` },
      { q: `How long should an Instagram anniversary caption be?`, a: `Instagram captions can be any length, but anniversary posts typically work best with 1-3 sentences plus a few hashtags. Short and sweet is often more effective.` },
      { q: `What are romantic captions for couple photos?`, a: `Romantic captions for couple photos celebrate your bond, express your love, and complement the visual story your photo tells. Choose words that feel authentic to your relationship.` },
      { q: `Are there specific hashtags for anniversary posts?`, a: `Yes, popular anniversary hashtags include #Anniversary, #AnniversaryLove, #CoupleGoals, #LoveWins, and #HappilyEverAfter along with more niche relationship hashtags.` },
      { q: `How do I make my anniversary post stand out?`, a: `Combine a beautiful photo with a genuine caption and well-chosen hashtags. Personal touches like inside jokes or specific memories make your post uniquely yours.` },
    ],
  },
};

// Generate all main redirect pages
categories.forEach(cat => {
  const pageContent = generatePageFile(cat);
  const pagePath = `src/app/quotes/${cat.slug}/page.tsx`;
  fs.writeFileSync(pagePath, pageContent, 'utf8');
  console.log(`Created: ${pagePath}`);
});

// Generate all [page] route files
categories.forEach(cat => {
  const dataFile = cat.dataFile;
  const dataImport = cat.dataImport;

  const template = pageTemplates[cat.slug];
  const titles = JSON.stringify(template.titles);
  const descriptions = JSON.stringify(template.descriptions);
  const seo = JSON.stringify(template.seo);
  const faq = JSON.stringify(template.faq);
  const keywords = JSON.stringify(cat.keywords);

  const relatedLinks = categories.filter(c => c.slug !== cat.slug).map(c => ({
    title: c.title,
    label: c.tag,
    href: `/quotes/${c.slug}/1`,
    desc: c.seoDesc,
  }));

  // Add some other popular quote collections
  relatedLinks.push(
    { title: "Anniversary Quotes", label: "Anniversary Collection", href: "/quotes/anniversary-quotes/1", desc: "Romantic anniversary quotes, soulmate messages, forever love captions and emotional relationship wishes." },
    { title: "Cute Love Quotes", label: "Romantic Collection", href: "/quotes/cute-love-quotes/1", desc: "Romantic love quotes, emotional captions, relationship sayings, and beautiful words for couples deeply in love." }
  );

  const relatedLinksJSON = JSON.stringify(relatedLinks);

  const content = `import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { ${dataFile} } from "${dataImport}";

const QUOTES_PER_PAGE = 40;

const pageTitles: Record<number, string> = ${titles};

const pageDescriptions: Record<number, string> = ${descriptions};

const seoSections = ${seo};

const faqItems = ${faq};

export async function generateStaticParams() {
  const totalPages = Math.ceil(${dataFile}.length / QUOTES_PER_PAGE);
  if (totalPages <= 0) return [{ page: "1" }];
  return Array.from({ length: totalPages }, (_, i) => ({ page: String(i + 1) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = ${dataFile}.slice(start, start + 3).join(" • ");
  const pageUrl = \`https://www.myloveverse.com/quotes/${cat.slug}/\${page}\`;
  const title = pageTitles[currentPage] ?? \`${cat.title} - Page \${currentPage} | LoveVerse\`;
  const description = pageDescriptions[currentPage] ?? \`Discover beautiful ${cat.slug.replace(/-/g, ' ')}, romantic messages, and heartfelt wishes. Page \${currentPage} of our collection. Featuring quotes like: \${quotesPreview}\`;

  return {
    title,
    description,
    keywords: ${keywords},
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "${cat.unsplashImage}", width: 1200, height: 630, alt: "${cat.title} by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["${cat.unsplashImage}"] },
  };
}

export default async function QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = ${dataFile}.slice(start, end);
  const totalPages = Math.ceil(${dataFile}.length / QUOTES_PER_PAGE);
  const pageUrl = \`https://www.myloveverse.com/quotes/${cat.slug}/\${page}\`;

  if (quotes.length === 0) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "500+ ${cat.title}",
          description: "${cat.seoDesc}",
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
            { "@type": "ListItem", position: 3, name: "${cat.title}", item: pageUrl },
          ],
        }),
      }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="${cat.title}"
          description="${cat.seoDesc}"
          tag="${cat.tag}"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/${cat.slug}"
          isFirstPage={currentPage === 1}
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={${keywords}}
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
              {${relatedLinksJSON}.map((item) => (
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

            <div className="mt-20 rounded-[32px] border border-[#D4AF37]/10 bg-white/90 p-8 sm:p-10 lg:p-12 shadow-sm">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-10">
                  <p className="text-[#6B7280] uppercase tracking-[0.2em] text-xs font-medium mb-4">Discover More LoveVerse Sections</p>
                  <h3 className="text-3xl sm:text-4xl font-serif font-medium text-[#1B1B1B]">Explore other ways to celebrate love across the site</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {[
                    { title: "Proposal Ideas", href: "/proposal-ideas", desc: "Romantic proposal inspiration, surprise ideas, engagement plans and luxury proposal moments." },
                    { title: "Travel Destinations", href: "/travel", desc: "Romantic getaways, honeymoon guides, proposal destinations and unforgettable travel experiences." },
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
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
`;

  const pagePath = `src/app/quotes/${cat.slug}/[page]/page.tsx`;
  fs.writeFileSync(pagePath, content, 'utf8');
  console.log(`Created: ${pagePath}`);
});

console.log('All pages generated successfully!');