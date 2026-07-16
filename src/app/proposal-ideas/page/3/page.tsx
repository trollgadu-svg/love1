import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import ProposalIdeasPage from "@/components/proposal/ProposalIdeasPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Proposal Ideas Page 3 | Best Engagement Planning | LoveVerse",
  description:
    "Discover page 3 of romantic proposal ideas with luxury venues, surprise moments and meaningful engagement inspiration to help you plan the perfect proposal.",
  openGraph: {
    title: "Proposal Ideas Page 3 | Engagement Planning Ideas | LoveVerse",
    description:
      "Discover page 3 of romantic proposal ideas with luxury venues, surprise moments and meaningful engagement inspiration to help you plan the perfect proposal.",
    type: "website",
    url: "https://myloveverse.com/proposal-ideas/page/3",
  },
  alternates: {
    canonical: "https://myloveverse.com/proposal-ideas/page/3",
  },
};

export default function Page() {
  return <ProposalIdeasPage currentPage={3} />;
}
