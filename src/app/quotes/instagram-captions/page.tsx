// src/app/quotes/instagram-captions/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Instagram Captions for Couples, Love & Romance | LoveVerse",

  description:
    "Browse 500+ Instagram captions for couples, love, romance, anniversaries, selfies, long-distance relationships, and heartfelt moments. Find the perfect caption for every post.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/instagram-captions",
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
      "500+ Instagram Captions for Couples, Love & Romance | LoveVerse",

    description:
      "Discover romantic Instagram captions, couple captions, cute love captions, selfie captions, anniversary captions, and beautiful words for every special moment.",

    url:
      "https://myloveverse.com/quotes/instagram-captions",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "https://myloveverse.com/images/instagram-captions-og.jpg",
        width: 1200,
        height: 630,
        alt: "500+ Instagram Captions for Couples, Love & Romance | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Instagram Captions for Couples, Love & Romance | LoveVerse",

    description:
      "Explore romantic Instagram captions, couple captions, cute love captions, and heartfelt messages perfect for every post.",

    images: [
      "https://myloveverse.com/images/instagram-captions-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/instagram-captions/1");
}