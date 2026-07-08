// src/app/quotes/cute-love-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Cute Love Quotes, Sweet Romantic Messages & Captions | LoveVerse",

  description:
    "Browse 500+ cute love quotes, sweet romantic messages, adorable couple captions, heartfelt relationship sayings, flirty texts, and beautiful words to make your loved one smile.",

  keywords: [
    "cute love quotes",
    "cute romantic quotes",
    "sweet love quotes",
    "adorable love quotes",
    "cute couple quotes",
    "romantic messages",
    "love captions",
    "relationship quotes",
    "heart touching love quotes",
    "true love quotes",
    "love messages",
    "cute relationship captions",
    "love sayings",
    "romantic captions",
    "cute quotes for girlfriend",
    "cute quotes for boyfriend",
    "sweet relationship messages",
    "flirty love quotes",
    "cute soulmate quotes",
    "couple captions",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/cute-love-quotes",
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
      "500+ Cute Love Quotes, Sweet Romantic Messages & Captions | LoveVerse",

    description:
      "Discover cute love quotes, romantic messages, adorable relationship captions, sweet couple sayings, and heartfelt words to express your love.",

    url:
      "https://myloveverse.com/quotes/cute-love-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url:
          "https://myloveverse.com/images/cute-love-og.jpg",
        width: 1200,
        height: 630,
        alt:
          "500+ Cute Love Quotes, Sweet Romantic Messages & Captions | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Cute Love Quotes, Sweet Romantic Messages & Captions | LoveVerse",

    description:
      "Explore cute love quotes, sweet romantic messages, adorable couple captions, and heartfelt relationship sayings.",

    images: [
      "https://myloveverse.com/images/cute-love-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/cute-love-quotes/1");
}