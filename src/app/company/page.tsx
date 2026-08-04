export { default } from "../about/page";

import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Romantic Love Stories | Forever Memories & Journeys | LoveVerse",
  description: "Learn about LoveVerse - the premium platform for romantic experiences, proposal ideas, and love-related content.",
  alternates: {
    canonical: "https://www.myloveverse.com/company",
  },

    openGraph: {
      title: "Romantic Love Stories | Forever Memories & Journeys | LoveVerse",
      description: "Learn about LoveVerse - the premium platform for romantic experiences, proposal ideas, and love-related content.",
      url: "https://www.myloveverse.com/company",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/loveverse-og.jpg",
          width: 1200,
          height: 630,
          alt: "Romantic Love Stories | Forever Memories & Journeys | LoveVerse",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Romantic Love Stories | Forever Memories & Journeys | LoveVerse",
      description: "Learn about LoveVerse - the premium platform for romantic experiences, proposal ideas, and love-related content.",
      images: ["/og/loveverse-og.jpg"],
    },
  };
