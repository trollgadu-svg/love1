import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "100+ Best Love Letters for Boyfriend – Examples (2026) | LoveVerse",

  description:
    "Discover 100+ romantic love letters for your boyfriend, heartfelt letter examples, emotional messages, and ready-to-copy templates to express your love, appreciation, and deepest feelings.",

  keywords: [
    "love letters for boyfriend",
    "love letter for boyfriend",
    "romantic love letter for boyfriend",
    "emotional love letter for boyfriend",
    "heart touching love letter for boyfriend",
    "cute love letter for boyfriend",
    "long love letter for boyfriend",
    "deep love letter for boyfriend",
    "sweet love letter for boyfriend",
    "love message for boyfriend",
    "love paragraph for boyfriend",
    "romantic message for boyfriend",
    "letter to my boyfriend",
    "heartfelt letter for boyfriend",
    "love letter examples",
    "love letter template",
    "love note for boyfriend",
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
      "https://myloveverse.com/love-letters/love-letters-for-boyfriend",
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
      "100+ Love Letters for Boyfriend – Romantic Examples & Templates (2026) | LoveVerse",

    description:
      "Read romantic love letters for your boyfriend, heartfelt messages, emotional letter examples, and meaningful templates to express your deepest feelings.",

    url:
      "https://myloveverse.com/love-letters/love-letters-for-boyfriend",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/love-letters-for-boyfriend.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Letters for Boyfriend Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "100+ Love Letters for Boyfriend – Romantic Examples & Templates (2026) | LoveVerse",

    description:
      "Discover romantic love letters for your boyfriend, heartfelt messages, and emotional templates to express your love beautifully.",

    images: ["/og/love-letters-for-boyfriend.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="love-letters-for-boyfriend" />;
}