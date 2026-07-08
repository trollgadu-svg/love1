// src/app/quotes/quotes-for-wife/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Romantic Love Quotes for Wife | Sweet & Heartfelt Messages | LoveVerse",

  description:
    "Browse 500+ romantic quotes for your wife, heartfelt love messages, emotional wife quotes, anniversary wishes, appreciation quotes, and beautiful words to express your love and gratitude.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/quotes-for-wife",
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
      "500+ Romantic Love Quotes for Wife | LoveVerse",

    description:
      "Discover romantic quotes for your wife, heartfelt love messages, anniversary wishes, appreciation quotes, and beautiful words to celebrate your relationship.",

    url:
      "https://myloveverse.com/quotes/quotes-for-wife",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "https://myloveverse.com/images/quotes-for-wife-og.jpg",
        width: 1200,
        height: 630,
        alt: "500+ Romantic Love Quotes for Wife | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Romantic Love Quotes for Wife | LoveVerse",

    description:
      "Explore heartfelt love quotes, sweet messages, anniversary wishes, and romantic words to make your wife feel truly loved.",

    images: [
      "https://myloveverse.com/images/quotes-for-wife-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/quotes-for-wife/1");
}