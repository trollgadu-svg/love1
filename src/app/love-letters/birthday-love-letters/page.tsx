import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "75+ Best Birthday Love Letters – Romantic Wishes (2026) | LoveVerse",

  description:
    "Discover 75+ romantic birthday love letters, heartfelt birthday messages, emotional letter examples, and ready-to-copy templates for your girlfriend, boyfriend, wife, or husband to make their special day unforgettable.",

  keywords: [
    "birthday love letters",
    "birthday love letter",
    "romantic birthday love letter",
    "birthday letter for girlfriend",
    "birthday letter for boyfriend",
    "birthday letter for wife",
    "birthday letter for husband",
    "birthday wishes for my love",
    "romantic birthday wishes",
    "birthday messages for partner",
    "heart touching birthday letter",
    "emotional birthday message",
    "birthday letter examples",
    "birthday letter template",
    "happy birthday love letter",
    "birthday note for boyfriend",
    "birthday note for girlfriend",
    "love birthday message",
    "romantic birthday messages",
    "birthday wishes for lover",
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
      "https://myloveverse.com/love-letters/birthday-love-letters",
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
      "75+ Birthday Love Letters – Romantic Birthday Wishes & Messages (2026) | LoveVerse",

    description:
      "Read romantic birthday love letters, heartfelt birthday wishes, emotional messages, and meaningful letter templates to celebrate your partner's special day.",

    url:
      "https://myloveverse.com/love-letters/birthday-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/birthday-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Birthday Love Letters Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "75+ Birthday Love Letters – Romantic Birthday Wishes & Messages (2026) | LoveVerse",

    description:
      "Discover romantic birthday love letters, heartfelt birthday wishes, emotional messages, and ready-to-use birthday letter templates for your loved one.",

    images: ["/og/birthday-love-letters.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="birthday-love-letters" />;
}