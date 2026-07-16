import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "100+ Best Love Letters for Girlfriend – Examples (2026) | LoveVerse",

  description:
    "Discover 100+ romantic love letters for your girlfriend, heartfelt letter examples, emotional messages, and ready-to-copy templates to express your love, appreciation, and deepest feelings.",

  keywords: [
    "love letters for girlfriend",
    "love letter for girlfriend",
    "romantic love letter for girlfriend",
    "emotional love letter for girlfriend",
    "heart touching love letter for girlfriend",
    "cute love letter for girlfriend",
    "long love letter for girlfriend",
    "deep love letter for girlfriend",
    "sweet love letter for girlfriend",
    "love message for girlfriend",
    "love paragraph for girlfriend",
    "romantic message for girlfriend",
    "letter to my girlfriend",
    "heartfelt letter for girlfriend",
    "love letter examples",
    "love letter template",
    "love note for girlfriend",
    "relationship letter",
    "love messages",
    "romantic letters",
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
      "https://myloveverse.com/love-letters/love-letters-for-girlfriend",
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
      "100+ Love Letters for Girlfriend – Romantic Examples & Templates (2026) | LoveVerse",

    description:
      "Read romantic love letters for your girlfriend, heartfelt messages, emotional letter examples, and meaningful templates to express your deepest feelings.",

    url:
      "https://myloveverse.com/love-letters/love-letters-for-girlfriend",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/love-letters-for-girlfriend.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Letters for Girlfriend Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "100+ Love Letters for Girlfriend – Romantic Examples & Templates (2026) | LoveVerse",

    description:
      "Discover romantic love letters for your girlfriend, heartfelt messages, and emotional templates to express your love beautifully.",

    images: ["/og/love-letters-for-girlfriend.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="love-letters-for-girlfriend" />;
}