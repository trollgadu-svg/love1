import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";
import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title: optimizedTitle || "100+ Best Romantic Love Letters – Heartfelt (2026) | LoveVerse",

  description:
    "Explore 75+ proposal love letters, romantic proposal messages, heartfelt proposal letter examples, and emotional templates to help you propose with confidence and love.",

  keywords: [
    "proposal love letters",
    "proposal love letter",
    "love proposal letter",
    "proposal letter",
    "romantic proposal letter",
    "proposal message",
    "marriage proposal letter",
    "proposal messages",
    "proposal text",
    "proposal ideas",
    "proposal speech",
    "proposal message for girlfriend",
    "proposal message for boyfriend",
    "proposal letter for girlfriend",
    "proposal letter for boyfriend",
    "romantic proposal message",
    "how to propose",
    "proposal words",
    "proposal quotes",
    "love letters",
    "romantic love letters",
    "love letter examples",
    "proposal templates",
    "proposal wishes",
    "love proposal messages",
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
      "https://www.myloveverse.com/love-letters/proposal-love-letters",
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
      "75+ Proposal Love Letters & Romantic Proposal Messages",

    description:
      "Discover romantic proposal love letters, proposal messages, heartfelt examples, and emotional templates to help you express your feelings beautifully.",

    url:
      "https://www.myloveverse.com/love-letters/proposal-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/proposal-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "Proposal Love Letters and Romantic Proposal Messages",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "100+ Best Romantic Love Letters – Heartfelt (2026) | LoveVerse",

    description:
      "Find romantic proposal love letters, proposal messages, and heartfelt examples to create the perfect proposal.",

    images: [
      "/og/proposal-love-letters.jpg",
    ],
  },

  other: {
    "theme-color": "#ec4899",
  },
};
export default function Page() {
  return <LoveLettersCategoryPage slug="proposal-love-letters" />;
}