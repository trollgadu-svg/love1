// src/app/quotes/soulmate-quotes/page.tsx
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "200+ Soulmate Quotes for True Love | LoveVerse",
  description: "Discover heartfelt soulmate quotes, twin flame messages, destined love sayings, deep connection captions, and emotional words for soulmates deeply in love.",
  keywords: [
    "soulmate quotes",
    "twin flame quotes",
    "soulmate messages",
    "destined love quotes",
    "true love quotes",
    "soul connection quotes",
    "soulmate captions",
    "twin soul quotes",
  ],
  alternates: {
    canonical: "https://myloveverse.com/quotes/soulmate-quotes",
  },
  openGraph: {
    title: "200+ Soulmate Quotes | LoveVerse",
    description: "Heartfelt soulmate quotes, twin flame messages, destined love sayings, and emotional words for soulmates deeply in love.",
    url: "https://myloveverse.com/quotes/soulmate-quotes",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://myloveverse.com/images/soulmate-og.jpg",
        width: 1200,
        height: 630,
        alt: "Soulmate Quotes by LoveVerse",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "200+ Soulmate Quotes | LoveVerse",
    description: "Heartfelt soulmate quotes and twin flame messages for soulmates.",
    images: ["https://myloveverse.com/images/soulmate-og.jpg"],
  },
};

export default function Page() {
  redirect("/quotes/soulmate-quotes/1");
}