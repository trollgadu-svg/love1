// src/app/quotes/love-proposal-quotes/page.tsx
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title:
    "500+ Romantic Love Proposal Quotes | LoveVerse",

  description:
    "Discover heartfelt love proposal quotes, emotional confession messages, romantic proposal captions, soulmate sayings, and forever-love words written for couples deeply in love.",

  keywords: [
    "love proposal quotes",
    "romantic proposal quotes",
    "proposal captions",
    "love confession quotes",
    "heart touching proposal lines",
    "relationship proposal messages",
    "forever love quotes",
    "proposal sayings",
    "romantic messages",
    "proposal ideas",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/love-proposal-quotes",
  },

  openGraph: {
    title:
      "500+ Romantic Love Proposal Quotes | LoveVerse",

    description:
      "Beautiful proposal quotes, emotional confession lines, romantic relationship messages and heartfelt forever-love words.",

    url:
      "https://myloveverse.com/quotes/love-proposal-quotes",

    siteName: "LoveVerse",

    images: [
      {
        url:
          "https://myloveverse.com/images/proposal-og.jpg",

        width: 1200,
        height: 630,

        alt:
          "Romantic Love Proposal Quotes by LoveVerse",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Romantic Love Proposal Quotes | LoveVerse",

    description:
      "Heartfelt proposal quotes, romantic confession messages and emotional forever-love captions.",

    images: [
      "https://myloveverse.com/images/proposal-og.jpg",
    ],
  },
};

export default function Page() {
  redirect(
    "/quotes/love-proposal-quotes/1"
  );
}
