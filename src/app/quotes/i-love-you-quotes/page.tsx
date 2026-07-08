// src/app/quotes/i-love-u-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ I Love You Quotes, Messages & Romantic Sayings | LoveVerse",

  description:
    "Browse 500+ heartfelt I Love You quotes, romantic love messages, deep emotional sayings, cute love captions, and meaningful words to express your feelings for someone special.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/i-love-u-quotes",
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
      "500+ I Love You Quotes, Messages & Romantic Sayings | LoveVerse",

    description:
      "Discover romantic I Love You quotes, heartfelt love messages, cute relationship captions, emotional sayings, and beautiful words to express your love.",

    url:
      "https://myloveverse.com/quotes/i-love-u-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "https://myloveverse.com/images/i-love-u-quotes-og.jpg",
        width: 1200,
        height: 630,
        alt: "500+ I Love You Quotes, Messages & Romantic Sayings | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ I Love You Quotes, Messages & Romantic Sayings | LoveVerse",

    description:
      "Explore heartfelt I Love You quotes, romantic messages, emotional love sayings, and beautiful captions for every relationship.",

    images: [
      "https://myloveverse.com/images/i-love-u-quotes-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/i-love-u-quotes/1");
}