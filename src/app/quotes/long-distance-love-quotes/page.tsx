// src/app/quotes/long-distance-love-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Long Distance Love Quotes & Missing You Messages | LoveVerse",

  description:
    "Browse 500+ long-distance love quotes, heartfelt missing you messages, emotional relationship quotes, romantic captions, and inspiring words to stay connected across any distance.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/long-distance-love-quotes",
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
      "500+ Long Distance Love Quotes & Missing You Messages | LoveVerse",

    description:
      "Discover emotional long-distance relationship quotes, missing you messages, romantic captions, heartfelt sayings, and inspiring words for couples separated by distance.",

    url:
      "https://myloveverse.com/quotes/long-distance-love-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "https://myloveverse.com/images/long-distance-og.jpg",
        width: 1200,
        height: 630,
        alt: "500+ Long Distance Love Quotes & Missing You Messages | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Long Distance Love Quotes & Missing You Messages | LoveVerse",

    description:
      "Explore heartfelt long-distance love quotes, emotional missing you messages, romantic sayings, and inspiring relationship quotes.",

    images: [
      "https://myloveverse.com/images/long-distance-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/long-distance-love-quotes/1");
}