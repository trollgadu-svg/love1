import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "75+ Best Apology Love Letters – Forgiveness (2026) | LoveVerse",

  description:
    "Discover 75+ heartfelt apology love letters, sincere sorry messages, forgiveness letter examples, and ready-to-use templates to rebuild trust, heal relationships, and reconnect with your loved one.",

  keywords: [
    "apology love letters",
    "sorry love letter",
    "forgiveness letter",
    "apology letter to girlfriend",
    "apology letter to boyfriend",
    "love apology letter",
    "romantic apology letter",
    "heartfelt apology letter",
    "sorry message for my love",
    "forgive me letter",
    "apology messages",
    "relationship apology",
    "sorry letter examples",
    "sorry letter template",
    "emotional apology letter",
    "letter asking for forgiveness",
    "love forgiveness message",
    "apology note",
    "relationship healing letter",
    "sorry messages for loved one",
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
      "https://myloveverse.com/love-letters/apology-love-letters",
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
      "75+ Apology Love Letters – Sorry Messages & Forgiveness Letters (2026) | LoveVerse",

    description:
      "Read heartfelt apology love letters, sincere sorry messages, forgiveness letter examples, and meaningful words to rebuild trust and reconnect with your loved one.",

    url:
      "https://myloveverse.com/love-letters/apology-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/apology-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Apology Love Letters Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "75+ Apology Love Letters – Sorry Messages & Forgiveness Letters (2026) | LoveVerse",

    description:
      "Discover heartfelt apology love letters, sincere sorry messages, and forgiveness letter templates to heal your relationship.",

    images: ["/og/apology-love-letters.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="apology-love-letters" />;
}