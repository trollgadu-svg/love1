import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "50+ Long Love Letters – Deep Romantic Letters For Your Partner (2026) | LoveVerse",
  description:
    "Discover 50+ deep romantic long love letter examples, heartfelt templates, and emotional messages to pour your heart out to your partner.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/long-love-letters",
  },
  openGraph: {
    title: "50+ Long Love Letters – Deep Romantic Letters For Your Partner (2026)",
    description:
      "Discover 50+ deep romantic long love letter examples, heartfelt templates, and emotional messages to pour your heart out to your partner.",
    url: "https://myloveverse.com/love-letters/long-love-letters",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "50+ Long Love Letters – Deep Romantic Letters For Your Partner (2026)",
    description:
      "Discover 50+ deep romantic long love letter examples, heartfelt templates, and emotional messages for your partner.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="long-love-letters" />;
}