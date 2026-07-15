import type { Metadata } from "next";
import ProposalIdeasPage from "@/components/proposal/ProposalIdeasPage";

export const metadata: Metadata = {
  title: "Proposal Ideas Page 3 | Engagement Planning Ideas | LoveVerse",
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
