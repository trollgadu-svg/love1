// src/app/quotes/instagram-anniversary-captions/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Instagram Anniversary Captions for Couples | LoveVerse",

  description:
    "Browse 500+ Instagram anniversary captions for couples, romantic anniversary captions, wedding anniversary captions, cute love captions, and heartfelt messages perfect for Instagram posts, reels, and stories.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/instagram-anniversary-captions",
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
      "500+ Instagram Anniversary Captions for Couples | LoveVerse",

    description:
      "Discover romantic Instagram anniversary captions, wedding anniversary captions, couple captions, cute love captions, and beautiful words for celebrating every milestone.",

    url:
      "https://myloveverse.com/quotes/instagram-anniversary-captions",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url:
          "https://myloveverse.com/images/instagram-anniversary-captions-og.jpg",
        width: 1200,
        height: 630,
        alt:
          "500+ Instagram Anniversary Captions for Couples | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Instagram Anniversary Captions for Couples | LoveVerse",

    description:
      "Explore romantic anniversary captions, wedding anniversary captions, couple captions, and heartfelt Instagram caption ideas.",

    images: [
      "https://myloveverse.com/images/instagram-anniversary-captions-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/instagram-anniversary-captions/1");
}