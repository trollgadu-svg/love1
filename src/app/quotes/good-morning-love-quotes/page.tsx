// src/app/quotes/good-morning-love-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Good Morning Love Quotes, Messages & Wishes | LoveVerse",

  description:
    "Browse 500+ good morning love quotes, romantic morning messages, heartfelt wishes, cute wake-up texts, beautiful sunrise captions, and sweet words to brighten your partner's day.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/good-morning-love-quotes",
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
      "500+ Good Morning Love Quotes, Messages & Wishes | LoveVerse",

    description:
      "Discover romantic good morning quotes, heartfelt wake-up messages, sweet morning wishes, beautiful sunrise captions, and loving texts for someone special.",

    url:
      "https://myloveverse.com/quotes/good-morning-love-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url:
          "https://myloveverse.com/images/good-morning-og.jpg",
        width: 1200,
        height: 630,
        alt:
          "500+ Good Morning Love Quotes, Messages & Wishes | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Good Morning Love Quotes, Messages & Wishes | LoveVerse",

    description:
      "Explore romantic good morning quotes, sweet wake-up messages, heartfelt wishes, and beautiful morning captions for your loved one.",

    images: [
      "https://myloveverse.com/images/good-morning-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/good-morning-love-quotes/1");
}