// src/app/quotes/relationship-quotes/page.tsx
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "200+ Relationship Quotes for Strong Couples | LoveVerse",
  description: "Discover heartfelt relationship quotes, love and trust messages, commitment captions, emotional couple sayings, and inspiring words for building strong loving relationships.",
  keywords: [
    "relationship quotes",
    "relationship messages",
    "love and trust quotes",
    "commitment quotes",
    "couple quotes",
    "relationship captions",
    "love quotes for couples",
    "strong relationship quotes",
  ],
  alternates: {
    canonical: "https://myloveverse.com/quotes/relationship-quotes",
  },
  openGraph: {
    title: "200+ Relationship Quotes | LoveVerse",
    description: "Heartfelt relationship quotes, love and trust messages, commitment captions, emotional couple sayings, and inspiring words for building strong loving relationships.",
    url: "https://myloveverse.com/quotes/relationship-quotes",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://myloveverse.com/images/relationship-og.jpg",
        width: 1200,
        height: 630,
        alt: "Relationship Quotes by LoveVerse",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "200+ Relationship Quotes | LoveVerse",
    description: "Heartfelt relationship quotes and love messages for couples.",
    images: ["https://myloveverse.com/images/relationship-og.jpg"],
  },
};

export default function Page() {
  redirect("/quotes/relationship-quotes/1");
}