// src/app/quotes/friendship-love-quotes/page.tsx

import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title:
    "500+ Beautiful Friendship Quotes | LoveVerse",

  description:
    "Discover heart touching friendship quotes, emotional best friend sayings, meaningful friendship captions and deep friendship messages for true friends.",

  keywords: [
    "friendship quotes",
    "best friend quotes",
    "friendship captions",
    "heart touching friendship quotes",
    "meaningful friendship sayings",
    "bestie quotes",
    "deep friendship messages",
    "friendship love quotes",
    "emotional friendship words",
    "true friend quotes",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/friendship-love-quotes",
  },

  openGraph: {
    title:
      "500+ Beautiful Friendship Quotes | LoveVerse",

    description:
      "Heart touching friendship quotes, emotional best friend messages and meaningful friendship sayings.",

    url:
      "https://myloveverse.com/quotes/friendship-love-quotes",

    siteName: "LoveVerse",

    images: [
      {
        url:
          "https://myloveverse.com/images/friendship-og.jpg",

        width: 1200,
        height: 630,

        alt:
          "Beautiful Friendship Quotes by LoveVerse",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Beautiful Friendship Quotes | LoveVerse",

    description:
      "Heart touching friendship quotes, emotional best friend messages and meaningful friendship sayings.",

    images: [
      "https://myloveverse.com/images/friendship-og.jpg",
    ],
  },
};

export default function Page() {
  redirect(
    "/quotes/friendship-love-quotes/1"
  );
}