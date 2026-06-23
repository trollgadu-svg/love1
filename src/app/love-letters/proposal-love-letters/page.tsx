import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "75+ Proposal Love Letters – Romantic Proposal Message Examples (2026) | LoveVerse",
  description:
    "Discover 75+ romantic proposal love letter examples, heartfelt templates, and emotional messages to ask the biggest question with words from the heart.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/proposal-love-letters",
  },
  openGraph: {
    title: "75+ Proposal Love Letters – Romantic Proposal Message Examples (2026)",
    description:
      "Discover 75+ romantic proposal love letter examples, heartfelt templates, and emotional messages to ask the biggest question with words from the heart.",
    url: "https://myloveverse.com/love-letters/proposal-love-letters",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "75+ Proposal Love Letters – Romantic Proposal Message Examples (2026)",
    description:
      "Discover 75+ romantic proposal love letter examples, heartfelt templates, and emotional messages for your proposal.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="proposal-love-letters" />;
}