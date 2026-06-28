// src/app/messages/page.tsx

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Script from "next/script";
import { Metadata } from "next";
import SectionDivider from "@/components/common/SectionDivider";

const messageCategories = [
  {
    title: "Good Morning Messages",
    description: "Sweet romantic morning wishes and beautiful wake-up messages for your loved one.",
    href: "/messages/good-morning-messages/1",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1400&auto=format&fit=crop",
    preview: "Every morning feels beautiful because of you.",
    tag: "Morning Romance",
    accent: "from-orange-400 to-pink-500",
  },
  {
    title: "Good Night Messages",
    description: "Heartfelt good night texts, sweet dreams wishes and romantic evening messages.",
    href: "/messages/good-night-messages/1",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1400&auto=format&fit=crop",
    preview: "Sleep well my love, you are my last thought every night.",
    tag: "Night Love",
    accent: "from-indigo-500 to-purple-600",
  },
  {
    title: "Love Messages",
    description: "Heartfelt love messages, romantic texts and emotional words for your special someone.",
    href: "/messages/love-messages/1",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
    preview: "You are the reason my heart smiles every day.",
    tag: "Love Notes",
    accent: "from-pink-500 to-rose-600",
  },
  {
    title: "Romantic Messages",
    description: "Deep romantic texts, passionate love notes and heartfelt relationship messages.",
    href: "/messages/romantic-messages/1",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=1400&auto=format&fit=crop",
    preview: "You make my world feel like a beautiful love story.",
    tag: "Romance",
    accent: "from-red-400 to-pink-500",
  },
  {
    title: "Miss You Messages",
    description: "Emotional missing you texts, long-distance love messages and heartfelt I miss you notes.",
    href: "/messages/miss-you-messages/1",
    image: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1400&auto=format&fit=crop",
    preview: "Distance means so little when someone means so much.",
    tag: "Missing You",
    accent: "from-violet-500 to-purple-600",
  },
  {
    title: "Thinking of You Messages",
    description: "Sweet thinking of you texts, random love notes and unexpected romantic messages.",
    href: "/messages/thinking-of-you-messages/1",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1400&auto=format&fit=crop",
    preview: "You crossed my mind and I couldn't stop smiling.",
    tag: "Sweet Thoughts",
    accent: "from-rose-400 to-pink-500",
  },
  {
    title: "Sorry Messages",
    description: "Heartfelt apology messages, sorry texts for partner and emotional forgiveness notes.",
    href: "/messages/sorry-messages/1",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
    preview: "I am deeply sorry for the pain I caused you.",
    tag: "Apology",
    accent: "from-blue-400 to-indigo-500",
  },
  {
    title: "Apology Messages",
    description: "Sincere apology texts, regret messages and heartfelt sorry notes for your loved one.",
    href: "/messages/apology-messages/1",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1400&auto=format&fit=crop",
    preview: "My heart aches knowing I hurt you.",
    tag: "Forgiveness",
    accent: "from-sky-400 to-blue-500",
  },
  {
    title: "Thank You Love Messages",
    description: "Grateful thank you messages for partner, appreciation texts and heartfelt gratitude notes.",
    href: "/messages/thank-you-love-messages/1",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1400&auto=format&fit=crop",
    preview: "Thank you for being the light of my life.",
    tag: "Gratitude",
    accent: "from-amber-400 to-orange-500",
  },
  {
    title: "Appreciation Messages",
    description: "Heartfelt appreciation texts, gratitude messages and loving thank you notes for your partner.",
    href: "/messages/appreciation-messages/1",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1400&auto=format&fit=crop",
    preview: "I appreciate you more than words can ever express.",
    tag: "Appreciation",
    accent: "from-yellow-400 to-amber-500",
  },
  {
    title: "Long Distance Messages",
    description: "Heartfelt long distance relationship texts, missing you messages and love notes for distance couples.",
    href: "/messages/long-distance-messages/1",
    image: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1400&auto=format&fit=crop",
    preview: "The distance hurts but our love makes it worth it.",
    tag: "Distance Love",
    accent: "from-violet-500 to-indigo-600",
  },
  {
    title: "Anniversary Messages",
    description: "Romantic anniversary texts, wedding anniversary wishes and heartfelt celebration messages.",
    href: "/messages/anniversary-messages/1",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1400&auto=format&fit=crop",
    preview: "Every year with you feels more magical than the last.",
    tag: "Anniversary",
    accent: "from-rose-400 to-red-500",
  },
  {
    title: "Wedding Anniversary Messages",
    description: "Beautiful wedding anniversary wishes, couple celebration texts and romantic marriage messages.",
    href: "/messages/wedding-anniversary-messages/1",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop",
    preview: "Celebrating another beautiful year of our forever love.",
    tag: "Wedding Love",
    accent: "from-pink-400 to-rose-500",
  },
  {
    title: "Birthday Messages for Boyfriend",
    description: "Sweet birthday texts for boyfriend, romantic wishes and heartfelt messages for his special day.",
    href: "/messages/birthday-messages-for-boyfriend/1",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
    preview: "Happy birthday to the man who makes my world complete.",
    tag: "Boyfriend Love",
    accent: "from-blue-500 to-indigo-500",
  },
  {
    title: "Birthday Messages for Girlfriend",
    description: "Romantic birthday texts for girlfriend, sweet wishes and heartfelt messages for her special day.",
    href: "/messages/birthday-messages-for-girlfriend/1",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1400&auto=format&fit=crop",
    preview: "Happy birthday to the girl who stole my heart forever.",
    tag: "Girlfriend Love",
    accent: "from-pink-400 to-rose-500",
  },
  {
    title: "Birthday Messages for Husband",
    description: "Heartfelt birthday texts for husband, loving wishes and emotional messages for your life partner.",
    href: "/messages/birthday-messages-for-husband/1",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
    preview: "Happy birthday to my rock, my love, my everything.",
    tag: "Husband Love",
    accent: "from-indigo-500 to-blue-600",
  },
  {
    title: "Birthday Messages for Wife",
    description: "Romantic birthday texts for wife, loving wishes and heartfelt messages for your better half.",
    href: "/messages/birthday-messages-for-wife/1",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1400&auto=format&fit=crop",
    preview: "Happy birthday to the woman who made my life complete.",
    tag: "Wife Love",
    accent: "from-rose-400 to-pink-600",
  },
  {
    title: "Proposal Messages",
    description: "Romantic proposal texts, engagement messages and heartfelt will-you-marry-me notes.",
    href: "/messages/proposal-messages/1",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
    preview: "Will you make me the happiest person forever?",
    tag: "Proposal",
    accent: "from-pink-500 to-rose-600",
  },
  {
    title: "Engagement Messages",
    description: "Heartfelt engagement wishes, congratulations texts and romantic engagement celebration messages.",
    href: "/messages/engagement-messages/1",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1400&auto=format&fit=crop",
    preview: "A lifetime of love begins with this beautiful yes.",
    tag: "Engagement",
    accent: "from-rose-400 to-red-500",
  },
  {
    title: "Valentine Messages",
    description: "Romantic Valentine's Day texts, love messages and heartfelt wishes for your special someone.",
    href: "/messages/valentine-messages/1",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1400&auto=format&fit=crop",
    preview: "You are my forever Valentine, today and always.",
    tag: "Valentine",
    accent: "from-red-400 to-pink-500",
  },
  {
    title: "Wedding Wishes",
    description: "Beautiful wedding wishes, congratulatory messages and heartfelt blessings for the happy couple.",
    href: "/messages/wedding-wishes/1",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop",
    preview: "Wishing you a lifetime of love, laughter and happiness.",
    tag: "Wedding",
    accent: "from-rose-500 to-pink-600",
  },
  {
    title: "Marriage Wishes",
    description: "Heartfelt marriage wishes, couple blessings and romantic messages for newlyweds.",
    href: "/messages/marriage-wishes/1",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1400&auto=format&fit=crop",
    preview: "May your marriage be filled with endless love and joy.",
    tag: "Marriage",
    accent: "from-amber-400 to-rose-500",
  },
  {
    title: "Relationship Messages",
    description: "Inspiring relationship texts, love and commitment messages and heartfelt couple notes.",
    href: "/messages/relationship-messages/1",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
    preview: "A strong relationship is built on trust, respect and love.",
    tag: "Relationship",
    accent: "from-blue-500 to-indigo-600",
  },
  {
    title: "Flirty Text Messages",
    description: "Playful flirty texts, cute teasing messages and romantic flirtatious notes for your crush.",
    href: "/messages/flirty-text-messages/1",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1400&auto=format&fit=crop",
    preview: "I was thinking about you and now I can't stop smiling.",
    tag: "Flirty",
    accent: "from-pink-400 to-rose-500",
  },
  {
    title: "Cute Text Messages",
    description: "Adorable cute texts, sweet love notes and heart-melting messages for your special someone.",
    href: "/messages/cute-text-messages/1",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1400&auto=format&fit=crop",
    preview: "You are my favorite notification on my phone.",
    tag: "Cute Love",
    accent: "from-pink-300 to-rose-400",
  },
  {
    title: "Emotional Love Messages",
    description: "Deep emotional love texts, heartfelt feelings and soul-stirring messages for your partner.",
    href: "/messages/emotional-love-messages/1",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
    preview: "You reached places in my heart I never knew existed.",
    tag: "Emotional",
    accent: "from-violet-500 to-purple-600",
  },
  {
    title: "Deep Love Messages",
    description: "Profound deep love texts, soul connection messages and heartfelt emotional notes for true love.",
    href: "/messages/deep-love-messages/1",
    image: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1400&auto=format&fit=crop",
    preview: "Your love reaches the deepest corners of my soul.",
    tag: "Deep Love",
    accent: "from-indigo-500 to-purple-600",
  },
  {
    title: "Soulmate Messages",
    description: "Heartfelt soulmate texts, twin flame messages and eternal love notes for your one true love.",
    href: "/messages/soulmate-messages/1",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
    preview: "Two souls, one heart, an unbreakable connection forever.",
    tag: "Soulmates",
    accent: "from-rose-500 to-pink-600",
  },
  {
    title: "I Love You Messages",
    description: "Beautiful I love you texts, romantic love confessions and heartfelt ways to say I love you.",
    href: "/messages/i-love-you-messages/1",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1400&auto=format&fit=crop",
    preview: "I love you not only for who you are but for who I am with you.",
    tag: "Love Expression",
    accent: "from-red-400 to-pink-500",
  },
  {
    title: "Good Luck Messages",
    description: "Encouraging good luck texts, supportive messages and loving wishes for your partner's success.",
    href: "/messages/good-luck-messages/1",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1400&auto=format&fit=crop",
    preview: "You've got this, my love. I believe in you completely.",
    tag: "Encouragement",
    accent: "from-green-400 to-emerald-500",
  },
  {
    title: "Breakup Messages",
    description: "Heartfelt breakup texts, moving on messages and emotional goodbye notes for closure.",
    href: "/messages/breakup-messages/1",
    image: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1400&auto=format&fit=crop",
    preview: "Sometimes letting go is the kindest thing we can do.",
    tag: "Heartbreak",
    accent: "from-gray-500 to-slate-600",
  },
  {
    title: "Get Well Soon Love Messages",
    description: "Heartfelt get well soon texts, loving recovery wishes and caring messages for your sick partner.",
    href: "/messages/get-well-soon-love-messages/1",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
    preview: "Sending all my love and warmth to help you heal.",
    tag: "Care & Love",
    accent: "from-teal-400 to-cyan-500",
  },
  {
    title: "Congratulations Messages",
    description: "Heartfelt congratulations texts, proud partner messages and celebration wishes for achievements.",
    href: "/messages/congratulations-messages/1",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1400&auto=format&fit=crop",
    preview: "I am so incredibly proud of everything you've achieved.",
    tag: "Celebration",
    accent: "from-yellow-400 to-orange-500",
  },
  {
    title: "Christmas Love Messages",
    description: "Romantic Christmas texts, holiday love messages and heartfelt festive wishes for your partner.",
    href: "/messages/christmas-love-messages/1",
    image: "https://images.unsplash.com/photo-1512389142860-9c449e58a714?q=80&w=1400&auto=format&fit=crop",
    preview: "You are the greatest gift my heart has ever received.",
    tag: "Christmas Love",
    accent: "from-red-500 to-green-600",
  },
  {
    title: "New Year Love Messages",
    description: "Romantic New Year texts, fresh start love messages and heartfelt wishes for the coming year.",
    href: "/messages/new-year-love-messages/1",
    image: "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?q=80&w=1400&auto=format&fit=crop",
    preview: "Here's to another year of loving you with all my heart.",
    tag: "New Year",
    accent: "from-purple-400 to-indigo-500",
  },
  {
    title: "Morning Texts for Her",
    description: "Sweet good morning texts for her, romantic wake-up messages and loving notes to start her day.",
    href: "/messages/morning-texts-for-her/1",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1400&auto=format&fit=crop",
    preview: "Good morning beautiful, you are my first thought every day.",
    tag: "For Her",
    accent: "from-pink-400 to-rose-500",
  },
  {
    title: "Morning Texts for Him",
    description: "Sweet good morning texts for him, romantic wake-up messages and loving notes to start his day.",
    href: "/messages/morning-texts-for-him/1",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1400&auto=format&fit=crop",
    preview: "Good morning handsome, you make every day worth waking up for.",
    tag: "For Him",
    accent: "from-blue-400 to-indigo-500",
  },
  {
    title: "Night Texts for Her",
    description: "Sweet good night texts for her, romantic evening messages and loving bedtime notes.",
    href: "/messages/night-texts-for-her/1",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1400&auto=format&fit=crop",
    preview: "Good night my love, you are my last thought every night.",
    tag: "Night For Her",
    accent: "from-indigo-400 to-purple-500",
  },
  {
    title: "Night Texts for Him",
    description: "Sweet good night texts for him, romantic evening messages and loving bedtime notes.",
    href: "/messages/night-texts-for-him/1",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1400&auto=format&fit=crop",
    preview: "Good night my king, sleep well and dream of us.",
    tag: "Night For Him",
    accent: "from-blue-400 to-indigo-500",
  },
  {
    title: "Paragraphs for Boyfriend",
    description: "Heartfelt long paragraphs for boyfriend, emotional love letters and deep messages for him.",
    href: "/messages/paragraphs-for-boyfriend/1",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
    preview: "I want to tell you everything my heart feels about you.",
    tag: "For Boyfriend",
    accent: "from-blue-500 to-indigo-600",
  },
  {
    title: "Paragraphs for Girlfriend",
    description: "Heartfelt long paragraphs for girlfriend, emotional love letters and deep messages for her.",
    href: "/messages/paragraphs-for-girlfriend/1",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1400&auto=format&fit=crop",
    preview: "You deserve to know how deeply and truly I love you.",
    tag: "For Girlfriend",
    accent: "from-pink-400 to-rose-500",
  },
  {
    title: "Paragraphs for Husband",
    description: "Heartfelt long paragraphs for husband, emotional love notes and deep messages for your life partner.",
    href: "/messages/paragraphs-for-husband/1",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop",
    preview: "You are my rock, my safe place, my forever home.",
    tag: "For Husband",
    accent: "from-indigo-500 to-blue-600",
  },
  {
    title: "Paragraphs for Wife",
    description: "Heartfelt long paragraphs for wife, emotional love notes and deep messages for your better half.",
    href: "/messages/paragraphs-for-wife/1",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1400&auto=format&fit=crop",
    preview: "You are the woman my heart always dreamed of finding.",
    tag: "For Wife",
    accent: "from-rose-400 to-pink-600",
  },
];

export const metadata: Metadata = {
  title: "5000+ Romantic Love Messages & Heartfelt Texts | LoveVerse",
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
  alternates: {
    canonical: "https://myloveverse.com/messages",
  },
  openGraph: {
    title: "5000+ Romantic Love Messages & Heartfelt Texts | LoveVerse",
    description: "Discover romantic love messages, good morning texts, good night wishes, anniversary messages, birthday texts, apology notes, flirty messages, emotional paragraphs and heartfelt love notes.",
    url: "https://myloveverse.com/messages",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://myloveverse.com/og/messages-og.jpg",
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
    title: "5000+ Romantic Love Messages | LoveVerse",
    description: "Explore emotional love messages, romantic texts, heartfelt notes and unforgettable relationship messages.",
    images: ["https://myloveverse.com/og/messages-og.jpg"],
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
        item: "https://myloveverse.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Messages",
        item: "https://myloveverse.com/messages",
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
      url: `https://myloveverse.com${item.href}`,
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
            url: "https://myloveverse.com/messages",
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
        {/* BACKGROUND */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-200/20 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-rose-200/20 blur-[140px] rounded-full" />

        <section className="relative px-4 sm:px-6 lg:px-10 pt-10 sm:pt-16 lg:pt-20 pb-24">
          <div className="max-w-[1600px] mx-auto">
            {/* HERO */}
            <div className="text-center max-w-7xl mx-auto mb-24">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-pink-100 text-pink-600 text-xs sm:text-sm font-black uppercase tracking-[0.2em] shadow-sm mb-8">
                ♡ Love Messages Hub
              </div>
              <h1 className="text-[36px] sm:text-[60px] lg:text-[82px] leading-[0.9] tracking-[-2px] font-black text-[#09122C] mb-8">
                Messages For
                <span className="block bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                  Every Heartfelt Moment
                </span>
              </h1>
              <p className="text-[18px] sm:text-[22px] leading-[1.6] text-[#5b6275] max-w-7xl mx-auto font-medium">
                Discover romantic love messages, good morning texts, good night wishes,
                anniversary messages, birthday texts, apology notes, flirty messages,
                emotional paragraphs and heartfelt love notes for every relationship moment.
              </p>
            </div>

            <section className="max-w-7xl mx-auto px-6 pb-20 text-center">
              <h2 className="text-2xl md:text-5xl font-black text-[#09122C] mb-8">
                Romantic Messages For Every Relationship
              </h2>
              <p className="text-16px leading-relaxed text-[#5b6275] max-w-7xl mx-auto">
                Discover thousands of romantic love messages, good morning texts,
                good night wishes, anniversary messages, birthday texts, apology notes,
                flirty messages, emotional paragraphs and heartfelt love notes designed
                to inspire every stage of your love story.
              </p>
            </section>

            {/* GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 xl:gap-12">
              {messageCategories.map((item, index) => (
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
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09122C]/85 via-[#09122C]/20 to-transparent" />
                    <div className="absolute top-6 left-6">
                      <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${item.accent} text-white text-xs font-black tracking-[0.15em] uppercase shadow-lg`}>
                        {item.tag}
                      </div>
                    </div>
                    <div className="absolute bottom-8 left-8 right-8">
                      <h2 className="text-[22px] sm:text-[26px] lg:text-[30px] leading-[1.1] tracking-[-1px] font-black text-white mb-3">
                        {item.title}
                      </h2>
                      <p className="text-white/80 text-[13px] leading-[1.5] line-clamp-2 font-medium">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="relative p-5 sm:p-8 sm:p-10">
                    <div className="relative overflow-hidden rounded-[20px] border border-pink-100 bg-gradient-to-br from-[#fff7fa] to-[#fff0f5] p-5 sm:p-8 mb-8 min-h-[110px] sm:min-h-[140px] flex items-center">
                      <div className="absolute top-0 right-0 w-40 h-40 bg-pink-200/20 blur-3xl rounded-full" />
                      <p className="relative text-[#09122C] text-[15px] sm:text-[20px] leading-[1.5] font-black break-words overflow-hidden">
                        &ldquo;{item.preview}&rdquo;
                      </p>
                    </div>
                    <div className="flex items-center justify-center pt-2">
                      <div className="w-16 h-[3px] rounded-full bg-gradient-to-r from-pink-400 to-rose-400 opacity-70 group-hover:w-24 transition-all duration-500" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* CONTINUE JOURNEY */}
            <section className="max-w-7xl mx-auto px-6 py-24">
              <div className="max-w-7xl mx-auto text-center mb-14">
                <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.35em] text-pink-400 font-black mb-4">
                  ♡ Continue Your Journey
                </p>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#09122C] leading-tight mb-6">
                  Continue Your Love Story
                </h2>
                <p className="text-base sm:text-lg leading-[1.8] text-[#5b6275] max-w-7xl mx-auto">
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
                      The world's most romantic
                      <span className="block">places to ask the question.</span>
                    </h3>
                  </div>
                </Link>
              </div>
            </section>

            <SectionDivider />

            {/* BOTTOM CINEMATIC CTA */}
            <div className="mt-28 sm:mt-32">
              <div className="relative overflow-hidden rounded-[42px] border border-white/10 bg-[#071120]">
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
                <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-pink-500/10 blur-[120px] rounded-full" />
                <div className="relative px-8 sm:px-14 lg:px-20 py-16 sm:py-20">
                  <div className="max-w-7xl">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl text-pink-300 text-[11px] sm:text-xs font-black tracking-[0.18em] uppercase mb-8">
                      ♡ Romantic Feelings
                    </div>
                    <h3 className="text-white text-[32px] sm:text-[64px] lg:text-[78px] leading-[0.95] tracking-[-2px] font-black mb-8">
                      Every Love Story
                      <span className="block text-pink-400">
                        Deserves Beautiful Words
                      </span>
                    </h3>
                    <p className="text-white/70 text-[14px] sm:text-[22px] leading-[1.9] max-w-7xl font-medium">
                      Explore emotional love messages, romantic texts, heartfelt notes
                      and unforgettable relationship messages crafted for every
                      beautiful moment in your love story.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        <section className="max-w-7xl mx-auto px-6 pb-28">
          <h2 className="text-4xl font-black text-[#09122C] mb-8">
            Best Romantic Messages Collection Online
          </h2>
          <p className="text-lg leading-relaxed text-gray-700">
            LoveVerse features one of the largest collections of
            romantic love messages, good morning texts, good night wishes,
            anniversary messages, birthday texts, apology notes, flirty messages,
            emotional paragraphs, soulmate messages and heartfelt love notes.
            Whether you are looking for the perfect good morning text, a romantic
            anniversary message, a heartfelt apology note, or deep emotional
            paragraphs for your partner, you will find inspiration for every
            emotion and every love story.
          </p>
        </section>
      </main>
    </>
  );
}