// src/app/quotes/deep-love-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Deep Love Quotes, Soulmate Messages & Romantic Sayings | LoveVerse",

  description:
    "Browse 500+ deep love quotes, heartfelt soulmate messages, emotional relationship quotes, meaningful romantic sayings, forever love quotes, and touching words for someone you truly love.",

  keywords: [
    "deep love quotes",
    "deep love quotes for her",
    "deep love quotes for him",
    "romantic deep love quotes",
    "soulmate quotes",
    "heart touching love quotes",
    "emotional love quotes",
    "true love quotes",
    "meaningful love quotes",
    "deep relationship quotes",
    "unconditional love quotes",
    "forever love quotes",
    "love messages",
    "romantic sayings",
    "love captions",
    "deep romantic quotes",
    "deep emotional quotes",
    "relationship quotes",
    "couple love quotes",
    "soul touching love quotes",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/deep-love-quotes",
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
      "500+ Deep Love Quotes, Soulmate Messages & Romantic Sayings | LoveVerse",

    description:
      "Discover heartfelt deep love quotes, soulmate messages, emotional relationship quotes, meaningful romantic sayings, and forever love words.",

    url:
      "https://myloveverse.com/quotes/deep-love-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "https://myloveverse.com/images/deep-love-og.jpg",
        width: 1200,
        height: 630,
        alt: "500+ Deep Love Quotes, Soulmate Messages & Romantic Sayings | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Deep Love Quotes, Soulmate Messages & Romantic Sayings | LoveVerse",

    description:
      "Explore heartfelt deep love quotes, soulmate messages, emotional relationship sayings, and beautiful words for someone special.",

    images: [
      "https://myloveverse.com/images/deep-love-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/deep-love-quotes/1");
}