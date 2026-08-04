import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Best Gifts For Boyfriend - 101+ Romantic & Luxury Gift Ideas",

  description:
    "Discover 101+ romantic, personalized, luxury and budget-friendly gifts for your boyfriend. Compare gift ideas by occasion, budget, personality and relationship stage.",

  alternates: {
    canonical: "https://www.myloveverse.com/gifts/gifts-for-boyfriend",
  },

  openGraph: {
    title:
      "Best Gifts For Boyfriend (2026): 101+ Romantic, Unique & Luxury Gift Ideas",
    description:
      "Find the perfect gift for your boyfriend with expert recommendations from LoveVerse.",
    url: "https://www.myloveverse.com/gifts/gifts-for-boyfriend",
    type: "article",
  },

  twitter: {
    card: "summary_large_image",
  },
};

export default function GiftsForBoyfriendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}