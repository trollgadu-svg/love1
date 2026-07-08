// src/app/quotes/relationship-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "200+ Relationship Quotes About Love, Trust & Commitment | LoveVerse",

  description:
    "Browse 200+ relationship quotes about love, trust, commitment, communication, and lasting relationships. Find heartfelt couple quotes, romantic messages, and inspiring words for every stage of love.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/relationship-quotes",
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
      "200+ Relationship Quotes About Love, Trust & Commitment | LoveVerse",

    description:
      "Discover meaningful relationship quotes, trust messages, commitment sayings, romantic couple quotes, and inspiring words for healthy, lasting relationships.",

    url:
      "https://myloveverse.com/quotes/relationship-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "https://myloveverse.com/images/relationship-og.jpg",
        width: 1200,
        height: 630,
        alt: "200+ Relationship Quotes About Love, Trust & Commitment | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "200+ Relationship Quotes About Love, Trust & Commitment | LoveVerse",

    description:
      "Explore inspiring relationship quotes, love and trust messages, commitment sayings, and romantic couple quotes.",

    images: [
      "https://myloveverse.com/images/relationship-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/relationship-quotes/1");
}