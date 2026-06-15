import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "500+ Romantic Quotes For Wife | LoveVerse",
  description: "Discover heartfelt quotes for wife, love messages for your wife, romantic wife quotes, emotional husband to wife sayings, and beautiful words to express your love.",
  keywords: ["quotes for wife", "love quotes for wife", "wife quotes", "romantic quotes for wife", "husband to wife quotes", "love messages for wife", "heartfelt wife quotes", "emotional quotes for wife"],
  alternates: { canonical: "https://myloveverse.com/quotes/quotes-for-wife" },
  openGraph: {
    title: "500+ Romantic Quotes For Wife | LoveVerse",
    description: "Heartfelt love quotes for wife, romantic messages, emotional husband to wife sayings, and beautiful words to show your love.",
    url: "https://myloveverse.com/quotes/quotes-for-wife",
    siteName: "LoveVerse",
    images: [{ url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&h=630&fit=crop", width: 1200, height: 630, alt: "Romantic Quotes For Wife by LoveVerse" }],
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "500+ Romantic Quotes For Wife | LoveVerse", description: "Heartfelt love quotes for wife and romantic messages.", images: ["https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&h=630&fit=crop"] },
};

export default function Page() { redirect("/quotes/quotes-for-wife/1"); }