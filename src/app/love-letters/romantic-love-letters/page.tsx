import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "100+ Best Romantic Love Letters – Heartfelt (2026) | LoveVerse",

  description:
    "Discover 100+ romantic love letters, heartfelt love letter examples, emotional messages, and ready-to-copy templates to express your deepest feelings for your girlfriend, boyfriend, wife, husband, or someone special.",

  keywords: [
    "romantic love letters",
    "romantic love letter",
    "love letters",
    "love letter",
    "heart touching love letter",
    "emotional love letter",
    "deep love letter",
    "romantic letter",
    "heartfelt love messages",
    "love message",
    "romantic messages",
    "love letter examples",
    "love letter template",
    "love letter for girlfriend",
    "love letter for boyfriend",
    "love letter for wife",
    "love letter for husband",
    "true love letter",
    "love notes",
    "romantic words for your love",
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
      "https://myloveverse.com/love-letters/romantic-love-letters",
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
      "100+ Romantic Love Letters – Heartfelt Messages & Templates (2026) | LoveVerse",

    description:
      "Read romantic love letters, heartfelt letter examples, emotional messages, and meaningful templates to express your deepest feelings beautifully.",

    url:
      "https://myloveverse.com/love-letters/romantic-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/romantic-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Romantic Love Letters Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "100+ Romantic Love Letters – Heartfelt Messages & Templates (2026) | LoveVerse",

    description:
      "Discover romantic love letters, heartfelt messages, emotional letter examples, and beautiful templates for every relationship.",

    images: ["/og/romantic-love-letters.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="romantic-love-letters" />;
}