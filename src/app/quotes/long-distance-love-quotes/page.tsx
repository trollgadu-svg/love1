// src/app/quotes/long-distance-love-quotes/page.tsx

import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title:
    "500+ Long Distance Love Quotes | LoveVerse",

  description:
    "Discover emotional long distance relationship quotes, missing-you messages, heartfelt romantic sayings and forever-love captions for couples separated by distance.",

  keywords: [
    "long distance love quotes",
    "long distance relationship quotes",
    "missing you quotes",
    "distance relationship captions",
    "emotional love messages",
    "heart touching distance quotes",
    "forever love sayings",
    "romantic waiting quotes",
    "love across distance quotes",
    "couple distance messages",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/long-distance-love-quotes",
  },

  openGraph: {
    title:
      "500+ Long Distance Love Quotes | LoveVerse",

    description:
      "Emotional long distance relationship quotes, missing-you captions and heartfelt forever-love messages.",

    url:
      "https://myloveverse.com/quotes/long-distance-love-quotes",

    siteName: "LoveVerse",

    images: [
      {
        url:
          "https://myloveverse.com/images/long-distance-og.jpg",

        width: 1200,
        height: 630,

        alt:
          "Long Distance Love Quotes by LoveVerse",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Long Distance Love Quotes | LoveVerse",

    description:
      "Heartfelt distance relationship quotes, emotional missing-you messages and forever-love captions.",

    images: [
      "https://myloveverse.com/images/long-distance-og.jpg",
    ],
  },
};

export default function Page() {
  redirect(
    "/quotes/long-distance-love-quotes/1"
  );
}