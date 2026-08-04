export { default } from "../../share-your-story/page";

import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Share Your Love Story | LoveVerse – Premium Experiences | LoveVerse",
  description: "Share your love story with LoveVerse and inspire others with your romantic journey.",
  alternates: {
    canonical: "https://www.myloveverse.com/love-stories/submit",
  },

    openGraph: {
      title: "Share Your Love Story | LoveVerse – Premium Experiences | LoveVerse",
      description: "Share your love story with LoveVerse and inspire others with your romantic journey.",
      url: "https://www.myloveverse.com/love-stories/submit",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/love-stories.jpg",
          width: 1200,
          height: 630,
          alt: "Share Your Love Story | LoveVerse – Premium Experiences | LoveVerse",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Share Your Love Story | LoveVerse – Premium Experiences | LoveVerse",
      description: "Share your love story with LoveVerse and inspire others with your romantic journey.",
      images: ["/og/love-stories.jpg"],
    },
  };
