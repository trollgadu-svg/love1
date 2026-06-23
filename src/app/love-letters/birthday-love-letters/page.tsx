import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "75+ Birthday Love Letters – Romantic Birthday Wishes & Messages (2026) | LoveVerse",
  description:
    "Discover 75+ romantic birthday love letter examples, heartfelt templates, and emotional messages to make their special day unforgettable.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/birthday-love-letters",
  },
  openGraph: {
    title: "75+ Birthday Love Letters – Romantic Birthday Wishes & Messages (2026)",
    description:
      "Discover 75+ romantic birthday love letter examples, heartfelt templates, and emotional messages to make their special day unforgettable.",
    url: "https://myloveverse.com/love-letters/birthday-love-letters",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "75+ Birthday Love Letters – Romantic Birthday Wishes & Messages (2026)",
    description:
      "Discover 75+ romantic birthday love letter examples, heartfelt templates, and emotional messages for their special day.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="birthday-love-letters" />;
}