import type { Metadata } from "next";
import LoveVerseIntroPage from "@/components/landing/LoveVerseIntroPage";

export const metadata: Metadata = {
  title: "Custom Love Story & Surprise Pages | LoveVerse",

  description:
    "Create beautiful proposal pages, romantic anniversary stories, birthday memories and cinematic love experiences with LoveVerse. Contact the team to discuss scope, delivery and sharing preferences.",
  
    openGraph: {
      title: "Custom Love Story & Surprise Pages | LoveVerse",
      description: "Create beautiful proposal pages, romantic anniversary stories, birthday memories and cinematic love experiences with LoveVerse. Contact the team to discuss scope, delivery and sharing preferences.",
      url: "https://www.myloveverse.com/share-your-story",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/share-your-story.jpg",
          width: 1200,
          height: 630,
          alt: "Custom Love Story & Surprise Pages | LoveVerse",
        },
      ],
    },
  alternates: {
    canonical: "https://www.myloveverse.com/share-your-story",
  },

    twitter: {
      card: "summary_large_image",
      title: "Custom Love Story & Surprise Pages | LoveVerse",
      description: "Create beautiful proposal pages, romantic anniversary stories, birthday memories and cinematic love experiences with LoveVerse. Contact the team to discuss scope, delivery and sharing preferences.",
      images: ["/og/share-your-story.jpg"],
    },
};

export default function Page() {
  return <LoveVerseIntroPage />;
}