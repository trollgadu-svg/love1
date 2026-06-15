// src/app/quotes/sad-love-quotes/page.tsx

import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title:
    "500+ Emotional Sad Love Quotes | LoveVerse",

  description:
    "Discover emotional sad love quotes, heartbreak sayings, breakup captions, painful relationship messages and healing words for broken hearts.",

  keywords: [
    "sad love quotes",
    "heartbreak quotes",
    "breakup quotes",
    "emotional sad quotes",
    "painful relationship quotes",
    "broken heart quotes",
    "heart touching sad quotes",
    "deep emotional sayings",
    "love pain quotes",
    "healing relationship messages",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/sad-love-quotes",
  },

  openGraph: {
    title:
      "500+ Emotional Sad Love Quotes | LoveVerse",

    description:
      "Heartbreak quotes, emotional breakup sayings, painful relationship captions and deep emotional love messages.",

    url:
      "https://myloveverse.com/quotes/sad-love-quotes",

    siteName: "LoveVerse",

    images: [
      {
        url:
          "https://myloveverse.com/images/sad-love-og.jpg",

        width: 1200,
        height: 630,

        alt:
          "Emotional Sad Love Quotes by LoveVerse",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Emotional Sad Love Quotes | LoveVerse",

    description:
      "Heartbreak quotes, painful relationship messages and emotional healing words for broken hearts.",

    images: [
      "https://myloveverse.com/images/sad-love-og.jpg",
    ],
  },
};

export default function Page() {
  redirect(
    "/quotes/sad-love-quotes/1"
  );
}