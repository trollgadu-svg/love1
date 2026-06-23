import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "75+ Love Letters For Wife – Deep Romantic Messages (2026) | LoveVerse",
  description:
    "Discover 75+ deep romantic love letter examples, heartfelt templates, and emotional messages to express your love and appreciation for your wife.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/love-letters-for-wife",
  },
  openGraph: {
    title: "75+ Love Letters For Wife – Deep Romantic Messages (2026)",
    description:
      "Discover 75+ deep romantic love letter examples, heartfelt templates, and emotional messages to express your love and appreciation for your wife.",
    url: "https://myloveverse.com/love-letters/love-letters-for-wife",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "75+ Love Letters For Wife – Deep Romantic Messages (2026)",
    description:
      "Discover 75+ deep romantic love letter examples, heartfelt templates, and emotional messages for your wife.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="love-letters-for-wife" />;
}