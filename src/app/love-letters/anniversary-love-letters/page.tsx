import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "100+ Anniversary Love Letters – Romantic Anniversary Messages (2026) | LoveVerse",
  description:
    "Discover 100+ romantic anniversary love letter examples, heartfelt templates, and emotional messages to celebrate your love journey together.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/anniversary-love-letters",
  },
  openGraph: {
    title: "100+ Anniversary Love Letters – Romantic Anniversary Messages (2026)",
    description:
      "Discover 100+ romantic anniversary love letter examples, heartfelt templates, and emotional messages to celebrate your love journey together.",
    url: "https://myloveverse.com/love-letters/anniversary-love-letters",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Anniversary Love Letters – Romantic Anniversary Messages (2026)",
    description:
      "Discover 100+ romantic anniversary love letter examples, heartfelt templates, and emotional messages for your anniversary.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="anniversary-love-letters" />;
}