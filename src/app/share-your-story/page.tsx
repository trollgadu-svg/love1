import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveVerseIntroPage from "@/components/landing/LoveVerseIntroPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Share Your Love Story on LoveVerse | Couple Stories & Memories",

  description:
    "Create beautiful proposal pages, romantic anniversary stories, birthday memories and cinematic love experiences with LoveVerse. Share your journey with the world.",
  
    openGraph: {
      title: "Share Your Love Story on LoveVerse | Couple Stories & Memories",
      description: "Create beautiful proposal pages, romantic anniversary stories, birthday memories and cinematic love experiences with LoveVerse. Share your journey with the world.",
      url: "https://www.myloveverse.com/share-your-story",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/share-your-story.jpg",
          width: 1200,
          height: 630,
          alt: "Share Your Love Story on LoveVerse | Couple Stories & Memories",
        },
      ],
    },
  alternates: {
    canonical: "https://www.myloveverse.com/share-your-story",
  },

    twitter: {
      card: "summary_large_image",
      title: "Share Your Love Story on LoveVerse | Couple Stories & Memories",
      description: "Create beautiful proposal pages, romantic anniversary stories, birthday memories and cinematic love experiences with LoveVerse. Share your journey with the world.",
      images: ["/og/share-your-story.jpg"],
    },
};

export default function Page() {
  return <LoveVerseIntroPage />;
}