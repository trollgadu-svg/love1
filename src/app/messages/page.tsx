const pageUrl = "https://www.myloveverse.com/messages";

// src/app/messages/page.tsx

import Link from "next/link";
import { ArrowRight, Heart, Sunrise, Moon, Sparkles, Gift, Users, Star } from "lucide-react"
import { getSEOTitle } from '@/lib/seo-utils';
import Script from "next/script";
import { Metadata } from "next";
import SectionDivider from "@/components/common/SectionDivider";

const optimizedTitle = getSEOTitle(__filename);

interface MessageCategory {
  title: string;
  description: string;
  href: string;
  tag: string;
  accent: string;
  count: number;
}

const messageCategories: MessageCategory[] = [
  // Daily Messages
  {
    title: optimizedTitle || "5000+ Romantic Love Messages & Heartfelt Texts | LoveVerse",
    description: "Sweet romantic morning wishes and beautiful wake-up messages",
    href: "/messages/good-morning-messages",
    tag: "Morning Romance",
    accent: "from-orange-400 to-pink-500",
    count: 150,
  },
  {
    title: "Good Night Messages",
    description: "Heartfelt good night texts, sweet dreams wishes and romantic evening messages",
    href: "/messages/good-night-messages",
    tag: "Night Love",
    accent: "from-indigo-500 to-purple-600",
    count: 150,
  },
  {
    title: "Thinking of You Messages",
    description: "Sweet thinking of you texts, random love notes and unexpected romantic messages",
    href: "/messages/thinking-of-you-messages",
    tag: "Sweet Thoughts",
    accent: "from-rose-400 to-pink-500",
    count: 150,
  },
  {
    title: "Miss You Messages",
    description: "Emotional missing you texts, long-distance love messages and heartfelt I miss you notes",
    href: "/messages/miss-you-messages",
    tag: "Missing You",
    accent: "from-violet-500 to-purple-600",
    count: 150,
  },

  // Romantic Messages
  {
    title: "Love Messages",
    description: "Heartfelt love messages, romantic texts and emotional words for your special someone",
    href: "/messages/love-messages",
    tag: "Love Notes",
    accent: "from-pink-500 to-rose-600",
    count: 150,
  },
  {
    title: "Romantic Messages",
    description: "Deep romantic texts, passionate love notes and heartfelt relationship messages",
    href: "/messages/romantic-messages",
    tag: "Romance",
    accent: "from-red-400 to-pink-500",
    count: 150,
  },
  {
    title: "Deep Love Messages",
    description: "Profound deep love texts, soul connection messages and heartfelt emotional notes",
    href: "/messages/deep-love-messages",
    tag: "Deep Love",
    accent: "from-indigo-500 to-purple-600",
    count: 150,
  },
  {
    title: "Soulmate Messages",
    description: "Heartfelt soulmate texts, twin flame messages and eternal love notes",
    href: "/messages/soulmate-messages",
    tag: "Soulmates",
    accent: "from-rose-500 to-pink-600",
    count: 150,
  },
  {
    title: "I Love You Messages",
    description: "Beautiful I love you texts, romantic love confessions and heartfelt ways to say I love you",
    href: "/messages/i-love-you-messages",
    tag: "Love Expression",
    accent: "from-red-400 to-pink-500",
    count: 150,
  },
  {
    title: "Emotional Love Messages",
    description: "Deep emotional love texts, heartfelt feelings and soul-stirring messages",
    href: "/messages/emotional-love-messages",
    tag: "Emotional",
    accent: "from-violet-500 to-purple-600",
    count: 150,
  },

  // Special Occasions
  {
    title: "Birthday Messages for Boyfriend",
    description: "Sweet birthday texts for boyfriend, romantic wishes and heartfelt messages",
    href: "/messages/birthday-messages-for-boyfriend",
    tag: "Boyfriend Love",
    accent: "from-blue-500 to-indigo-500",
    count: 150,
  },
  {
    title: "Birthday Messages for Girlfriend",
    description: "Romantic birthday texts for girlfriend, sweet wishes and heartfelt messages",
    href: "/messages/birthday-messages-for-girlfriend",
    tag: "Girlfriend Love",
    accent: "from-pink-400 to-rose-500",
    count: 149,
  },
  {
    title: "Birthday Messages for Husband",
    description: "Heartfelt birthday texts for husband, loving wishes and emotional messages",
    href: "/messages/birthday-messages-for-husband",
    tag: "Husband Love",
    accent: "from-indigo-500 to-blue-600",
    count: 150,
  },
  {
    title: "Birthday Messages for Wife",
    description: "Romantic birthday texts for wife, loving wishes and heartfelt messages",
    href: "/messages/birthday-messages-for-wife",
    tag: "Wife Love",
    accent: "from-rose-400 to-pink-600",
    count: 150,
  },
  {
    title: "Anniversary Messages",
    description: "Romantic anniversary texts, wedding anniversary wishes and heartfelt celebration messages",
    href: "/messages/anniversary-messages",
    tag: "Anniversary",
    accent: "from-rose-400 to-red-500",
    count: 150,
  },
  {
    title: "Wedding Anniversary Messages",
    description: "Beautiful wedding anniversary wishes, couple celebration texts and romantic marriage messages",
    href: "/messages/wedding-anniversary-messages",
    tag: "Wedding Love",
    accent: "from-pink-400 to-rose-500",
    count: 149,
  },
  {
    title: "Valentine Messages",
    description: "Romantic Valentine's Day texts, love messages and heartfelt wishes",
    href: "/messages/valentine-messages",
    tag: "Valentine",
    accent: "from-red-400 to-pink-500",
    count: 150,
  },
  {
    title: "Proposal Messages",
    description: "Romantic proposal texts, engagement messages and heartfelt will-you-marry-me notes",
    href: "/messages/proposal-messages",
    tag: "Proposal",
    accent: "from-pink-500 to-rose-600",
    count: 150,
  },
  {
    title: "Engagement Messages",
    description: "Heartfelt engagement wishes, congratulations texts and romantic engagement celebration messages",
    href: "/messages/engagement-messages",
    tag: "Engagement",
    accent: "from-rose-400 to-red-500",
    count: 150,
  },
  {
    title: "Wedding Wishes",
    description: "Beautiful wedding wishes, congratulatory messages and heartfelt blessings",
    href: "/messages/wedding-wishes",
    tag: "Wedding",
    accent: "from-rose-500 to-pink-600",
    count: 150,
  },
  {
    title: "Marriage Wishes",
    description: "Heartfelt marriage wishes, couple blessings and romantic messages for newlyweds",
    href: "/messages/marriage-wishes",
    tag: "Marriage",
    accent: "from-amber-400 to-rose-500",
    count: 150,
  },

  // Relationship Support
  {
    title: "Sorry Messages",
    description: "Heartfelt apology messages, sorry texts for partner and emotional forgiveness notes",
    href: "/messages/sorry-messages",
    tag: "Apology",
    accent: "from-blue-400 to-indigo-500",
    count: 150,
  },
  {
    title: "Apology Messages",
    description: "Sincere apology texts, regret messages and heartfelt sorry notes",
    href: "/messages/apology-messages",
    tag: "Forgiveness",
    accent: "from-sky-400 to-blue-500",
    count: 150,
  },
  {
    title: "Thank You Love Messages",
    description: "Grateful thank you messages for partner, appreciation texts and heartfelt gratitude notes",
    href: "/messages/thank-you-love-messages",
    tag: "Gratitude",
    accent: "from-amber-400 to-orange-500",
    count: 150,
  },
  {
    title: "Appreciation Messages",
    description: "Heartfelt appreciation texts, gratitude messages and loving thank you notes",
    href: "/messages/appreciation-messages",
    tag: "Appreciation",
    accent: "from-yellow-400 to-amber-500",
    count: 150,
  },
  {
    title: "Good Luck Messages",
    description: "Encouraging good luck texts, supportive messages and loving wishes",
    href: "/messages/good-luck-messages",
    tag: "Encouragement",
    accent: "from-green-400 to-emerald-500",
    count: 150,
  },
  {
    title: "Get Well Soon Love Messages",
    description: "Heartfelt get well soon texts, loving recovery wishes and caring messages",
    href: "/messages/get-well-soon-love-messages",
    tag: "Care & Love",
    accent: "from-teal-400 to-cyan-500",
    count: 150,
  },
  {
    title: "Congratulations Messages",
    description: "Heartfelt congratulations texts, proud partner messages and celebration wishes",
    href: "/messages/congratulations-messages",
    tag: "Celebration",
    accent: "from-yellow-400 to-orange-500",
    count: 150,
  },
  {
    title: "Breakup Messages",
    description: "Heartfelt breakup texts, moving on messages and emotional goodbye notes",
    href: "/messages/breakup-messages",
    tag: "Heartbreak",
    accent: "from-gray-500 to-slate-600",
    count: 150,
  },

  // For Him & For Her
  {
    title: "Morning Texts for Her",
    description: "Sweet good morning texts for her, romantic wake-up messages and loving notes",
    href: "/messages/morning-texts-for-her",
    tag: "For Her",
    accent: "from-pink-400 to-rose-500",
    count: 149,
  },
  {
    title: "Morning Texts for Him",
    description: "Sweet good morning texts for him, romantic wake-up messages and loving notes",
    href: "/messages/morning-texts-for-him",
    tag: "For Him",
    accent: "from-blue-400 to-indigo-500",
    count: 150,
  },
  {
    title: "Night Texts for Her",
    description: "Sweet good night texts for her, romantic evening messages and loving bedtime notes",
    href: "/messages/night-texts-for-her",
    tag: "Night For Her",
    accent: "from-indigo-400 to-purple-500",
    count: 150,
  },
  {
    title: "Night Texts for Him",
    description: "Sweet good night texts for him, romantic evening messages and loving bedtime notes",
    href: "/messages/night-texts-for-him",
    tag: "Night For Him",
    accent: "from-blue-400 to-indigo-500",
    count: 150,
  },
  {
    title: "Paragraphs for Boyfriend",
    description: "Heartfelt long paragraphs for boyfriend, emotional love letters and deep messages",
    href: "/messages/paragraphs-for-boyfriend",
    tag: "For Boyfriend",
    accent: "from-blue-500 to-indigo-600",
    count: 92,
  },
  {
    title: "Paragraphs for Girlfriend",
    description: "Heartfelt long paragraphs for girlfriend, emotional love letters and deep messages",
    href: "/messages/paragraphs-for-girlfriend",
    tag: "For Girlfriend",
    accent: "from-pink-400 to-rose-500",
    count: 75,
  },
  {
    title: "Paragraphs for Husband",
    description: "Heartfelt long paragraphs for husband, emotional love notes and deep messages",
    href: "/messages/paragraphs-for-husband",
    tag: "For Husband",
    accent: "from-indigo-500 to-blue-600",
    count: 84,
  },
  {
    title: "Paragraphs for Wife",
    description: "Heartfelt long paragraphs for wife, emotional love notes and deep messages",
    href: "/messages/paragraphs-for-wife",
    tag: "For Wife",
    accent: "from-rose-400 to-pink-600",
    count: 80,
  },

  // Seasonal & Special
  {
    title: "Christmas Love Messages",
    description: "Romantic Christmas texts, holiday love messages and heartfelt festive wishes",
    href: "/messages/christmas-love-messages",
    tag: "Christmas Love",
    accent: "from-red-500 to-green-600",
    count: 150,
  },
  {
    title: "New Year Love Messages",
    description: "Romantic New Year texts, fresh start love messages and heartfelt wishes",
    href: "/messages/new-year-love-messages",
    tag: "New Year",
    accent: "from-purple-400 to-indigo-500",
    count: 150,
  },
  {
    title: "Flirty Text Messages",
    description: "Playful flirty texts, cute teasing messages and romantic flirtatious notes",
    href: "/messages/flirty-text-messages",
    tag: "Flirty",
    accent: "from-pink-400 to-rose-500",
    count: 150,
  },
  {
    title: "Cute Text Messages",
    description: "Adorable cute texts, sweet love notes and heart-melting messages",
    href: "/messages/cute-text-messages",
    tag: "Cute Love",
    accent: "from-pink-300 to-rose-400",
    count: 150,
  },
  {
    title: "Long Distance Messages",
    description: "Heartfelt long distance relationship texts, missing you messages and love notes",
    href: "/messages/long-distance-messages",
    tag: "Distance Love",
    accent: "from-violet-500 to-indigo-600",
    count: 150,
  },
  {
    title: "Relationship Messages",
    description: "Inspiring relationship texts, love and commitment messages and heartfelt couple notes",
    href: "/messages/relationship-messages",
    tag: "Relationship",
    accent: "from-blue-500 to-indigo-600",
    count: 150,
  },
];

const groupedCategories = {
  "Daily Messages": messageCategories.filter((cat) =>
    ["Good Morning", "Good Night", "Thinking of You", "Miss You"].some((keyword) =>
      cat.title.includes(keyword)
    )
  ),
  "Romantic Messages": messageCategories.filter((cat) =>
    ["Love Messages", "Romantic Messages", "Deep Love", "Soulmate", "I Love You", "Emotional Love"].some(
      (keyword) => cat.title.includes(keyword.replace(" Messages", ""))
    )
  ),
  "Special Occasions": messageCategories.filter((cat) =>
    ["Birthday", "Anniversary", "Valentine", "Proposal", "Engagement", "Wedding", "Marriage"].some(
      (keyword) => cat.title.includes(keyword)
    )
  ),
  "Relationship Support": messageCategories.filter((cat) =>
    ["Sorry", "Apology", "Thank You", "Appreciation", "Good Luck", "Get Well", "Congratulations", "Breakup"].some(
      (keyword) => cat.title.includes(keyword)
    )
  ),
  "For Him & For Her": messageCategories.filter((cat) =>
    ["Morning Texts", "Night Texts", "Paragraphs"].some((keyword) => cat.title.includes(keyword))
  ),
  "Seasonal & Special": messageCategories.filter((cat) =>
    ["Christmas", "New Year", "Flirty", "Cute Text", "Long Distance", "Relationship Messages"].some(
      (keyword) => cat.title.includes(keyword)
    )
  ),
};

const quickJumpLinks = [
  { name: "Daily", href: "#daily", icon: "☀️" },
  { name: "Night", href: "#night", icon: "🌙" },
  { name: "Proposal", href: "#proposal", icon: "💍" },
  { name: "Birthday", href: "#birthday", icon: "🎂" },
  { name: "Anniversary", href: "#anniversary", icon: "✨" },
  { name: "Apology", href: "#apology", icon: "🤍" },
];

export const metadata: Metadata = {
  title: optimizedTitle || "Love Messages for Him & Her | 5000+ Romantic Texts",
  description: "Explore romantic love messages, good morning texts, good night wishes, anniversary messages, birthday texts, apology notes, flirty messages, emotional paragraphs and heartfelt love notes for every relationship moment on LoveVerse.",
  keywords: [
    "love messages",
    "romantic messages",
    "good morning messages",
    "good night messages",
    "love texts",
    "romantic texts",
    "anniversary messages",
    "birthday messages",
    "apology messages",
    "flirty texts",
    "cute texts",
    "emotional love messages",
    "deep love messages",
    "soulmate messages",
    "i love you messages",
    "relationship messages",
    "long distance messages",
    "valentine messages",
    "wedding wishes",
    "marriage wishes",
    "proposal messages",
    "engagement messages",
    "morning texts for her",
    "morning texts for him",
    "night texts for her",
    "night texts for him",
    "paragraphs for boyfriend",
    "paragraphs for girlfriend",
    "paragraphs for husband",
    "paragraphs for wife",
    "miss you messages",
    "thinking of you messages",
    "sorry messages",
    "thank you love messages",
    "appreciation messages",
    "good luck messages",
    "breakup messages",
    "get well soon messages",
    "congratulations messages",
    "christmas love messages",
    "new year love messages",
  ],
  alternates: { canonical: pageUrl,
  },
  openGraph: {
    title: "5000+ Romantic Love Messages & Heartfelt Texts | LoveVerse",
    description: "Discover romantic love messages, good morning texts, good night wishes, anniversary messages, birthday texts, apology notes, flirty messages, emotional paragraphs and heartfelt love notes.",
    url: "https://www.myloveverse.com/messages",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://www.myloveverse.com/og/messages-og.jpg",
        width: 1200,
        height: 630,
        alt: "Romantic Love Messages by LoveVerse",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Love Messages for Him & Her | 5000+ Romantic Texts",
    description: "Explore emotional love messages, romantic texts, heartfelt notes and unforgettable relationship messages.",
    images: ["https://www.myloveverse.com/og/messages-og.jpg"],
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

export default function MessagesPage() {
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
        name: "Messages",
        item: "https://www.myloveverse.com/messages",
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: messageCategories.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      url: `https://www.myloveverse.com${item.href}`,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What are the best romantic love messages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Romantic love messages express deep feelings, affection and emotional connection between couples. LoveVerse offers thousands of heartfelt messages for every relationship moment.",
        },
      },
      {
        "@type": "Question",
        name: "Where can I find good morning love messages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "LoveVerse offers beautiful good morning messages, sweet wake-up texts and romantic sunrise wishes for your loved one.",
        },
      },
      {
        "@type": "Question",
        name: "What are the best anniversary messages for couples?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "LoveVerse provides heartfelt anniversary messages, wedding anniversary wishes and romantic celebration texts for couples deeply in love.",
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
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Romantic Love Messages Collection",
            description: "Explore romantic love messages, good morning texts, good night wishes, anniversary messages, birthday texts, apology notes, flirty messages, emotional paragraphs and heartfelt love notes.",
            url: "https://www.myloveverse.com/messages",
            publisher: {
              "@type": "Organization",
              name: "LoveVerse",
              url: "https://www.myloveverse.com",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="relative overflow-hidden bg-[#fff9fb] min-h-screen">
        {/* Noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noise)" opacity="1"/%3E%3C/svg%3E")' }}></div>
        {/* BACKGROUND */}
        <div className="absolute top-0 left-0 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-pink-200/20 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-rose-200/20 blur-[140px] rounded-full" />

        <section className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-16 lg:pt-20 pb-20 sm:pb-24">
          <div className="max-w-[1600px] mx-auto">
            {/* HERO - FULLY RESPONSIVE */}
            <div className="text-center max-w-[1600px] mx-auto mb-16 sm:mb-24 lg:mb-32">
              <div className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2 rounded-full bg-white border border-pink-100 text-pink-600 text-[10px] sm:text-xs sm:text-sm font-black uppercase tracking-[0.2em] shadow-sm mb-6 sm:mb-8">
                ♡ Love Messages Hub
              </div>
              <h1 className="text-[28px] sm:text-[60px] lg:text-[82px] leading-[0.95] sm:leading-[0.9] tracking-[-1px] sm:tracking-[-2px] font-black text-[#09122C] mb-6 sm:mb-8">
                Messages For
                <span className="block bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                  Every Heartfelt Moment
                </span>
              </h1>
              <p className="text-[14px] sm:text-[18px] sm:text-[22px] leading-[1.6] text-[#5b6275] max-w-5xl mx-auto font-medium px-2 sm:px-0">
                Discover romantic love messages, good morning texts, good night wishes,
                anniversary messages, birthday texts, apology notes, flirty messages,
                emotional paragraphs and heartfelt love notes for every relationship moment.
              </p>
            </div>

            {/* QUICK JUMP NAVIGATION - HORIZONTAL SCROLL */}
            <div className="max-w-[1600px] mx-auto mb-16 sm:mb-24">
              <div className="text-center mb-6 sm:mb-8">
                <p className="text-[10px] sm:text-[11px] sm:text-[12px] uppercase tracking-[0.35em] text-pink-400 font-black mb-3 sm:mb-4">
                  Quick Jump
                </p>
              </div>
              <div className="flex overflow-x-auto gap-3 pb-2 snap-x snap-mandatory scrollbar-hide justify-start lg:justify-center">
                {quickJumpLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="shrink-0 snap-start whitespace-nowrap inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-full bg-white border border-pink-100 text-[#09122C] text-xs sm:text-sm font-bold hover:border-pink-300 hover:shadow-lg transition-all duration-300 min-h-[44px]"
                  >
                    <span className="text-sm sm:text-base">{link.icon}</span>
                    <span>{link.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* FEATURED COLLECTION - FULLY RESPONSIVE */}
            <div className="max-w-[1700px] mx-auto mb-16 sm:mb-24 lg:mb-32">
              <Link
                href="/messages/love-messages"
                className="group relative overflow-hidden rounded-[32px] sm:rounded-[48px] bg-gradient-to-br from-pink-500 to-rose-600 min-h-[350px] sm:min-h-[400px] sm:min-h-[500px] shadow-[0_20px_60px_rgba(255,105,180,0.25)] hover:shadow-[0_30px_80px_rgba(255,105,180,0.35)] transition-all duration-700"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/90 to-rose-600/90" />
                <div className="absolute top-0 right-0 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] bg-white/10 blur-[80px] sm:blur-[100px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] bg-pink-300/20 blur-[60px] sm:blur-[80px] rounded-full" />
                
                <div className="relative px-6 sm:px-14 lg:px-20 py-12 sm:py-16 sm:py-20">
                  <div className="max-w-6xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/20 backdrop-blur-xl border border-white/20 text-white text-[10px] sm:text-[11px] sm:text-xs font-black tracking-[0.18em] uppercase mb-6 sm:mb-8">
                      <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Featured Collection
                    </div>
                    
                    <h2 className="text-white text-[32px] sm:text-[48px] sm:text-[72px] lg:text-[96px] leading-[0.95] tracking-[-2px] sm:tracking-[-3px] font-black mb-4 sm:mb-6">
                      Love Messages
                    </h2>
                    
                    <p className="text-white/90 text-[14px] sm:text-[18px] sm:text-[24px] leading-[1.6] font-medium mb-6 sm:mb-8 max-w-6xl">
                      Heartfelt love messages, romantic texts and emotional words 
                      for every moment that matters in your love story.
                    </p>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                    <div className="flex items-center gap-3 mb-4 sm:mb-0">
                        <div className="text-white">
                          <p className="text-[12px] sm:text-[14px] sm:text-[16px] font-black uppercase tracking-wider mb-1">
                            1,200+ Messages
                          </p>
                          <p className="text-white/70 text-[11px] sm:text-[13px] sm:text-[14px]">
                            Updated Daily · 5 min read
                          </p>
                        </div>
                        <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-xl border border-white/20 text-white text-[10px] font-black tracking-[0.15em] uppercase">
                          Editor&apos;s Pick
                        </div>
                      </div>
                      
                      <div className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white text-pink-600 font-black text-[12px] sm:text-[14px] sm:text-[16px] uppercase tracking-wider group-hover:gap-4 sm:group-hover:gap-5 transition-all duration-500 w-full sm:w-auto justify-center">
                        Explore Collection
                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            {/* GROUPED CATEGORY SECTIONS - FULLY RESPONSIVE */}
            {Object.entries(groupedCategories).map(([sectionName, categories], sectionIndex) => (
              <div key={sectionName} className="max-w-[1700px] mx-auto mb-12 sm:mb-16 lg:mb-24" id={sectionName.toLowerCase().replace(/\s+/g, '-')}>
                {/* Section Header */}
                <div className="mb-10 sm:mb-14 lg:mb-16">
                  <div className="flex items-center gap-4 sm:gap-6 mb-4 sm:mb-6">
                    <div className="h-[2px] flex-1 bg-gradient-to-r from-pink-300 to-transparent" />
                    <h2 className="text-[24px] sm:text-[32px] sm:text-[48px] lg:text-[56px] leading-[1] tracking-[-1.5px] sm:tracking-[-2px] font-black text-[#09122C] text-center">
                      {sectionName}
                    </h2>
                    <div className="h-[2px] flex-1 bg-gradient-to-l from-pink-300 to-transparent" />
                  </div>
                  <p className="text-center text-[#5b6275] text-sm sm:text-base sm:text-lg max-w-6xl mx-auto px-2 sm:px-0">
                    {categories.length} collections · {categories.reduce((sum, cat) => sum + cat.count, 0).toLocaleString()} messages total
                  </p>
                </div>

                {/* Editorial Rows - Desktop & Mobile Separate */}
                <div className="space-y-4 sm:space-y-6">
                  {categories.map((category, index) => {
                    const isEven = index % 2 === 0;
                    
                    return (
                      <Link
                        key={category.title}
                        href={category.href}
                        className={`group relative overflow-hidden rounded-[24px] sm:rounded-[32px] sm:rounded-[40px] bg-white border border-pink-100/80 shadow-[0_10px_30px_rgba(255,105,180,0.08)] hover:shadow-[0_20px_50px_rgba(255,105,180,0.16)] transition-all duration-700 hover:-translate-y-1 ${
                          isEven ? "" : "bg-gradient-to-br from-[#fff7fa] to-[#fff0f5]"
                        }`}
                      >
                        {/* Mobile Card Layout - Hidden on Desktop */}
                        <div className="lg:hidden">
                          <div className="p-6 sm:p-8">
                            <div className="flex items-start gap-4 mb-4">
                              <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${category.accent} flex items-center justify-center flex-shrink-0`}>
                                <Heart className="w-6 h-6 text-white" />
                              </div>
                              <div className="flex-1">
                                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${category.accent} text-white text-[10px] font-black tracking-[0.15em] uppercase shadow-md mb-2`}>
                                  {category.tag}
                                </div>
                                <h3 className="text-[22px] leading-tight tracking-[-1px] font-black text-[#09122C] group-hover:text-pink-600 transition-colors duration-500">
                                  {category.title}
                                </h3>
                              </div>
                            </div>
                            
                            <p className="text-[#5b6275] text-sm leading-relaxed mb-4">
                              {category.description}
                            </p>

                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-[#09122C] font-black text-base">
                                  {category.count.toLocaleString()} Messages
                                </p>
                                <p className="text-[#5b6275] text-[11px]">
                                  Updated Weekly · 5 min read
                                </p>
                              </div>
                              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                <ArrowRight className="w-5 h-5 text-white" />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Desktop Grid Layout - Hidden on Mobile */}
                        <div className="hidden lg:grid lg:grid-cols-[120px_1.8fr_220px_180px] group-hover:-translate-y-1.5 transition-transform duration-500">
                          {/* Number Column */}
                          <div className="flex items-center justify-center">
                            <p className="text-4xl xl:text-5xl font-black text-pink-200/50 group-hover:text-amber-400 transition-colors duration-500">
                              {String(index + 1).padStart(2, "0")}
                            </p>
                          </div>

                          {/* Content Column */}
                          <div className="flex flex-col justify-center py-8 pr-8">
                            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${category.accent} text-white text-[10px] font-black tracking-[0.15em] uppercase shadow-md mb-3 w-fit group-hover:-translate-y-1 transition-transform duration-500`}>
                              {category.tag}
                            </div>
                            
                            <h3 className="text-4xl xl:text-5xl leading-tight tracking-[-1.5px] font-black text-[#09122C] mb-3 group-hover:text-pink-600 transition-colors duration-500 max-w-none">
                              {category.title}
                            </h3>
                            
                            <p className="text-[#5b6275] text-base leading-relaxed mb-4">
                              {category.description}
                            </p>

                            <div className="h-px bg-gradient-to-r from-pink-200 to-transparent mb-4"></div>

                            <div>
                              <p className="text-[#09122C] font-black text-lg">
                                {category.count.toLocaleString()} Messages
                              </p>
                              <p className="text-[#5b6275] text-xs">
                                Updated Weekly · 5 min read
                              </p>
                            </div>
                          </div>

                          {/* Stats Column */}
                          <div className="flex items-center py-8">
                            <div className="text-center">
                              <p className="text-3xl font-black text-[#09122C] mb-1">
                                {category.count.toLocaleString()}
                              </p>
                              <p className="text-[#5b6275] text-xs uppercase tracking-wider">
                                Messages
                              </p>
                            </div>
                          </div>

                          {/* CTA Column */}
                          <div className="flex items-center justify-end pl-6">
                            <div className="flex items-center gap-3 group-hover:gap-4 transition-all duration-500">
                              <span className="text-sm font-bold uppercase tracking-wider text-[#5b6275] group-hover:text-pink-600 transition-colors duration-500">
                                Explore Collection
                              </span>
                              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                <ArrowRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform duration-500" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}

            <SectionDivider />

            {/* CONTINUE JOURNEY - FULLY RESPONSIVE */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
              <div className="max-w-6xl mx-auto text-center mb-10 sm:mb-14">
                <p className="text-[10px] sm:text-[11px] sm:text-[12px] uppercase tracking-[0.35em] text-pink-400 font-black mb-3 sm:mb-4">
                  ♡ Continue Your Journey
                </p>
                <h2 className="text-3xl sm:text-4xl sm:text-5xl lg:text-6xl font-black text-[#09122C] leading-tight mb-4 sm:mb-6">
                  Continue Your Love Story
                </h2>
                <p className="text-sm sm:text-base sm:text-lg leading-[1.8] text-[#5b6275] max-w-6xl mx-auto px-2 sm:px-0">
                  Discover proposal ideas, unforgettable love stories, luxury destinations and relationship inspiration curated for every chapter of your love story.
                </p>
              </div>

              <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
                <Link
                  href="/love-stories"
                  className="group relative overflow-hidden rounded-[28px] sm:rounded-[36px] min-h-[300px] sm:min-h-[380px] sm:min-h-[420px] lg:min-h-[580px] shadow-[0_20px_60px_rgba(0,0,0,0.16)]"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-rose-600" />
                  <div className="absolute top-0 right-0 w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] bg-white/10 blur-[60px] sm:blur-[80px] rounded-full" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 sm:p-10">
                    <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-white/90 font-black mb-3 sm:mb-4 inline-block">
                      REAL LOVE STORIES
                    </span>
                    <h3 className="text-2xl sm:text-3xl sm:text-[36px] leading-[1.05] tracking-[-0.03em] font-black text-white mb-3 sm:mb-4">
                      True stories.
                      <span className="block">Real emotions.</span>
                      <span className="block">Unforgettable journeys.</span>
                    </h3>
                      <div className="inline-flex items-center gap-2 text-white font-bold group-hover:gap-3 transition-all">
                        Read Love Stories <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                  </div>
                </Link>

                <Link
                  href="/travel/honeymoon-destinations"
                  className="group relative overflow-hidden rounded-[28px] sm:rounded-[36px] min-h-[300px] sm:min-h-[380px] sm:min-h-[420px] lg:min-h-[580px] shadow-[0_20px_60px_rgba(0,0,0,0.16)]"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600" />
                  <div className="absolute top-0 right-0 w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] bg-white/10 blur-[60px] sm:blur-[80px] rounded-full" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 sm:p-10">
                    <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-white/90 font-black mb-3 sm:mb-4 inline-block">
                      ROMANTIC ESCAPES
                    </span>
                    <h3 className="text-2xl sm:text-3xl sm:text-[36px] leading-[1.05] tracking-[-0.03em] font-black text-white mb-3 sm:mb-4">
                      Luxury honeymoon guides,
                      <span className="block">dream destinations,</span>
                      <span className="block">couple travel inspiration.</span>
                    </h3>
                      <div className="inline-flex items-center gap-2 text-white font-bold group-hover:gap-3 transition-all">
                        Explore Destinations <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                  </div>
                </Link>

                <Link
                  href="/travel/proposal-destinations"
                  className="group relative overflow-hidden rounded-[28px] sm:rounded-[36px] min-h-[300px] sm:min-h-[380px] sm:min-h-[420px] lg:min-h-[580px] shadow-[0_20px_60px_rgba(0,0,0,0.16)]"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-500 to-pink-600" />
                  <div className="absolute top-0 right-0 w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] bg-white/10 blur-[60px] sm:blur-[80px] rounded-full" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 sm:p-10">
                    <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-white/90 font-black mb-3 sm:mb-4 inline-block">
                      PROPOSAL DESTINATIONS
                    </span>
                    <h3 className="text-2xl sm:text-3xl sm:text-[36px] leading-[1.05] tracking-[-0.03em] font-black text-white">
                      The world&apos;s most romantic
                      <span className="block">places to ask the question.</span>
                    </h3>
                      <div className="inline-flex items-center gap-2 text-white font-bold group-hover:gap-3 transition-all mt-3 sm:mt-4">
                        View Proposal Destinations <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                  </div>
                </Link>
              </div>
            </section>

            <SectionDivider />

            {/* BOTTOM CINEMATIC CTA - FULLY RESPONSIVE */}
            <div className="max-w-6xl mx-auto mt-16 sm:mt-24 sm:mt-28 sm:mt-32 mb-12 sm:mb-20">
              <div className="relative overflow-hidden rounded-[32px] sm:rounded-[48px] bg-gradient-to-br from-[#09122C] to-[#1a2744] shadow-[0_30px_80px_rgba(9,18,44,0.3)]">
                <div className="absolute top-0 right-0 w-[250px] h-[250px] sm:w-[500px] sm:h-[500px] bg-pink-500/10 blur-[100px] sm:blur-[120px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-[200px] h-[200px] sm:w-[400px] sm:h-[400px] bg-rose-500/10 blur-[80px] sm:blur-[100px] rounded-full" />
                
                <div className="relative px-6 sm:px-14 lg:px-20 py-12 sm:py-16 sm:py-20 text-center">
                  <div className="max-w-6xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/10 border border-white/10 text-pink-300 text-[10px] sm:text-[11px] sm:text-xs font-black tracking-[0.18em] uppercase mb-6 sm:mb-8">
                      ♡ Romantic Feelings
                    </div>
                    
                    <h3 className="text-white text-[28px] sm:text-[32px] sm:text-[64px] lg:text-[78px] leading-[0.95] tracking-[-1.5px] sm:tracking-[-2px] font-black mb-6 sm:mb-8">
                      Every Love Story
                      <span className="block text-pink-400">
                        Deserves Beautiful Words
                      </span>
                    </h3>
                    
                    <p className="text-white/70 text-[13px] sm:text-[14px] sm:text-[22px] leading-[1.8] sm:leading-[1.9] max-w-6xl font-medium mb-8 sm:mb-12 px-2 sm:px-0">
                      Explore emotional love messages, romantic texts, heartfelt notes
                      and unforgettable relationship messages crafted for every
                      beautiful moment in your love story.
                    </p>

                    <div className="flex flex-col gap-3 sm:gap-4">
                      <Link
                        href="/love-letter-generator"
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black text-[12px] sm:text-[14px] sm:text-[16px] uppercase tracking-wider hover:shadow-[0_20px_60px_rgba(255,105,180,0.4)] transition-all duration-500"
                      >
                        Generate Love Letter
                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </Link>
                      
                      <Link
                        href="/quotes"
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-full bg-white/10 border border-white/20 text-white font-black text-[12px] sm:text-[14px] sm:text-[16px] uppercase tracking-wider hover:bg-white/20 transition-all duration-500"
                      >
                        Browse Quotes
                      </Link>
                      
                      <Link
                        href="/love-stories"
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-full bg-white/10 border border-white/20 text-white font-black text-[12px] sm:text-[14px] sm:text-[16px] uppercase tracking-wider hover:bg-white/20 transition-all duration-500"
                      >
                        Read Love Stories
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* EDITORIAL SEO CONTENT - MOBILE OPTIMIZED */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-20 sm:pb-28">
              <div className="prose prose-lg max-w-4xl">
                <h2 className="text-2xl sm:text-3xl sm:text-4xl font-black text-[#09122C] mb-6 sm:mb-8">
                  Best Romantic Messages Collection Online
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-4 sm:mb-6">
                  LoveVerse features one of the largest collections of
                  romantic love messages, good morning texts, good night wishes,
                  anniversary messages, birthday texts, apology notes, flirty messages,
                  emotional paragraphs, soulmate messages and heartfelt love notes.
                  Whether you are looking for the perfect good morning text, a romantic
                  anniversary message, a heartfelt apology note, or deep emotional
                  paragraphs for your partner, you will find inspiration for every
                  emotion and every love story.
                </p>
                <p className="text-base sm:text-lg leading-relaxed text-gray-700">
                  Our curated collections are organized to help you find the perfect
                  words for every moment. From daily messages that keep your connection
                  strong, to special occasion messages that celebrate your love, to
                  heartfelt paragraphs that express your deepest feelings—LoveVerse
                  is your destination for romantic messages that truly matter.
                </p>
              </div>
            </section>
          </div>
        </section>
      </main>
    </>
  );
}