import type { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title: "First Love Letters: 15+ Examples & How to Write One | LoveVerse",

  description:
    "Explore 15 first love letter examples for a crush, girlfriend, boyfriend, or someone special, plus a simple four-step guide and short messages to make your first confession personal.",

  keywords: [
    "first love letter",
    "first love letters",
    "first love letter examples",
    "first love letter to a girlfriend",
    "first love letter to a boyfriend",
    "first love letter to a crush",
    "sweet first love letter",
    "deep first love letter",
    "short first love letter",
    "first love confession letter",
    "how to write a first love letter",
    "first love letter ideas",
    "first love letter messages",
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
      "https://www.myloveverse.com/love-letters/first-love-letter",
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
      "First Love Letters: 15+ Examples and Writing Tips | LoveVerse",

    description:
      "Find first love letter examples for a crush, girlfriend, or boyfriend, with short messages and practical tips for expressing your feelings.",

    url:
      "https://www.myloveverse.com/love-letters/first-love-letter",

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

    title: "First Love Letters: 15+ Examples and Writing Tips | LoveVerse",

    description:
      "Read first love letter examples for a crush, girlfriend, or boyfriend, and learn how to make your first message feel personal.",

    images: ["/og/first-love-letter.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="first-love-letter" />;
}