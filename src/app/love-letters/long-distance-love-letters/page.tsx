import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "100+ Long Distance Love Letters – Emotional Messages For Couples (2026) | LoveVerse",
  description:
    "Discover 100+ emotional long distance love letter examples, heartfelt templates, and romantic messages to keep your love strong across the miles.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/long-distance-love-letters",
  },
  openGraph: {
    title: "100+ Long Distance Love Letters – Emotional Messages For Couples (2026)",
    description:
      "Discover 100+ emotional long distance love letter examples, heartfelt templates, and romantic messages to keep your love strong across the miles.",
    url: "https://myloveverse.com/love-letters/long-distance-love-letters",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Long Distance Love Letters – Emotional Messages For Couples (2026)",
    description:
      "Discover 100+ emotional long distance love letter examples, heartfelt templates, and romantic messages for couples.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="long-distance-love-letters" />;
}