export { default } from "../../share-your-story/page";

import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Share Your Love Story | LoveVerse – Premium Experiences | LoveVerse",
  description: "Share your love story with LoveVerse and inspire others with your romantic journey.",
  alternates: {
    canonical: "https://myloveverse.com/love-stories/submit",
  },
};
