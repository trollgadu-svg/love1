import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "25+ First Love Letter Examples – How To Express Your Feelings (2026) | LoveVerse",
  description:
    "Discover 25+ beginner-friendly first love letter examples, heartfelt templates, and tips to express your feelings for the very first time.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/first-love-letter",
  },
  openGraph: {
    title: "25+ First Love Letter Examples – How To Express Your Feelings (2026)",
    description:
      "Discover 25+ beginner-friendly first love letter examples, heartfelt templates, and tips to express your feelings for the very first time.",
    url: "https://myloveverse.com/love-letters/first-love-letter",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "25+ First Love Letter Examples – How To Express Your Feelings (2026)",
    description:
      "Discover 25+ beginner-friendly first love letter examples, heartfelt templates, and tips to express your feelings for the very first time.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="first-love-letter" />;
}