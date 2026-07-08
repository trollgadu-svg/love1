// src/app/quotes/marriage-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Marriage Quotes About Love, Commitment & Forever | LoveVerse",

  description:
    "Browse 500+ marriage quotes about love, commitment, trust, wedding vows, husband and wife relationships, and forever together messages to celebrate married life.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/marriage-quotes",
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
      "500+ Marriage Quotes About Love, Commitment & Forever | LoveVerse",

    description:
      "Discover romantic marriage quotes, wedding messages, husband and wife sayings, forever love quotes, and heartfelt relationship words for every special moment.",

    url:
      "https://myloveverse.com/quotes/marriage-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "https://myloveverse.com/images/marriage-og.jpg",
        width: 1200,
        height: 630,
        alt: "500+ Marriage Quotes About Love, Commitment & Forever | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Marriage Quotes About Love, Commitment & Forever | LoveVerse",

    description:
      "Explore romantic marriage quotes, wedding wishes, husband and wife sayings, and inspiring forever love messages.",

    images: [
      "https://myloveverse.com/images/marriage-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/marriage-quotes/1");
}