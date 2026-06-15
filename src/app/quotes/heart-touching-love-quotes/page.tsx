// src/app/quotes/heart-touching-love-quotes/page.tsx

import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title:
    "500+ Heart Touching Love Quotes | LoveVerse",

  description:
    "Discover emotional heart touching love quotes, deep romantic feelings, unforgettable relationship words and soulful emotional messages for couples deeply in love.",

  keywords: [
    "heart touching love quotes",
    "deep emotional love quotes",
    "romantic emotional sayings",
    "soul touching relationship quotes",
    "deep love captions",
    "emotional romantic messages",
    "heartfelt love quotes",
    "true love sayings",
    "relationship feelings quotes",
    "unforgettable love words",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/heart-touching-love-quotes",
  },

  openGraph: {
    title:
      "500+ Heart Touching Love Quotes | LoveVerse",

    description:
      "Deep emotional love quotes, romantic relationship sayings and unforgettable heartfelt messages for couples deeply in love.",

    url:
      "https://myloveverse.com/quotes/heart-touching-love-quotes",

    siteName: "LoveVerse",

    images: [
      {
        url:
          "https://myloveverse.com/images/heart-touching-og.jpg",

        width: 1200,
        height: 630,

        alt:
          "Heart Touching Love Quotes by LoveVerse",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Heart Touching Love Quotes | LoveVerse",

    description:
      "Deep emotional love quotes, unforgettable romantic feelings and heartfelt relationship captions.",

    images: [
      "https://myloveverse.com/images/heart-touching-og.jpg",
    ],
  },
};

export default function Page() {
  redirect(
    "/quotes/heart-touching-love-quotes/1"
  );
}