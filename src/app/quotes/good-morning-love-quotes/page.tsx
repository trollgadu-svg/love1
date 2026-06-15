// src/app/quotes/good-morning-love-quotes/page.tsx

import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title:
    "500+ Good Morning Love Quotes | LoveVerse",

  description:
    "Discover sweet romantic good morning quotes, emotional wake-up messages, beautiful sunrise captions and heartfelt morning wishes for couples deeply in love.",

  keywords: [
    "good morning love quotes",
    "romantic morning quotes",
    "sweet wake up messages",
    "morning love captions",
    "cute morning relationship quotes",
    "good morning romantic sayings",
    "heart touching morning messages",
    "morning wishes for couples",
    "sunrise love quotes",
    "beautiful morning messages",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/good-morning-love-quotes",
  },

  openGraph: {
    title:
      "500+ Good Morning Love Quotes | LoveVerse",

    description:
      "Sweet romantic morning quotes, emotional wake-up messages and beautiful love captions for couples deeply in love.",

    url:
      "https://myloveverse.com/quotes/good-morning-love-quotes",

    siteName: "LoveVerse",

    images: [
      {
        url:
          "https://myloveverse.com/images/good-morning-og.jpg",

        width: 1200,
        height: 630,

        alt:
          "Good Morning Love Quotes by LoveVerse",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Good Morning Love Quotes | LoveVerse",

    description:
      "Sweet romantic morning quotes, emotional wake-up messages and heartfelt couple captions.",

    images: [
      "https://myloveverse.com/images/good-morning-og.jpg",
    ],
  },
};

export default function Page() {
  redirect(
    "/quotes/good-morning-love-quotes/1"
  );
}