import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "100+ Best Romantic Love Letters – Heartfelt (2026) | LoveVerse",

  description:
    "Discover 100+ short love letters, sweet romantic notes, heartfelt message examples, and ready-to-copy templates for your girlfriend, boyfriend, wife, husband, or someone special.",

  keywords: [
    "short love letters",
    "short love letter",
    "sweet love letters",
    "romantic short love letter",
    "heart touching short love letter",
    "short romantic messages",
    "love notes",
    "romantic notes",
    "short love notes",
    "cute love messages",
    "heartfelt love messages",
    "short love message",
    "love letter for girlfriend",
    "love letter for boyfriend",
    "love letter for wife",
    "love letter for husband",
    "love letter examples",
    "love letter template",
    "romantic messages",
    "quick love messages",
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
      "https://myloveverse.com/love-letters/short-love-letters",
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
      "100+ Short Love Letters – Sweet Romantic Notes & Messages (2026) | LoveVerse",

    description:
      "Read short love letters, romantic notes, heartfelt message examples, and meaningful templates to express your love in just a few words.",

    url:
      "https://myloveverse.com/love-letters/short-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/short-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Short Love Letters Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "100+ Short Love Letters – Sweet Romantic Notes & Messages (2026) | LoveVerse",

    description:
      "Discover short love letters, romantic notes, heartfelt messages, and beautiful templates to express your love in just a few words.",

    images: ["/og/short-love-letters.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="short-love-letters" />;
}