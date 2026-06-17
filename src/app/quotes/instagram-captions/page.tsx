// src/app/quotes/instagram-captions/page.tsx
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "500+ Romantic Instagram Captions | LoveVerse",
  description: "Discover Instagram captions for love, romantic social media quotes, beautiful couple captions, hashtag-ready love messages, and stunning caption ideas for your posts.",
  keywords: [
    "Instagram captions",
    "Instagram quotes",
    "love captions for Instagram",
    "romantic Instagram quotes",
    "couple captions",
    "Instagram love messages",
    "social media love captions",
    "romantic captions for Instagram",
    "Instagram couple quotes",
  ],
  alternates: {
    canonical: "https://myloveverse.com/quotes/instagram-captions",
  },
  openGraph: {
    title: "500+ Romantic Instagram Captions | LoveVerse",
    description: "Instagram captions for love, romantic social media quotes, beautiful couple captions, hashtag-ready love messages, and stunning caption ideas for your posts.",
    url: "https://myloveverse.com/quotes/instagram-captions",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Instagram Captions by LoveVerse",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "500+ Romantic Instagram Captions | LoveVerse",
    description: "Instagram captions for love and romantic couple posts.",
    images: ["https://images.unsplash.com/photo-1552058544-f2b08422138a?w=1200&h=630&fit=crop"],
  },
};

export default function Page() {
  redirect("/quotes/instagram-captions/1");
}