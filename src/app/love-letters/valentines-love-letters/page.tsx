import type { Metadata } from "next";
import { getSEOTitle } from "@/lib/seo-utils";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    optimizedTitle || "100+ Valentine's Love Letters for Couples (2026) | LoveVerse",

  description:
    "Discover 100+ Valentine's love letters, romantic Valentine messages, heartfelt letter examples, and ready-to-copy templates for your girlfriend, boyfriend, wife, husband, or someone special on Valentine's Day.",

  keywords: [
    "valentines love letters",
    "valentine's love letters",
    "valentines love letter",
    "valentine love letter",
    "valentine's day love letter",
    "romantic valentine message",
    "valentine letter for girlfriend",
    "valentine letter for boyfriend",
    "valentine message for wife",
    "valentine message for husband",
    "heart touching valentine message",
    "romantic valentine wishes",
    "love letter for valentine's day",
    "valentine love messages",
    "valentine love notes",
    "love letter examples",
    "love letter template",
    "romantic love messages",
    "happy valentine message",
    "valentine romantic wishes",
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
      "https://myloveverse.com/love-letters/valentines-love-letters",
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
      "100+ Valentine's Love Letters for Couples (2026) | LoveVerse",

    description:
      "Read romantic Valentine's love letters, heartfelt messages, emotional letter examples, and meaningful templates to celebrate Valentine's Day with someone you love.",

    url:
      "https://myloveverse.com/love-letters/valentines-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/valentines-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Valentine's Love Letters Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "100+ Valentine's Love Letters – Romantic Valentine Messages (2026) | LoveVerse",

    description:
      "Discover romantic Valentine's love letters, heartfelt messages, and beautiful templates to make Valentine's Day unforgettable.",

    images: ["/og/valentines-love-letters.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="valentines-love-letters" />;
}