// src/app/quotes/anniversary-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Anniversary Quotes, Wishes & Romantic Messages | LoveVerse",

  description:
    "Browse 500+ anniversary quotes, romantic anniversary wishes, heartfelt love messages, wedding anniversary quotes, couple captions, soulmate sayings, and beautiful words to celebrate every milestone together.",

  keywords: [
    "anniversary quotes",
    "happy anniversary quotes",
    "romantic anniversary quotes",
    "anniversary wishes",
    "anniversary messages",
    "wedding anniversary quotes",
    "love anniversary quotes",
    "marriage anniversary quotes",
    "couple anniversary quotes",
    "anniversary captions",
    "anniversary sayings",
    "relationship anniversary quotes",
    "heart touching anniversary quotes",
    "emotional anniversary messages",
    "anniversary status",
    "anniversary wishes for husband",
    "anniversary wishes for wife",
    "anniversary love messages",
    "forever love quotes",
    "soulmate anniversary quotes",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/anniversary-quotes",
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
      "500+ Anniversary Quotes, Wishes & Romantic Messages | LoveVerse",

    description:
      "Discover heartfelt anniversary quotes, romantic wishes, wedding anniversary messages, couple captions, soulmate sayings, and forever love quotes.",

    url:
      "https://myloveverse.com/quotes/anniversary-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url:
          "https://myloveverse.com/images/anniversary-og.jpg",
        width: 1200,
        height: 630,
        alt:
          "500+ Anniversary Quotes, Wishes & Romantic Messages | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Anniversary Quotes, Wishes & Romantic Messages | LoveVerse",

    description:
      "Explore romantic anniversary quotes, heartfelt wishes, wedding anniversary messages, and beautiful love captions for every celebration.",

    images: [
      "https://myloveverse.com/images/anniversary-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/anniversary-quotes/1");
}