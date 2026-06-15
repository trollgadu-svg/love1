import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "500+ Romantic Quotes For Husband | LoveVerse",
  description: "Discover heartfelt quotes for husband, love messages for your husband, romantic husband quotes, emotional wife to husband sayings, and beautiful words to express your love.",
  keywords: [
    "quotes for husband",
    "love quotes for husband",
    "husband quotes",
    "romantic quotes for husband",
    "wife to husband quotes",
    "love messages for husband",
    "heartfelt husband quotes",
    "emotional quotes for husband",
  ],
  alternates: {
    canonical: "https://myloveverse.com/quotes/quotes-for-husband",
  },
  openGraph: {
    title: "500+ Romantic Quotes For Husband | LoveVerse",
    description: "Heartfelt love quotes for husband, romantic messages, emotional wife to husband sayings, and beautiful words to show your love.",
    url: "https://myloveverse.com/quotes/quotes-for-husband",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic Quotes For Husband by LoveVerse",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "500+ Romantic Quotes For Husband | LoveVerse",
    description: "Heartfelt love quotes for husband and romantic messages.",
    images: ["https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&h=630&fit=crop"],
  },
};

export default function Page() {
  redirect("/quotes/quotes-for-husband/1");
}