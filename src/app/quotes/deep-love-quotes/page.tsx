// src/app/quotes/deep-love-quotes/page.tsx
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "500+ Deep Love Quotes for Soulful Connection | LoveVerse",
  description: "Discover heartfelt deep love quotes, soulful messages, profound relationship captions, emotional forever sayings, and meaningful wishes for couples in love.",
  keywords: [
    "deep love quotes",
    "deep love",
    "soulful love quotes",
    "profound love quotes",
    "emotional love quotes",
    "deep relationship quotes",
    "meaningful love quotes",
    "heart touching love quotes",
  ],
  alternates: {
    canonical: "https://myloveverse.com/quotes/deep-love-quotes",
  },
  openGraph: {
    title: "500+ Deep Love Quotes | LoveVerse",
    description: "Discover deep, soulful love quotes and profound messages for couples who share a meaningful connection.",
    url: "https://myloveverse.com/quotes/deep-love-quotes",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://myloveverse.com/images/deep-love-og.jpg",
        width: 1200,
        height: 630,
        alt: "Deep Love Quotes by LoveVerse",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "500+ Deep Love Quotes | LoveVerse",
    description: "Profound and meaningful deep love quotes for couples.",
    images: ["https://myloveverse.com/images/deep-love-og.jpg"],
  },
};

export default function Page() {
  redirect("/quotes/deep-love-quotes/1");
}