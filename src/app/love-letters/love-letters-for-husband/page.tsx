import { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

export const metadata: Metadata = {
  title: "75+ Love Letters For Husband – Heartfelt Romantic Letters (2026) | LoveVerse",
  description:
    "Discover 75+ heartfelt love letter examples, romantic templates, and emotional messages to express your love and appreciation for your husband.",
  alternates: {
    canonical: "https://myloveverse.com/love-letters/love-letters-for-husband",
  },
  openGraph: {
    title: "75+ Love Letters For Husband – Heartfelt Romantic Letters (2026)",
    description:
      "Discover 75+ heartfelt love letter examples, romantic templates, and emotional messages to express your love and appreciation for your husband.",
    url: "https://myloveverse.com/love-letters/love-letters-for-husband",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "75+ Love Letters For Husband – Heartfelt Romantic Letters (2026)",
    description:
      "Discover 75+ heartfelt love letter examples, romantic templates, and emotional messages for your husband.",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="love-letters-for-husband" />;
}