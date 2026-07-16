import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "25+ Best First Love Letters – Express Your Feelings (2026) | LoveVerse",

  description:
    "Discover 25+ first love letter examples, heartfelt templates, and romantic messages to express your feelings for the first time. Find ready-to-use letters for your girlfriend, boyfriend, crush, or someone special.",

  keywords: [
    "first love letter",
    "first love letters",
    "first love letter examples",
    "first love letter in english",
    "first love letter to girlfriend",
    "first love letter to boyfriend",
    "first love letter to crush",
    "first romantic letter",
    "love letter for first love",
    "love letter first time",
    "first proposal letter",
    "love confession letter",
    "romantic first message",
    "heart touching first love letter",
    "first love message",
    "love letter template",
    "beginner love letter",
    "romantic letter examples",
    "how to write a first love letter",
    "love confession message",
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
      "https://myloveverse.com/love-letters/first-love-letter",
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
      "25+ First Love Letter Examples – How to Express Your Feelings (2026) | LoveVerse",

    description:
      "Read heartfelt first love letter examples, romantic confession letters, and ready-to-copy templates to express your feelings with confidence.",

    url:
      "https://myloveverse.com/love-letters/first-love-letter",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/first-love-letter.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse First Love Letter Examples Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "25+ First Love Letter Examples – How to Express Your Feelings (2026) | LoveVerse",

    description:
      "Discover first love letter examples, romantic confession messages, and heartfelt templates to express your feelings for the first time.",

    images: ["/og/first-love-letter.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="first-love-letter" />;
}