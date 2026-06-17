// src/app/quotes/missing-you-quotes/page.tsx
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "150+ Missing You Quotes for Long-Distance Love | LoveVerse",
  description: "Discover heartfelt missing you quotes, emotional long-distance love messages, I miss you captions for soulmates, and touching sayings that express the pain of separation from your loved one.",
  keywords: [
    "missing you quotes",
    "I miss you quotes",
    "long distance love quotes",
    "missing someone quotes",
    "miss you messages",
    "love quotes",
    "separation quotes",
    "distance love quotes",
  ],
  alternates: {
    canonical: "https://myloveverse.com/quotes/missing-you-quotes",
  },
  openGraph: {
    title: "150+ Missing You Quotes | LoveVerse",
    description: "Heartfelt missing you quotes, emotional long-distance love messages, I miss you captions for soulmates, and touching sayings that express the pain of separation.",
    url: "https://myloveverse.com/quotes/missing-you-quotes",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://myloveverse.com/images/missing-you-og.jpg",
        width: 1200,
        height: 630,
        alt: "Missing You Quotes by LoveVerse",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "150+ Missing You Quotes | LoveVerse",
    description: "Heartfelt missing you quotes and I miss you messages for soulmates.",
    images: ["https://myloveverse.com/images/missing-you-og.jpg"],
  },
};

export default function Page() {
  redirect("/quotes/missing-you-quotes/1");
}