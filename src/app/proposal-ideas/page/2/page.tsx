import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import ProposalIdeasPage from "@/components/proposal/ProposalIdeasPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Proposal Ideas Page 2 | Engagement Ideas | LoveVerse",
  description:
    "Explore page 2 of romantic proposal ideas filled with luxury moments, surprise engagement plans and romantic inspiration for your ideal proposal.",
  openGraph: {
    title: "Proposal Ideas Page 2 | Romantic Engagement Inspiration | LoveVerse",
    description:
      "Explore page 2 of romantic proposal ideas filled with luxury moments, surprise engagement plans and romantic inspiration for your ideal proposal.",
    type: "website",
    url: "https://myloveverse.com/proposal-ideas/page/2",
  },
  alternates: {
    canonical: "https://myloveverse.com/proposal-ideas/page/2",
  },
};

export default function Page() {
  return <ProposalIdeasPage currentPage={2} />;
}