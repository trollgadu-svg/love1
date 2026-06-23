import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "100+ Love Letters For Boyfriend – Romantic Examples & Templates (2026) | LoveVerse",
  description:
    "Discover 100+ romantic love letter examples, heartfelt templates, and emotional messages to express your deepest feelings to your boyfriend.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/love-letters-for-boyfriend",
  },
  openGraph: {
    title: "100+ Love Letters For Boyfriend – Romantic Examples & Templates (2026)",
    description:
      "Discover 100+ romantic love letter examples, heartfelt templates, and emotional messages to express your deepest feelings to your boyfriend.",
    url: "https://myloveverse.com/love-letters/love-letters-for-boyfriend",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Love Letters For Boyfriend – Romantic Examples & Templates (2026)",
    description:
      "Discover 100+ romantic love letter examples, heartfelt templates, and emotional messages to express your deepest feelings to your boyfriend.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="love-letters-for-boyfriend" />;
}