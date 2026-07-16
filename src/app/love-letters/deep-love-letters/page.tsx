import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "100+ Best Deep Love Letters – Emotional & Moving (2026) | LoveVerse",

  description:
    "Discover 100+ deep love letters, emotional love letter examples, heart touching messages, and ready-to-copy templates to express your deepest feelings for your girlfriend, boyfriend, wife, or husband.",

  keywords: [
    "deep love letters",
    "deep love letter",
    "emotional love letter",
    "heart touching love letter",
    "deep emotional love letter",
    "romantic deep love letter",
    "love letter from the heart",
    "deep romantic messages",
    "heart touching messages",
    "love letter for girlfriend",
    "love letter for boyfriend",
    "love letter for wife",
    "love letter for husband",
    "emotional letter for my love",
    "deep love message",
    "romantic emotional message",
    "love letter examples",
    "love letter template",
    "deep feelings message",
    "heartfelt love letter",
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
      "https://myloveverse.com/love-letters/deep-love-letters",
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
      "100+ Deep Love Letters – Emotional & Heart Touching Messages (2026) | LoveVerse",

    description:
      "Read deep love letters, emotional love letter examples, heart touching messages, and meaningful templates to express your deepest emotions.",

    url:
      "https://myloveverse.com/love-letters/deep-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/deep-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Deep Love Letters Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "100+ Deep Love Letters – Emotional & Heart Touching Messages (2026) | LoveVerse",

    description:
      "Discover deep love letters, emotional messages, and heart touching letter templates to express your deepest feelings.",

    images: ["/og/deep-love-letters.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="deep-love-letters" />;
}