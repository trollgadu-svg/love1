// src/app/quotes/soulmate-quotes/page.tsx

import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: "200+ Soulmate Quotes for True Love | LoveVerse",

  description:
    "Browse 200+ heartfelt soulmate quotes, twin flame messages, true love sayings, romantic captions, and deep relationship quotes on LoveVerse.",

  alternates: {
    canonical: "https://myloveverse.com/quotes/soulmate-quotes",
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
    title: "200+ Soulmate Quotes for True Love | LoveVerse",

    description:
      "Discover beautiful soulmate quotes, twin flame messages, romantic captions, and deep love sayings.",

    url: "https://myloveverse.com/quotes/soulmate-quotes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "https://myloveverse.com/images/soulmate-og.jpg",
        width: 1200,
        height: 630,
        alt: "200+ Soulmate Quotes | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "200+ Soulmate Quotes for True Love | LoveVerse",

    description:
      "Read beautiful soulmate quotes, twin flame sayings, and romantic love captions.",

    images: [
      "https://myloveverse.com/images/soulmate-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/soulmate-quotes/1");
}