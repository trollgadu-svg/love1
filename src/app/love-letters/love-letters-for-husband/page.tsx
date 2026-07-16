import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "75+ Best Love Letters for Husband – Heartfelt (2026) | LoveVerse",

  description:
    "Discover 75+ heartfelt love letters for your husband, romantic letter examples, emotional messages, and ready-to-copy templates to express your love, appreciation, gratitude, and deepest feelings.",

  keywords: [
    "love letters for husband",
    "love letter for husband",
    "romantic love letter for husband",
    "heart touching love letter for husband",
    "emotional love letter for husband",
    "sweet love letter for husband",
    "deep love letter for husband",
    "love message for husband",
    "romantic message for husband",
    "letter to my husband",
    "heartfelt letter for husband",
    "appreciation letter for husband",
    "thank you letter for husband",
    "love note for husband",
    "love letter examples",
    "love letter template",
    "wife to husband love letter",
    "romantic husband messages",
    "marriage love letter",
    "emotional messages for husband",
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
      "https://myloveverse.com/love-letters/love-letters-for-husband",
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
      "75+ Love Letters for Husband – Heartfelt Romantic Letters (2026) | LoveVerse",

    description:
      "Read heartfelt love letters for your husband, romantic messages, emotional letter examples, and meaningful templates to express your love and appreciation.",

    url:
      "https://myloveverse.com/love-letters/love-letters-for-husband",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/love-letters-for-husband.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Letters for Husband Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "75+ Love Letters for Husband – Heartfelt Romantic Letters (2026) | LoveVerse",

    description:
      "Discover heartfelt love letters for your husband, romantic messages, and emotional templates to express your love beautifully.",

    images: ["/og/love-letters-for-husband.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="love-letters-for-husband" />;
}