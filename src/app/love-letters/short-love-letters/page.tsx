import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "100+ Short Love Letters – Sweet Romantic Notes & Messages (2026) | LoveVerse",
  description:
    "Discover 100+ sweet short love letter examples, romantic note templates, and quick heartfelt messages that say everything in just a few words.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/short-love-letters",
  },
  openGraph: {
    title: "100+ Short Love Letters – Sweet Romantic Notes & Messages (2026)",
    description:
      "Discover 100+ sweet short love letter examples, romantic note templates, and quick heartfelt messages that say everything in just a few words.",
    url: "https://myloveverse.com/love-letters/short-love-letters",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Short Love Letters – Sweet Romantic Notes & Messages (2026)",
    description:
      "Discover 100+ sweet short love letter examples, romantic note templates, and quick heartfelt messages for your loved one.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="short-love-letters" />;
}