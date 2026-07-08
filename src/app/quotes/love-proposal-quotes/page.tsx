// src/app/quotes/love-proposal-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Love Proposal Quotes & Romantic Proposal Messages | LoveVerse",

  description:
    "Browse 500+ romantic love proposal quotes, heartfelt proposal messages, emotional confession quotes, engagement sayings, and beautiful words to help you express your love and ask the most important question.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/love-proposal-quotes",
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
      "500+ Love Proposal Quotes & Romantic Proposal Messages | LoveVerse",

    description:
      "Discover romantic proposal quotes, heartfelt confession messages, engagement quotes, soulmate sayings, and forever-love words for unforgettable proposals.",

    url:
      "https://myloveverse.com/quotes/love-proposal-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "https://myloveverse.com/images/proposal-og.jpg",
        width: 1200,
        height: 630,
        alt: "500+ Love Proposal Quotes & Romantic Proposal Messages | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Love Proposal Quotes & Romantic Proposal Messages | LoveVerse",

    description:
      "Explore romantic proposal quotes, heartfelt love confession messages, engagement sayings, and beautiful proposal ideas for someone special.",

    images: [
      "https://myloveverse.com/images/proposal-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/love-proposal-quotes/1");
}