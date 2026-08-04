import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title: optimizedTitle || "100+ Best Good Morning Love Letters – Sweet Ideas (2026) | LoveVerse",

  description:
    "Discover 100+ good morning love letters, sweet morning messages, romantic good morning wishes, and heartfelt letter templates for your girlfriend, boyfriend, wife, or husband to brighten every morning.",

  keywords: [
    "good morning love letters",
    "good morning love letter",
    "good morning love messages",
    "romantic good morning message",
    "good morning letter for girlfriend",
    "good morning letter for boyfriend",
    "good morning letter for wife",
    "good morning letter for husband",
    "sweet morning messages",
    "heart touching good morning message",
    "good morning wishes for my love",
    "romantic morning messages",
    "good morning text for partner",
    "morning love message",
    "good morning letter examples",
    "good morning letter template",
    "love message to start the day",
    "beautiful good morning message",
    "good morning paragraph for my love",
    "morning love wishes",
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
      "https://www.myloveverse.com/love-letters/good-morning-love-letters",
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
      "100+ Good Morning Love Letters – Sweet Morning Messages (2026) | LoveVerse",

    description:
      "Read romantic good morning love letters, sweet morning messages, and heartfelt letter templates to make your partner smile every morning.",

    url:
      "https://www.myloveverse.com/love-letters/good-morning-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/good-morning-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Good Morning Love Letters Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "100+ Best Good Morning Love Letters – Sweet Ideas (2026) | LoveVerse",

    description:
      "Discover romantic good morning love letters, sweet morning messages, and heartfelt templates to brighten your loved one's day.",

    images: ["/og/good-morning-love-letters.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="good-morning-love-letters" />;
}