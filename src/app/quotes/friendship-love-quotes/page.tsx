// src/app/quotes/friendship-love-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Friendship Quotes, Best Friend Messages & Captions | LoveVerse",

  description:
    "Browse 500+ friendship quotes, best friend quotes, heart-touching friendship messages, meaningful captions, inspirational sayings, and beautiful words to celebrate true friendship.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/friendship-love-quotes",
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
      "500+ Friendship Quotes, Best Friend Messages & Captions | LoveVerse",

    description:
      "Discover heartfelt friendship quotes, best friend messages, meaningful friendship captions, inspirational sayings, and beautiful words for lifelong friends.",

    url:
      "https://myloveverse.com/quotes/friendship-love-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url:
          "https://myloveverse.com/images/friendship-og.jpg",
        width: 1200,
        height: 630,
        alt:
          "500+ Friendship Quotes, Best Friend Messages & Captions | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Friendship Quotes, Best Friend Messages & Captions | LoveVerse",

    description:
      "Explore heart-touching friendship quotes, best friend captions, meaningful friendship messages, and inspirational sayings for true friends.",

    images: [
      "https://myloveverse.com/images/friendship-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/friendship-love-quotes/1");
}