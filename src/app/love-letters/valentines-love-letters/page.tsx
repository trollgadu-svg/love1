import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "100+ Valentine's Love Letters – Romantic Valentine Messages (2026) | LoveVerse",
  description:
    "Discover 100+ romantic Valentine's love letter examples, heartfelt templates, and passionate messages to make February 14th unforgettable.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/valentines-love-letters",
  },
  openGraph: {
    title: "100+ Valentine's Love Letters – Romantic Valentine Messages (2026)",
    description:
      "Discover 100+ romantic Valentine's love letter examples, heartfelt templates, and passionate messages to make February 14th unforgettable.",
    url: "https://myloveverse.com/love-letters/valentines-love-letters",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Valentine's Love Letters – Romantic Valentine Messages (2026)",
    description:
      "Discover 100+ romantic Valentine's love letter examples, heartfelt templates, and passionate messages for your loved one.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="valentines-love-letters" />;
}