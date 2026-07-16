import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "100+ Best Anniversary Love Letters (2026) | LoveVerse",

  description:
    "Discover 100+ romantic anniversary love letters, heartfelt anniversary messages, emotional letter examples, and ready-to-copy templates for your wife, husband, boyfriend, or girlfriend.",

  keywords: [
    "anniversary love letters",
    "romantic anniversary love letters",
    "anniversary letter",
    "love letter for anniversary",
    "anniversary messages",
    "happy anniversary love letter",
    "heart touching anniversary letter",
    "anniversary letter for wife",
    "anniversary letter for husband",
    "anniversary letter for girlfriend",
    "anniversary letter for boyfriend",
    "romantic anniversary messages",
    "anniversary wishes",
    "anniversary letter examples",
    "anniversary love message",
    "love letter template",
    "romantic letter",
    "relationship anniversary letter",
    "anniversary note",
    "emotional anniversary message",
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
      "https://myloveverse.com/love-letters/anniversary-love-letters",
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
      "100+ Anniversary Love Letters – Romantic Anniversary Messages (2026) | LoveVerse",

    description:
      "Discover romantic anniversary love letters, heartfelt anniversary messages, emotional letter examples, and meaningful words to celebrate your love journey together.",

    url:
      "https://myloveverse.com/love-letters/anniversary-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/anniversary-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Anniversary Love Letters Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "100+ Anniversary Love Letters – Romantic Anniversary Messages (2026) | LoveVerse",

    description:
      "Read 100+ romantic anniversary love letters, heartfelt anniversary messages, and emotional letter templates for every relationship.",

    images: ["/og/anniversary-love-letters.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="anniversary-love-letters" />;
}