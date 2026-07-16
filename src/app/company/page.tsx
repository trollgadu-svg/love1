export { default } from "../about/page";

import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Romantic Love Stories | Forever Memories & Journeys | LoveVerse",
  description: "Learn about LoveVerse - the premium platform for romantic experiences, proposal ideas, and love-related content.",
  alternates: {
    canonical: "https://myloveverse.com/company",
  },
};
