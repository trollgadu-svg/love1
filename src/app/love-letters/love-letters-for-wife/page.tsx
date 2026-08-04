import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title: optimizedTitle || "75+ Best Love Letters for Wife – Deep & Romantic (2026) | LoveVerse",

  description:
    "Discover 75+ heartfelt love letters for your wife, romantic letter examples, emotional messages, and ready-to-copy templates to express your love, appreciation, gratitude, and deepest feelings.",

  keywords: [
    "love letters for wife",
    "love letter for wife",
    "romantic love letter for wife",
    "heart touching love letter for wife",
    "emotional love letter for wife",
    "deep love letter for wife",
    "sweet love letter for wife",
    "love message for wife",
    "romantic message for wife",
    "letter to my wife",
    "heartfelt letter for wife",
    "appreciation letter for wife",
    "thank you letter for wife",
    "love note for wife",
    "love letter examples",
    "love letter template",
    "husband to wife love letter",
    "romantic wife messages",
    "marriage love letter",
    "emotional messages for wife",
  ],

  authors: [
    {
      name: "LoveVerse Editorial Team",
    },
  ],

  creator: "LoveVerse",

  publisher: "LoveVerse",

  applicationName: "LoveVerse",

  category: "Love Letters",

  alternates: {
    canonical:
      "https://www.myloveverse.com/love-letters/love-letters-for-wife",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  openGraph: {
    title:
      "75+ Love Letters for Wife – Deep Romantic Messages (2026) | LoveVerse",

    description:
      "Read heartfelt love letters for your wife, romantic messages, emotional letter examples, and meaningful templates to express your love and appreciation.",

    url:
      "https://www.myloveverse.com/love-letters/love-letters-for-wife",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/love-letters-for-wife.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Letters for Wife Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "75+ Best Love Letters for Wife – Deep & Romantic (2026) | LoveVerse",

    description:
      "Discover heartfelt love letters for your wife, romantic messages, and emotional templates to express your love beautifully.",

    images: ["/og/love-letters-for-wife.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="love-letters-for-wife" />;
}