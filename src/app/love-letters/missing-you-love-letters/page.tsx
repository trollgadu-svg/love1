import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "100+ Missing You Love Letters – Emotional Messages For Someone You Miss (2026) | LoveVerse",
  description:
    "Discover 100+ emotional missing you love letter examples, heartfelt templates, and touching messages to express how much you miss someone special.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/missing-you-love-letters",
  },
  openGraph: {
    title: "100+ Missing You Love Letters – Emotional Messages For Someone You Miss (2026)",
    description:
      "Discover 100+ emotional missing you love letter examples, heartfelt templates, and touching messages to express how much you miss someone special.",
    url: "https://myloveverse.com/love-letters/missing-you-love-letters",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Missing You Love Letters – Emotional Messages For Someone You Miss (2026)",
    description:
      "Discover 100+ emotional missing you love letter examples, heartfelt templates, and touching messages for someone you miss.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="missing-you-love-letters" />;
}