// src/app/quotes/cute-love-quotes/page.tsx

import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title:
    "500+ Cute Love Quotes | LoveVerse",

  description:
    "Discover adorable romantic quotes, sweet relationship captions, emotional couple messages and cute love sayings written for couples deeply in love.",

  keywords: [
    "cute love quotes",
    "adorable relationship quotes",
    "sweet couple captions",
    "cute romantic sayings",
    "relationship messages",
    "cute couple quotes",
    "romantic captions",
    "love sayings",
    "heart touching love quotes",
    "sweet romantic messages",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/cute-love-quotes",
  },

  openGraph: {
    title:
      "500+ Cute Love Quotes | LoveVerse",

    description:
      "Adorable romantic quotes, sweet relationship captions and emotional couple messages for people deeply in love.",

    url:
      "https://myloveverse.com/quotes/cute-love-quotes",

    siteName: "LoveVerse",

    images: [
      {
        url:
          "https://myloveverse.com/images/cute-love-og.jpg",

        width: 1200,
        height: 630,

        alt:
          "Cute Love Quotes by LoveVerse",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Cute Love Quotes | LoveVerse",

    description:
      "Sweet romantic quotes, adorable relationship captions and emotional couple sayings.",

    images: [
      "https://myloveverse.com/images/cute-love-og.jpg",
    ],
  },
};

export default function Page() {
  redirect(
    "/quotes/cute-love-quotes/1"
  );
}