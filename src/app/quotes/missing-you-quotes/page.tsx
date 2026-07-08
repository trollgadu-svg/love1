// src/app/quotes/missing-you-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "150+ Missing You Quotes & I Miss You Messages | LoveVerse",

  description:
    "Browse 150+ missing you quotes, heartfelt 'I miss you' messages, long-distance love quotes, emotional captions, and touching sayings to express how much you miss someone special.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/missing-you-quotes",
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
      "150+ Missing You Quotes & I Miss You Messages | LoveVerse",

    description:
      "Discover emotional missing you quotes, heartfelt 'I miss you' messages, long-distance love sayings, and touching words for someone special.",

    url:
      "https://myloveverse.com/quotes/missing-you-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "https://myloveverse.com/images/missing-you-og.jpg",
        width: 1200,
        height: 630,
        alt: "150+ Missing You Quotes & I Miss You Messages | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "150+ Missing You Quotes & I Miss You Messages | LoveVerse",

    description:
      "Explore heartfelt missing you quotes, emotional long-distance love messages, and touching words to express how much you miss someone.",

    images: [
      "https://myloveverse.com/images/missing-you-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/missing-you-quotes/1");
}