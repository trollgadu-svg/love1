import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "100+ Good Morning Love Letters – Sweet Morning Messages (2026) | LoveVerse",
  description:
    "Discover 100+ sweet good morning love letter examples, heartfelt templates, and romantic messages to start your partner's day with love and warmth.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/good-morning-love-letters",
  },
  openGraph: {
    title: "100+ Good Morning Love Letters – Sweet Morning Messages (2026)",
    description:
      "Discover 100+ sweet good morning love letter examples, heartfelt templates, and romantic messages to start your partner's day with love.",
    url: "https://myloveverse.com/love-letters/good-morning-love-letters",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Good Morning Love Letters – Sweet Morning Messages (2026)",
    description:
      "Discover 100+ sweet good morning love letter examples, heartfelt templates, and romantic messages for your partner.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="good-morning-love-letters" />;
}