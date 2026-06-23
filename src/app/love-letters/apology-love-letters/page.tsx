import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "75+ Apology Love Letters – Sorry Messages & Forgiveness Letters (2026) | LoveVerse",
  description:
    "Discover 75+ heartfelt apology love letter examples, sorry messages, and forgiveness templates to heal and reconnect with your loved one.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/apology-love-letters",
  },
  openGraph: {
    title: "75+ Apology Love Letters – Sorry Messages & Forgiveness Letters (2026)",
    description:
      "Discover 75+ heartfelt apology love letter examples, sorry messages, and forgiveness templates to heal and reconnect with your loved one.",
    url: "https://myloveverse.com/love-letters/apology-love-letters",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "75+ Apology Love Letters – Sorry Messages & Forgiveness Letters (2026)",
    description:
      "Discover 75+ heartfelt apology love letter examples, sorry messages, and forgiveness templates for your loved one.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="apology-love-letters" />;
}