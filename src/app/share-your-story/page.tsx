import type { Metadata } from "next";
import LoveVerseIntroPage from "@/components/landing/LoveVerseIntroPage";

export const metadata: Metadata = {
  title:
    "Share Your Love Story | LoveVerse - Premium Romantic Experiences",

  description:
    "Create beautiful proposal pages, romantic anniversary stories, birthday memories and cinematic love experiences with LoveVerse. Share your journey with the world.",
  openGraph: {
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