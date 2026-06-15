// src/app/quotes/romantic-love-quotes/page.tsx
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "500+ Romantic Love Quotes for Him & Her | LoveVerse",
  description: "Discover heartfelt romantic love quotes, soulmate messages, deep relationship captions, forever love sayings, and emotional wishes for couples deeply in love.",
  keywords: [
    "romantic love quotes",
    "romantic quotes",
    "love quotes",
    "soulmate quotes",
    "deep love quotes",
    "relationship quotes",
    "romantic captions",
    "couple quotes",
  ],
  alternates: {
    canonical: "https://myloveverse.com/quotes/romantic-love-quotes",
  },
  openGraph: {
    title: "500+ Romantic Love Quotes | LoveVerse",
    description: "Romantic love quotes, soulmate messages, emotional relationship captions, and forever love sayings for couples.",
    url: "https://myloveverse.com/quotes/romantic-love-quotes",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://myloveverse.com/images/romantic-og.jpg",
        width: 1200,
        height: 630,
        alt: "Romantic Love Quotes by LoveVerse",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "500+ Romantic Love Quotes | LoveVerse",
    description: "Heartfelt romantic love quotes and forever love messages for couples.",
    images: ["https://myloveverse.com/images/romantic-og.jpg"],
  },
};

export default function Page() {
  redirect("/quotes/romantic-love-quotes/1");
}