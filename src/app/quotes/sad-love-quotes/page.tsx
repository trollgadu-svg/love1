// src/app/quotes/sad-love-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Sad Love Quotes for Broken Hearts & Heartbreak | LoveVerse",

  description:
    "Browse 500+ emotional sad love quotes, heartbreak quotes, breakup messages, painful relationship sayings, and healing words to express your deepest emotions.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/sad-love-quotes",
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
      "500+ Sad Love Quotes for Broken Hearts & Heartbreak | LoveVerse",

    description:
      "Discover emotional sad love quotes, heartbreaking messages, breakup captions, and comforting words for healing after love.",

    url:
      "https://myloveverse.com/quotes/sad-love-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url:
          "https://myloveverse.com/images/sad-love-og.jpg",
        width: 1200,
        height: 630,
        alt:
          "500+ Sad Love Quotes for Broken Hearts | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Sad Love Quotes for Broken Hearts | LoveVerse",

    description:
      "Read emotional heartbreak quotes, breakup messages, painful relationship quotes, and healing words for broken hearts.",

    images: [
      "https://myloveverse.com/images/sad-love-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/sad-love-quotes/1");
}