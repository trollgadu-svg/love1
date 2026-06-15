// src/app/quotes/marriage-quotes/page.tsx

import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title:
    "500+ Romantic Marriage Quotes | LoveVerse",

  description:
    "Discover heartfelt marriage quotes, emotional husband-wife sayings, wedding captions, forever-love messages and timeless romantic words for couples deeply in love.",

  keywords: [
    "marriage quotes",
    "romantic marriage quotes",
    "wedding quotes",
    "husband wife quotes",
    "forever love quotes",
    "married life quotes",
    "relationship commitment quotes",
    "romantic wedding captions",
    "soulmate marriage sayings",
    "couple love messages",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/marriage-quotes",
  },

  openGraph: {
    title:
      "500+ Romantic Marriage Quotes | LoveVerse",

    description:
      "Beautiful marriage quotes, emotional wedding sayings, forever-love captions and heartfelt relationship messages.",

    url:
      "https://myloveverse.com/quotes/marriage-quotes",

    siteName: "LoveVerse",

    images: [
      {
        url:
          "https://myloveverse.com/images/marriage-og.jpg",

        width: 1200,
        height: 630,

        alt:
          "Romantic Marriage Quotes by LoveVerse",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Romantic Marriage Quotes | LoveVerse",

    description:
      "Heartfelt marriage quotes, emotional husband-wife messages and forever-love captions for couples.",

    images: [
      "https://myloveverse.com/images/marriage-og.jpg",
    ],
  },
};

export default function Page() {
  redirect(
    "/quotes/marriage-quotes/1"
  );
}