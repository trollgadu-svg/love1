import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveVerseIntroPage from "@/components/landing/LoveVerseIntroPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Share Your Love Story on LoveVerse | Couple Stories & Memories",

  description:
    "Create beautiful proposal pages, romantic anniversary stories, birthday memories and cinematic love experiences with LoveVerse. Share your journey with the world.",
  openGraph: {
    url: "https://myloveverse.com/share-your-story",
    title: "Share Your Love Story | LoveVerse",
    description: "Create beautiful, cinematic love pages and share your romantic journey with LoveVerse.",
    type: "website",
  },
  alternates: {
    canonical: "https://myloveverse.com/share-your-story",
  },
};

export default function Page() {
  return <LoveVerseIntroPage />;
}