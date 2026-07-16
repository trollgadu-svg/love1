import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "100+ Best Good Night Love Letters – Romantic (2026) | LoveVerse",

  description:
    "Discover 100+ good night love letters, romantic bedtime messages, heartfelt letter examples, and ready-to-copy templates for your girlfriend, boyfriend, wife, husband, or someone special.",

  keywords: [
    "good night love letters",
    "good night love letter",
    "good night love messages",
    "good night romantic message",
    "good night message for girlfriend",
    "good night message for boyfriend",
    "good night message for wife",
    "good night message for husband",
    "good night paragraph",
    "bedtime love message",
    "sweet good night message",
    "heart touching good night message",
    "good night love note",
    "good night letter",
    "love letter before sleep",
    "good night wishes for my love",
    "love letter examples",
    "love letter template",
    "romantic bedtime wishes",
    "night love messages",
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
      "https://myloveverse.com/love-letters/good-night-love-letters",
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
      "100+ Good Night Love Letters – Romantic Bedtime Messages (2026) | LoveVerse",

    description:
      "Read romantic good night love letters, heartfelt bedtime messages, emotional letter examples, and meaningful templates to end the day with love.",

    url:
      "https://myloveverse.com/love-letters/good-night-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/good-night-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Good Night Love Letters Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "100+ Good Night Love Letters – Romantic Bedtime Messages (2026) | LoveVerse",

    description:
      "Discover romantic good night love letters, heartfelt bedtime messages, and beautiful templates to end your loved one's day with love.",

    images: ["/og/good-night-love-letters.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="good-night-love-letters" />;
}