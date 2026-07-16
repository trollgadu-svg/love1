import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "100+ Best Long Distance Love Letters for Couples (2026) | LoveVerse",

  description:
    "Discover 100+ long distance love letters, heartfelt LDR letter examples, emotional messages, and ready-to-copy templates to stay connected with your girlfriend, boyfriend, wife, or husband across the miles.",

  keywords: [
    "long distance love letters",
    "long distance love letter",
    "love letter for long distance relationship",
    "LDR love letter",
    "long distance relationship letter",
    "long distance relationship messages",
    "long distance love messages",
    "missing you love letter",
    "miss you letter",
    "heart touching long distance message",
    "romantic long distance letter",
    "love letter for girlfriend long distance",
    "love letter for boyfriend long distance",
    "emotional long distance letter",
    "long distance relationship quotes",
    "love letter examples",
    "love letter template",
    "relationship letter",
    "LDR messages",
    "romantic messages for long distance",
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
      "https://myloveverse.com/love-letters/long-distance-love-letters",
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
      "100+ Long Distance Love Letters – Emotional Messages for Couples (2026) | LoveVerse",

    description:
      "Read heartfelt long distance love letters, emotional LDR messages, and meaningful letter templates to keep your relationship strong across the miles.",

    url:
      "https://myloveverse.com/love-letters/long-distance-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/long-distance-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Long Distance Love Letters Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "100+ Long Distance Love Letters – Emotional Messages for Couples (2026) | LoveVerse",

    description:
      "Discover heartfelt long distance love letters, emotional LDR messages, and romantic templates to stay connected with the one you love.",

    images: ["/og/long-distance-love-letters.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="long-distance-love-letters" />;
}