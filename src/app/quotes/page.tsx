const pageUrl = "https://www.myloveverse.com/quotes";

// src/app/quotes/page.tsx

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react"

import Script from "next/script";

const quoteCategories = [
  {
    title: "Love Proposal Quotes",
    description:
      "Romantic proposal words, forever promises and magical love confessions.",
    href: "/quotes/love-proposal-quotes",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911169/gift-habeshaw-Fs_c9Dh4BZU-unsplash_y3g2u5.jpg",
    preview:
      "Will you make my life beautiful forever?",
    tag: "Forever Love",
    accent: "from-pink-500 to-rose-500",
  },

  {
    title: "Sad Quotes",
    description:
      "Heart-touching emotional quotes about heartbreak, pain and memories.",
    href: "/quotes/sad-love-quotes",
    image: 
"https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911168/m-T9THJMIIMPM-unsplash_qbbttd.jpg",    preview:
      "Some memories never stop hurting.",
    tag: "Heartbreak",
    accent: "from-violet-500 to-fuchsia-500",
  },

  {
    title: "Marriage Quotes",
    description:
      "Beautiful forever promises, soulmate emotions and wedding memories.",
    href: "/quotes/marriage-quotes",
    image:
    "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911169/drew-coffman-llWjwo200fo-unsplash_io4dng.jpg",
    preview:
      "Together is my favorite place forever.",
    tag: "Soulmates",
    accent: "from-amber-400 to-orange-500",
  },

  {
    title: "Friendship Quotes",
    description:
      "Beautiful friendship bonds, loyal memories and emotional connections.",
    href: "/quotes/friendship-love-quotes",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1400&auto=format&fit=crop",
    preview:
      "True friendship feels like home.",
    tag: "Best Friends",

    accent: "from-orange-400 to-pink-500",
  },

  {
    title: "Cute Quotes",
    description:
      "Adorable romantic lines, sweet relationship moments and lovable words.",
    href: "/quotes/cute-love-quotes",
    image:
    "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911169/meiying-ng-OrwkD-iWgqg-unsplash_uxfqm4.jpg",
    preview:
      "You are my favorite notification ",
    tag: "Cute Romance",
    accent: "from-pink-400 to-rose-500",
  },

  {
    title: "Anniversary Quotes",
    description:
      "Celebrate relationship milestones, forever moments and romantic memories.",
    href: "/quotes/anniversary-quotes",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1400&auto=format&fit=crop",
    preview:
      "Every year with you feels magical.",
    tag: "Anniversary Love",
    accent: "from-rose-400 to-red-500",
  },
  {
  title: "Heart Touching Quotes",
  description:
    "Deep emotional love words filled with unforgettable feelings and romantic emotions.",
  href: "/quotes/heart-touching-love-quotes",
  image:
"https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911167/oleg-illarionov-Oy2DiS1XXGc-unsplash_mt4qxk.jpg",
  preview:
    "Some souls stay connected no matter the distance.",
  tag: "Emotional Love",
  accent: "from-rose-500 to-pink-500",
},
{
  title: "Good Morning Quotes",
  description:
    "Sweet romantic morning wishes and beautiful wake-up messages for your loved one.",
  href: "/quotes/good-morning-love-quotes",
  image:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1400&auto=format&fit=crop",
  preview:
    "Every morning feels beautiful because of you.",
  tag: "Morning Romance",
  accent: "from-orange-400 to-pink-500",
},
{
  title: "Long Distance Quotes",
  description:
    "Heartfelt long distance relationship quotes about missing someone and forever love.",
  href: "/quotes/long-distance-love-quotes",
  image:
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911177/freestocks-mw6Onwg4frY-unsplash_izh5y6.jpg",
  preview:
    "Distance means so little when someone means everything.",
  tag: "Distance Love",
  accent: "from-violet-500 to-indigo-500",
},
{
  title: "Quotes For Husband",
  description:
    "Beautiful love quotes for husband, heartfelt wife to husband messages and romantic husband sayings.",
  href: "/quotes/quotes-for-husband",
  image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
  preview: "You are the anchor of my life and the love of my heart.",
  tag: "Husband Love",
  accent: "from-blue-500 to-indigo-500",
},
{
  title: "Quotes For Wife",
  description:
    "Sweet romantic quotes for wife, husband to wife messages and emotional love words for your better half.",
  href: "/quotes/quotes-for-wife",
  image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1400&auto=format&fit=crop",
  preview: "You are the woman my heart always dreamed of.",
  tag: "Wife Love",
  accent: "from-pink-400 to-rose-500",
},
{
  title: "Funny Anniversary Quotes",
  description:
    "Funny anniversary sayings, hilarious marriage quotes, and humorous couple captions for social media.",
  href: "/quotes/funny-anniversary-quotes",
  image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1400&auto=format&fit=crop",
  preview: "I still like you even after all these years.",
  tag: "Funny Love",
  accent: "from-yellow-400 to-orange-500",
},
{
  title: "Short Anniversary Captions",
  description:
    "Short sweet anniversary captions, brief love messages and concise romantic sayings for your special day.",
  href: "/quotes/short-anniversary-captions",
  image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1400&auto=format&fit=crop",
  preview: "Still in love, still together, still us.",
  tag: "Short Love",
  accent: "from-rose-400 to-pink-500",
},
{
  title: "Instagram Anniversary Captions",
  description:
    "Trendy Instagram anniversary captions, social media love quotes and hashtag-ready romantic posts.",
  href: "/quotes/instagram-anniversary-captions",
  image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1400&auto=format&fit=crop",
  preview: "Another year of us. Still my forever person.",
  tag: "Instagram Love",
  accent: "from-violet-400 to-purple-500",
},
{
  title: "Romantic Love Quotes",
  description:
    "Heartfelt romantic love quotes, soulmate messages and deep relationship captions for couples.",
  href: "/quotes/romantic-love-quotes",
  image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=1400&auto=format&fit=crop",
  preview: "Every moment with you feels like a beautiful dream.",
  tag: "Romantic Love",
  accent: "from-pink-500 to-rose-600",
},
{
  title: "Deep Love Quotes",
  description:
    "Soul-stirring deep love quotes, profound connection messages and emotional captions for true soulmates.",
  href: "/quotes/deep-love-quotes",
  image: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1400&auto=format&fit=crop",
  preview: "Your love reaches places in my heart I never knew existed.",
  tag: "Deep Love",
  accent: "from-indigo-500 to-purple-600",
},
{
  title: "I Love You Quotes",
  description:
    "Beautiful I love you quotes, romantic messages and emotional ways to express your love to someone special.",
  href: "/quotes/i-love-you-quotes",
  image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1400&auto=format&fit=crop",
  preview: "I love you not only for who you are but for who I am when I'm with you.",
  tag: "Love Expression",
  accent: "from-red-400 to-pink-500",
},
{
  title: "Soulmate Quotes",
  description:
    "Heartfelt soulmate quotes, twin flame messages and eternal love sayings for your one true love.",
  href: "/quotes/soulmate-quotes",
  image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
  preview: "Two souls, one heart, an unbreakable connection.",
  tag: "Soulmates",
  accent: "from-rose-500 to-pink-600",
},
{
  title: "Relationship Quotes",
  description:
    "Inspiring relationship quotes, love and trust messages, commitment captions and emotional couple sayings.",
  href: "/quotes/relationship-quotes",
  image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
  preview: "A strong relationship is built on trust, respect and an unshakable bond.",
  tag: "Relationship Love",
  accent: "from-blue-500 to-indigo-600",
},
{
  title: "Short Love Quotes",
  description:
    "Sweet short love quotes, cute romantic messages and powerful little captions perfect for any moment.",
  href: "/quotes/short-love-quotes",
  image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1400&auto=format&fit=crop",
  preview: "You are my sun, my moon, and all my stars.",
  tag: "Short & Sweet",
  accent: "from-yellow-400 to-orange-500",
},
{
  title: "Missing You Quotes",
  description:
    "Heartfelt missing you quotes, emotional long-distance love messages and I miss you captions for your loved one.",
  href: "/quotes/missing-you-quotes",
  image: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1400&auto=format&fit=crop",
  preview: "Distance means so little when someone means so much.",
  tag: "Missing You",
  accent: "from-violet-500 to-purple-600",
},
];

import { Metadata } from "next";
import SectionDivider from "@/components/common/SectionDivider";

export const metadata: Metadata = {
  title: "Love Quotes for Him, Her & Every Relationship Moment | LoveVerse",

  description:
    "Find love quotes for him and her, short captions, sad love quotes and anniversary words. Choose a collection and adapt a line to your own relationship.",

  keywords: [
    "love quotes",
    "romantic quotes",
    "romantic love quotes",
    "relationship quotes",
    "proposal quotes",
    "anniversary quotes",
    "cute love quotes",
    "heart touching love quotes",
    "sad love quotes",
    "good morning love quotes",
    "long distance love quotes",
    "friendship quotes",
    "marriage quotes",
    "romantic captions",
    "soulmate quotes",
    "deep love quotes",
    "i love you quotes",
    "short love quotes",
    "missing you quotes",
    "emotional love messages",
    "couple quotes",
    "love captions",
    "forever love sayings",
    "heartbreak quotes",
    "relationship captions",
    "quotes for husband",
    "quotes for wife",
    "funny anniversary quotes",
    "short anniversary captions",
    "instagram anniversary captions",
    "husband quotes from wife",
    "romantic quotes for wife",
    "anniversary captions for instagram",
  ],

  alternates: { canonical: pageUrl,
  },

  openGraph: {
    title:
      "Love Quotes for Him, Her & Every Relationship Moment | LoveVerse",

    description:
      "Discover proposal quotes, anniversary wishes, heartbreak feelings, cute relationship captions and unforgettable romantic emotions.",

    url:
      "https://www.myloveverse.com/quotes",

    siteName: "LoveVerse",

    images: [
      {
        url:
          "https://www.myloveverse.com/images/quotes-og.jpg",

        width: 1200,
        height: 630,

        alt:
          "Romantic Love Quotes by LoveVerse",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Love Quotes for Him, Her & Every Relationship Moment | LoveVerse",

    description:
      "Explore emotional love quotes, romantic captions, proposal sayings and unforgettable relationship messages.",

    images: [
      "https://www.myloveverse.com/images/quotes-og.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
export default function QuotesPage() {

  const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.myloveverse.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Quotes",
      item: "https://www.myloveverse.com/quotes",
    },
  ],
};
const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: quoteCategories.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.title,
    url: `https://www.myloveverse.com${item.href}`,
  })),
};

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(itemListSchema),
  }}
/>
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What are the best romantic love quotes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Romantic love quotes express deep feelings, affection and emotional connection between couples.",
      },
    },
    {
      "@type": "Question",
      name: "Where can I find proposal quotes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "LoveVerse offers proposal quotes, engagement messages and romantic proposal sayings.",
      },
    },
  ],
};
  return (
      <>
{/* JSON-LD SEO */}
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context":
        "https://schema.org",

      "@type":
        "CollectionPage",

      name:
        "Romantic Love Quotes Collection",

      description:
        "Explore romantic love quotes, proposal quotes, anniversary wishes, heartbreak messages, emotional captions and relationship sayings.",

      url:
        "https://www.myloveverse.com/quotes",

      publisher: {
        "@type":
          "Organization",

        name:
          "LoveVerse",

        url:
          "https://www.myloveverse.com",
      },
    }),
  }}
/>

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(breadcrumbSchema),
  }}
/>

    <main className="relative overflow-hidden bg-[#fff9fb] min-h-screen">

      {/* BACKGROUND */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-200/20 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-rose-200/20 blur-[140px] rounded-full" />

      <section className="relative px-4 sm:px-6 lg:px-10 pt-10 sm:pt-16 lg:pt-20 pb-24">
        <div className="max-w-[1600px] mx-auto">

          {/* HERO */}
          <div className="text-center max-w-6xl mx-auto mb-24">

            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-pink-100 text-pink-600 text-xs sm:text-sm font-black uppercase tracking-[0.2em] shadow-sm mb-8">
              ♡ Romantic Collections
            </div>

            <h1 className="text-[36px]
sm:text-[60px]
lg:text-[82px] sm:text-[72px] lg:text-[82px] leading-[0.9] tracking-[-2px] font-black text-[#09122C] mb-8">
              Quotes For
              <span className="block bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                Every Emotion
              </span>
            </h1>

            <p className="text-[18px] sm:text-[22px] leading-[1.6] text-[#5b6275] max-w-6xl mx-auto font-medium">
              Discover proposal quotes, anniversary wishes, emotional heartbreak
              lines, cute relationship words and unforgettable romantic feelings.
            </p>

          </div>

          <section className="max-w-6xl mx-auto px-6 pb-20 text-center">

  <h2 className="text-2xl md:text-5xl font-black text-[#09122C] mb-8">
    Romantic Quotes For Every Relationship
  </h2>

  <p className="text-16px leading-relaxed text-[#5b6275] max-w-6xl mx-auto">
    Discover thousands of romantic love quotes,
    proposal quotes, marriage quotes, anniversary wishes,
    soulmate messages, heartbreak quotes, long distance
    relationship quotes and emotional sayings designed to
    inspire every stage of your love story.
  </p>

</section>

          <section aria-labelledby="choose-love-quote" className="mb-12 rounded-3xl border border-pink-100 bg-white p-6 sm:p-10 text-[#09122C]">
            <h2 id="choose-love-quote" className="text-2xl font-bold">Choose a love quote that fits the moment</h2>
            <p className="mt-4 leading-relaxed">Start with what you want the other person to hear. A caption can be playful; a private note can name a memory; an anniversary card can acknowledge something you have worked through together. Choose the collection below that matches that purpose, then edit the wording until it sounds natural in your voice.</p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div><h3 className="font-bold">For an everyday message</h3><p className="mt-2 leading-relaxed">Use a short line and add a detail from today. Instead of sending only ?You make ordinary days special,? add ?especially our walk home in the rain.? A specific memory gives a familiar sentiment a personal meaning.</p><Link className="mt-2 inline-block underline" href="/quotes/short-love-quotes">Browse short love quotes</Link></div>
              <div><h3 className="font-bold">For an anniversary card</h3><p className="mt-2 leading-relaxed">Pair a line about commitment with one thing you appreciate about the past year and one plan for the next. Keep promises realistic: a weekly evening together says more than a promise that life will always be perfect.</p><Link className="mt-2 inline-block underline" href="/quotes/anniversary-quotes">Browse anniversary quotes</Link></div>
              <div><h3 className="font-bold">For a difficult goodbye</h3><p className="mt-2 leading-relaxed">Choose words that express your feelings without asking someone to return or reply. A quote can help with private journaling too. If the recipient has asked for space, keep the message in your notebook.</p><Link className="mt-2 inline-block underline" href="/quotes/sad-love-quotes">Browse sad love quotes</Link></div>
            </div>
            <p className="mt-6 text-sm leading-relaxed">These collections are writing inspiration. When sharing a quotation with a named author, check its attribution before publishing it; do not add a famous name to an unattributed line.</p>
          </section>

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 xl:gap-12">

            {quoteCategories.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="group relative overflow-hidden rounded-[28px] sm:rounded-[42px] bg-white border border-pink-100/80 shadow-[0_20px_60px_rgba(255,105,180,0.08)] hover:shadow-[0_30px_90px_rgba(255,105,180,0.16)] transition-all duration-700 hover:-translate-y-2"
              >

                {/* IMAGE */}
                <div className="relative h-[240px] sm:h-[300px] overflow-hidden">

                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="100vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09122C]/85 via-[#09122C]/20 to-transparent" />

                  {/* TAG */}
                  <div className="absolute top-6 left-6">
                    <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${item.accent} text-white text-xs font-black tracking-[0.15em] uppercase shadow-lg`}>
                      {item.tag}
                    </div>
                  </div>

                  {/* TITLE */}
                  <div className="absolute bottom-8 left-8 right-8">

<h2 className="
  text-[22px]
  sm:text-[26px]
  lg:text-[30px]
  leading-[1.1]
  tracking-[-1px]
  font-black
  text-white
  mb-3
">                      {item.title}
                    </h2>

                    <p className="
  text-white/80
  text-[13px]
  leading-[1.5]
  line-clamp-2
 font-medium">
                      {item.description}
                    </p>

                  </div>
                </div>

                {/* CONTENT */}
                <div className="relative p-5 sm:p-8 sm:p-10">

                  {/* PREVIEW */}
                  <div
  className="
    relative
    overflow-hidden
    rounded-[20px]
    border
    border-pink-100
    bg-gradient-to-br
    from-[#fff7fa]
    to-[#fff0f5]
    p-5
    sm:p-8
    mb-8
    min-h-[110px]
    sm:min-h-[140px]
    flex
    items-center
  "
>

                    <div className="absolute top-0 right-0 w-40 h-40 bg-pink-200/20 blur-3xl rounded-full" />

                   <p
  className="
    relative
    text-[#09122C]
    text-[15px]
    sm:text-[20px]
    leading-[1.5]
    font-black
    break-words
    overflow-hidden
  "
>
  “{item.preview}”
</p>

                  </div>

                  {/* FOOTER */}
<div className="flex items-center justify-between">

</div>
{/* MINIMAL BOTTOM */}
<div className="flex items-center justify-center pt-2">

  <div className="w-16 h-[3px] rounded-full bg-gradient-to-r from-pink-400 to-rose-400 opacity-70 group-hover:w-24 transition-all duration-500" />

</div>

                </div>

              </Link>
            ))}

          </div>

          <section className="max-w-6xl mx-auto px-6 py-24">

  <div className="max-w-6xl mx-auto text-center mb-14">
    <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.35em] text-pink-400 font-black mb-4">
      ♡ Continue Your Journey
    </p>
    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#09122C] leading-tight mb-6">
      Continue Your Love Story
    </h2>
    <p className="text-base sm:text-lg leading-[1.8] text-[#5b6275] max-w-6xl mx-auto">
      Discover proposal ideas, unforgettable love stories, luxury destinations and relationship inspiration curated for every chapter of your love story.
    </p>
  </div>

  <div className="grid gap-8 md:grid-cols-3">

    <Link
      href="/love-stories"
      className="group relative overflow-hidden rounded-[36px] min-h-[380px] sm:min-h-[420px] lg:min-h-[500px] shadow-[0_30px_80px_rgba(0,0,0,0.16)]"
    >
      <div className="absolute inset-0">
        <Image
          src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911838/everton-vila-AsahNlC0VhQ-unsplash_xcml4m.jpg"
          alt="Real love stories"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-10">
        <span className="text-xs uppercase tracking-[0.35em] text-rose-100 font-black mb-4 inline-block">
          REAL LOVE STORIES
        </span>
        <h3 className="text-3xl sm:text-[36px] leading-[1.05] tracking-[-0.03em] font-black text-white mb-4">
          True stories.
          <span className="block">Real emotions.</span>
          <span className="block">Unforgettable journeys.</span>
        </h3>
      </div>
    </Link>

    <Link
      href="/travel/honeymoon-destinations"
      className="group relative overflow-hidden rounded-[36px] min-h-[380px] sm:min-h-[420px] lg:min-h-[500px] shadow-[0_30px_80px_rgba(0,0,0,0.16)]"
    >
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop"
          alt="Romantic escapes"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-10">
        <span className="text-xs uppercase tracking-[0.35em] text-rose-100 font-black mb-4 inline-block">
          ROMANTIC ESCAPES
        </span>
        <h3 className="text-3xl sm:text-[36px] leading-[1.05] tracking-[-0.03em] font-black text-white mb-4">
          Luxury honeymoon guides,
          <span className="block">dream destinations,</span>
          <span className="block">couple travel inspiration.</span>
        </h3>
      </div>
    </Link>

    <Link
      href="/travel/proposal-destinations"
      className="group relative overflow-hidden rounded-[36px] min-h-[380px] sm:min-h-[420px] lg:min-h-[500px] shadow-[0_30px_80px_rgba(0,0,0,0.16)]"
    >
      <div className="absolute inset-0">
        <Image
          src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911838/datingscout-WB294UEtDhU-unsplash_o4zag3.jpg"
          alt="Proposal destinations"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-10">
        <span className="text-xs uppercase tracking-[0.35em] text-rose-100 font-black mb-4 inline-block">
          PROPOSAL DESTINATIONS
        </span>
        <h3 className="text-3xl sm:text-[36px] leading-[1.05] tracking-[-0.03em] font-black text-white">
          The world&apos;s most romantic
          <span className="block">places to ask the question.</span>
        </h3>
      </div>
    </Link>

  </div>

</section>
<SectionDivider/>

         
         {/* BOTTOM CINEMATIC CTA */}
<div className="mt-28 sm:mt-32">

  <div className="relative overflow-hidden rounded-[42px] border border-white/10 bg-[#071120]">

    {/* BACKGROUND IMAGE */}
    <div className="absolute inset-0">

      <Image
        src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1600&auto=format&fit=crop"
        alt="Romantic Love"
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#09122C]/95 via-[#09122C]/80 to-[#09122C]/90" />

    </div>

    {/* GLOW */}
    <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-pink-500/10 blur-[120px] rounded-full" />

    <div className="relative px-8 sm:px-14 lg:px-20 py-16 sm:py-20">

      <div className="max-w-6xl">

        {/* MINI BADGE */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl text-pink-300 text-[11px] sm:text-xs font-black tracking-[0.18em] uppercase mb-8">

          ♡ Romantic Feelings

        </div>

        {/* TITLE */}
        <h3 className="text-white text-[32px] sm:text-[64px] lg:text-[78px] leading-[0.95] tracking-[-2px] font-black mb-8">

          Every Love Story
          <span className="block text-pink-400">
            Deserves Beautiful Words
          </span>

        </h3>

        {/* DESCRIPTION */}
        <p className="text-white/70 text-[14px] sm:text-[22px] leading-[1.9] max-w-6xl font-medium">

          Explore emotional proposal quotes, anniversary wishes,
          heartbreak memories and unforgettable romantic feelings
          crafted for every beautiful relationship moment.

        </p>

      </div>

    </div>

  </div>

</div>
        </div>
      </section>
      <SectionDivider/>

      <section className="max-w-6xl mx-auto px-6 pb-28">

  <h2 className="text-4xl font-black text-[#09122C] mb-8">
    Best Romantic Quotes Collection Online
  </h2>

  <p className="text-lg leading-relaxed text-gray-700">
    LoveVerse features one of the largest collections of
    romantic quotes, proposal messages, anniversary wishes,
    relationship captions, soulmate sayings, emotional love
    messages and heartbreak quotes. Whether you are looking
    for Instagram captions, wedding wishes, romantic texts or
    heartfelt relationship quotes, you'll find inspiration
    for every emotion and every love story.
  </p>

</section>

    </main>
    </>
  );
}