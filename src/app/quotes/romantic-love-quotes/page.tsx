// src/app/quotes/romantic-love-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Romantic Love Quotes for Him, Her & Soulmates | LoveVerse",

  description:
    "Browse 500+ romantic love quotes, heartfelt messages, soulmate quotes, deep relationship sayings, cute couple captions, and forever love quotes to share with someone special.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/romantic-love-quotes",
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
      "500+ Romantic Love Quotes for Him, Her & Soulmates | LoveVerse",

    description:
      "Discover beautiful romantic love quotes, soulmate messages, forever love sayings, relationship captions, and heartfelt words for every romantic moment.",

    url:
      "https://myloveverse.com/quotes/romantic-love-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "https://myloveverse.com/images/romantic-og.jpg",
        width: 1200,
        height: 630,
        alt: "500+ Romantic Love Quotes for Him, Her & Soulmates | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Romantic Love Quotes for Him, Her & Soulmates | LoveVerse",

    description:
      "Explore heartfelt romantic love quotes, soulmate messages, cute couple captions, and forever love sayings.",

    images: [
      "https://myloveverse.com/images/romantic-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/romantic-love-quotes/1");
}