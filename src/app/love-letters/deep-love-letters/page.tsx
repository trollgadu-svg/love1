import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "100+ Deep Love Letters – Emotional & Heart Touching Messages (2026) | LoveVerse",
  description:
    "Discover 100+ deep emotional love letter examples, heart touching templates, and profound messages to express your deepest feelings from the soul.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/deep-love-letters",
  },
  openGraph: {
    title: "100+ Deep Love Letters – Emotional & Heart Touching Messages (2026)",
    description:
      "Discover 100+ deep emotional love letter examples, heart touching templates, and profound messages to express your deepest feelings from the soul.",
    url: "https://myloveverse.com/love-letters/deep-love-letters",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Deep Love Letters – Emotional & Heart Touching Messages (2026)",
    description:
      "Discover 100+ deep emotional love letter examples, heart touching templates, and profound messages for your loved one.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="deep-love-letters" />;
}