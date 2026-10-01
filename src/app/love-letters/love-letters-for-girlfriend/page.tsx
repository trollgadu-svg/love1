import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title:"Love Letters for Girlfriend | Romantic Love Letter Examples for Her | LoveVerse",

  description:
    "Discover romantic love letters for girlfriend, heartfelt love letters for her, and beautiful love letter examples to make her feel loved, appreciated, and deeply special.",

  keywords: [
    "love letters for girlfriend",
    "love letter for girlfriend",
    "love letters for her",
    "love letter for her",
    "love letter to my girlfriend",
    "love letter to girlfriend",
    "love letters to my girlfriend",
    "love letter for gf",
    "love letter to her",
    "romantic love letter for girlfriend",
    "heart touching love letter for girlfriend",
    "short love letter for girlfriend",
    "best love letters for girlfriend",
    "love letter for my girlfriend",
    "letter to my girlfriend",
    "letter to girlfriend",
    "romantic letters for girlfriend",
    "cute love letter for girlfriend",
    "deep love letter for girlfriend",
    "sweet love letter for girlfriend",
    "love note for girlfriend",
    "love letter examples",
    "love letter template"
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
      "https://www.myloveverse.com/love-letters/love-letters-for-girlfriend",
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
      "Love Letters for Girlfriend | Romantic Love Letters for Her | LoveVerse",

    description:
      "Read romantic love letters for girlfriend, heartfelt love letters for her, and meaningful examples that help you express your love beautifully.",

    url:
      "https://www.myloveverse.com/love-letters/love-letters-for-girlfriend",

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

    title: "Love Letters for Girlfriend | Romantic Love Letters for Her | LoveVerse",

    description:
      "Explore romantic love letters for girlfriend, love letters for her, and heartfelt examples to make your message unforgettable.",

    images: ["/og/love-letters-for-girlfriend.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="love-letters-for-girlfriend" />;
}