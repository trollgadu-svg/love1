import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "100+ Best Deep Love Letters – Emotional & Moving (2026) | LoveVerse",

  description:
    "Discover 50+ long love letters, deep romantic letter examples, heartfelt messages, and ready-to-copy templates to express your deepest feelings to your girlfriend, boyfriend, wife, husband, or someone special.",

  keywords: [
    "long love letters",
    "long love letter",
    "deep love letters",
    "long romantic letter",
    "heart touching love letter",
    "emotional love letter",
    "long love message",
    "romantic love letter",
    "love letter for girlfriend",
    "love letter for boyfriend",
    "love letter for wife",
    "love letter for husband",
    "love letter for partner",
    "love letter examples",
    "love letter template",
    "long heartfelt letter",
    "true love letter",
    "deep romantic messages",
    "romantic letter examples",
    "long emotional love letter",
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
      "https://myloveverse.com/love-letters/long-love-letters",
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
      "50+ Long Love Letters – Deep Romantic Letters for Your Partner (2026) | LoveVerse",

    description:
      "Read long love letters, heartfelt romantic messages, emotional letter examples, and meaningful templates to express your deepest feelings beautifully.",

    url:
      "https://myloveverse.com/love-letters/long-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/long-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Long Love Letters Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "50+ Long Love Letters – Deep Romantic Letters for Your Partner (2026) | LoveVerse",

    description:
      "Discover long love letters, heartfelt romantic messages, and emotional templates to express your deepest feelings.",

    images: ["/og/long-love-letters.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="long-love-letters" />;
}