// src/app/quotes/short-love-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Short Love Quotes, Cute Romantic Sayings & Captions | LoveVerse",

  description:
    "Browse 500+ short love quotes, cute romantic sayings, sweet couple captions, heartfelt relationship messages, and beautiful words to express your love.",

  keywords: [
    "short love quotes",
    "short romantic quotes",
    "cute love quotes",
    "sweet love quotes",
    "short love sayings",
    "love captions",
    "relationship quotes",
    "heart touching love quotes",
    "true love quotes",
    "love messages",
    "short quotes for girlfriend",
    "short quotes for boyfriend",
    "sweet relationship messages",
    "flirty love quotes",
    "cute soulmate quotes",
    "couple captions",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/short-love-quotes",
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
      "500+ Short Love Quotes, Cute Romantic Sayings & Captions | LoveVerse",

    description:
      "Discover short love quotes, romantic messages, adorable relationship captions, sweet couple sayings, and heartfelt words to express your love.",

    url:
      "https://myloveverse.com/quotes/short-love-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url:
          "https://myloveverse.com/images/short-love-og.jpg",
        width: 1200,
        height: 630,
        alt:
          "500+ Short Love Quotes, Cute Romantic Sayings & Captions | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Short Love Quotes, Cute Romantic Sayings & Captions | LoveVerse",

    description:
      "Explore short love quotes, sweet romantic messages, adorable couple captions, and heartfelt relationship sayings.",

    images: [
      "https://myloveverse.com/images/short-love-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/short-love-quotes/1");
}