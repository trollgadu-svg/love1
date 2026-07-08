// src/app/quotes/heart-touching-love-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Heart Touching Love Quotes & Emotional Romantic Messages | LoveVerse",

  description:
    "Browse 500+ heart touching love quotes, deep emotional love messages, romantic relationship quotes, heartfelt sayings, and beautiful words to express your deepest feelings.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/heart-touching-love-quotes",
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
      "500+ Heart Touching Love Quotes & Emotional Romantic Messages | LoveVerse",

    description:
      "Discover heartfelt love quotes, emotional romantic messages, deep relationship sayings, touching couple quotes, and meaningful words for every stage of love.",

    url:
      "https://myloveverse.com/quotes/heart-touching-love-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url:
          "https://myloveverse.com/images/heart-touching-og.jpg",
        width: 1200,
        height: 630,
        alt:
          "500+ Heart Touching Love Quotes & Emotional Romantic Messages | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Heart Touching Love Quotes & Emotional Romantic Messages | LoveVerse",

    description:
      "Explore heart touching love quotes, deep emotional messages, romantic relationship sayings, and heartfelt words for someone special.",

    images: [
      "https://myloveverse.com/images/heart-touching-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/heart-touching-love-quotes/1");
}