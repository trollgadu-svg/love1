// src/app/quotes/quotes-for-husband/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Romantic Love Quotes for Husband | Sweet & Heartfelt Messages | LoveVerse",

  description:
    "Browse 500+ romantic quotes for your husband, heartfelt love messages, emotional husband appreciation quotes, anniversary wishes, and beautiful words to express your love and gratitude.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/quotes-for-husband",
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
      "500+ Romantic Love Quotes for Husband | LoveVerse",

    description:
      "Discover romantic quotes for your husband, heartfelt love messages, anniversary wishes, appreciation quotes, and beautiful words to celebrate your relationship.",

    url:
      "https://myloveverse.com/quotes/quotes-for-husband",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "https://myloveverse.com/images/quotes-for-husband-og.jpg",
        width: 1200,
        height: 630,
        alt: "500+ Romantic Love Quotes for Husband | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Romantic Love Quotes for Husband | LoveVerse",

    description:
      "Explore heartfelt love quotes, sweet messages, anniversary wishes, appreciation quotes, and romantic words to make your husband feel truly loved.",

    images: [
      "https://myloveverse.com/images/quotes-for-husband-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/quotes-for-husband/1");
}