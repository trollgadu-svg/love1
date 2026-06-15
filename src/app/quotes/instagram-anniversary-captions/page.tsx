import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "500+ Instagram Anniversary Captions | LoveVerse",
  description: "Discover beautiful Instagram anniversary captions, romantic social media quotes, aesthetic couple captions and love hashtags for your anniversary posts.",
  keywords: [
    "Instagram anniversary captions",
    "anniversary captions for Instagram",
    "romantic Instagram captions",
    "couple Instagram captions",
    "love captions for Instagram",
    "anniversary hashtags",
    "aesthetic couple captions",
    "social media love quotes",
    "Instagram love captions",
    "wedding anniversary captions",
  ],
  alternates: {
    canonical: "https://myloveverse.com/quotes/instagram-anniversary-captions",
  },
  openGraph: {
    title: "500+ Instagram Anniversary Captions | LoveVerse",
    description: "Beautiful Instagram anniversary captions, romantic social media quotes, aesthetic couple captions and love hashtags for your anniversary posts.",
    url: "https://myloveverse.com/quotes/instagram-anniversary-captions",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Instagram Anniversary Captions by LoveVerse",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "500+ Instagram Anniversary Captions | LoveVerse",
    description: "Beautiful Instagram anniversary captions, romantic social media quotes, aesthetic couple captions and love hashtags.",
    images: [
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=630&fit=crop",
    ],
  },
};

export default function Page() {
  redirect("/quotes/instagram-anniversary-captions/1");
}