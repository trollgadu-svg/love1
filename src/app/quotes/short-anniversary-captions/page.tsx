import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "500+ Short Anniversary Captions | LoveVerse",
  description: "Discover short anniversary captions, sweet love sayings, brief romantic messages and small forever wishes perfect for Instagram, cards and quick love notes.",
  keywords: [
    "short anniversary captions",
    "sweet anniversary sayings",
    "short love quotes",
    "brief anniversary messages",
    "small anniversary wishes",
    "short romantic captions",
    "Instagram anniversary captions",
    "cute short love quotes",
    "quick love messages",
    "anniversary caption ideas",
  ],
  alternates: {
    canonical: "https://myloveverse.com/quotes/short-anniversary-captions",
  },
  openGraph: {
    title: "500+ Short Anniversary Captions | LoveVerse",
    description: "Short anniversary captions, sweet love sayings, brief romantic messages and small forever wishes for Instagram, cards and quick love notes.",
    url: "https://myloveverse.com/quotes/short-anniversary-captions",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Short Anniversary Captions by LoveVerse",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "500+ Short Anniversary Captions | LoveVerse",
    description: "Short anniversary captions, sweet love sayings, brief romantic messages and small forever wishes.",
    images: [
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=630&fit=crop",
    ],
  },
};

export default function Page() {
  redirect("/quotes/short-anniversary-captions/1");
}