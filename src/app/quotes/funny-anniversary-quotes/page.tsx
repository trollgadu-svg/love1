// src/app/quotes/funny-anniversary-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "500+ Funny Anniversary Quotes, Wishes & Captions | LoveVerse",

  description:
    "Browse 500+ funny anniversary quotes, hilarious anniversary wishes, witty marriage sayings, humorous couple captions, and laugh-out-loud messages for husbands, wives, and couples celebrating together.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/funny-anniversary-quotes",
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
      "500+ Funny Anniversary Quotes, Wishes & Captions | LoveVerse",

    description:
      "Discover hilarious anniversary quotes, funny marriage jokes, witty couple captions, humorous love messages, and anniversary wishes guaranteed to make couples smile.",

    url:
      "https://myloveverse.com/quotes/funny-anniversary-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url:
          "https://myloveverse.com/images/funny-anniversary-quotes-og.jpg",
        width: 1200,
        height: 630,
        alt:
          "500+ Funny Anniversary Quotes, Wishes & Captions | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Funny Anniversary Quotes, Wishes & Captions | LoveVerse",

    description:
      "Explore funny anniversary quotes, witty marriage sayings, humorous love messages, and hilarious captions for every anniversary celebration.",

    images: [
      "https://myloveverse.com/images/funny-anniversary-quotes-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/funny-anniversary-quotes/1");
}