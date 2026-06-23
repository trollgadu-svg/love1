import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "100+ Romantic Love Letters – Heartfelt Messages & Templates (2026) | LoveVerse",
  description:
    "Discover 100+ romantic love letter examples, heartfelt templates, and emotional messages to express your deepest feelings to someone special.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/romantic-love-letters",
  },
  openGraph: {
    title: "100+ Romantic Love Letters – Heartfelt Messages & Templates (2026)",
    description:
      "Discover 100+ romantic love letter examples, heartfelt templates, and emotional messages to express your deepest feelings to someone special.",
    url: "https://myloveverse.com/love-letters/romantic-love-letters",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Romantic Love Letters – Heartfelt Messages & Templates (2026)",
    description:
      "Discover 100+ romantic love letter examples, heartfelt templates, and emotional messages for someone special.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="romantic-love-letters" />;
}