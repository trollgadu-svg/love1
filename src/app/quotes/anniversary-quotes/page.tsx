
// src/app/quotes/anniversary-quotes/page.tsx
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title:
    "500+ Romantic Anniversary Quotes for Couples | LoveVerse",

  description:
    "Discover heartfelt anniversary quotes, soulmate messages, romantic relationship captions, forever love sayings, and emotional wishes for couples deeply in love.",

  keywords: [
    "anniversary quotes",
    "romantic anniversary quotes",
    "love quotes",
    "soulmate quotes",
    "forever love quotes",
    "deep love messages",
    "relationship captions",
    "couple quotes",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/anniversary-quotes",
  },

  openGraph: {
    title:
      "500+ Romantic Anniversary Quotes | LoveVerse",

    description:
      "Romantic anniversary wishes, soulmate messages, emotional relationship quotes, and forever love captions.",

    url:
      "https://myloveverse.com/quotes/anniversary-quotes",

    siteName: "LoveVerse",

    images: [
      {
        url:
          "https://myloveverse.com/images/anniversary-og.jpg",

        width: 1200,
        height: 630,

        alt:
          "Romantic Anniversary Quotes by LoveVerse",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Romantic Anniversary Quotes | LoveVerse",

    description:
      "Heartfelt anniversary quotes and forever love messages for couples.",

    images: [
      "https://myloveverse.com/images/anniversary-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/anniversary-quotes/1");
}
