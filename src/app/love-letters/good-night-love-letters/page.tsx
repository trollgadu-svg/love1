import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "100+ Good Night Love Letters – Romantic Bedtime Messages (2026) | LoveVerse",
  description:
    "Discover 100+ romantic good night love letter examples, sweet bedtime templates, and heartfelt messages to end your partner's day with love.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/good-night-love-letters",
  },
  openGraph: {
    title: "100+ Good Night Love Letters – Romantic Bedtime Messages (2026)",
    description:
      "Discover 100+ romantic good night love letter examples, sweet bedtime templates, and heartfelt messages to end your partner's day with love.",
    url: "https://myloveverse.com/love-letters/good-night-love-letters",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Good Night Love Letters – Romantic Bedtime Messages (2026)",
    description:
      "Discover 100+ romantic good night love letter examples, sweet bedtime templates, and heartfelt messages for your partner.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="good-night-love-letters" />;
}