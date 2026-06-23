import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "100+ Love Letters For Girlfriend – Romantic Examples & Templates (2026) | LoveVerse",
  description:
    "Discover 100+ romantic love letter examples, heartfelt templates, and emotional messages to express your deepest feelings to your girlfriend.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/love-letters-for-girlfriend",
  },
  openGraph: {
    title: "100+ Love Letters For Girlfriend – Romantic Examples & Templates (2026)",
    description:
      "Discover 100+ romantic love letter examples, heartfelt templates, and emotional messages to express your deepest feelings to your girlfriend.",
    url: "https://myloveverse.com/love-letters/love-letters-for-girlfriend",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Love Letters For Girlfriend – Romantic Examples & Templates (2026)",
    description:
      "Discover 100+ romantic love letter examples, heartfelt templates, and emotional messages to express your deepest feelings to your girlfriend.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="love-letters-for-girlfriend" />;
}