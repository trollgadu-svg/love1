
import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import ProposalIdeasPage from "@/components/proposal/ProposalIdeasPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Proposal Ideas Page 1 | Romantic Inspiration | LoveVerse",
  description:
    "Browse page 1 of romantic proposal ideas with luxury setups, intimate moments and unforgettable proposal inspiration for your perfect engagement plan.",
  openGraph: {
    title: "Proposal Ideas Page 1 | Romantic Proposal Inspiration | LoveVerse",
    description:
      "Browse page 1 of romantic proposal ideas with luxury setups, intimate moments and unforgettable proposal inspiration for your perfect engagement plan.",
    type: "website",
    url: "https://myloveverse.com/proposal-ideas",
  },
  alternates: {
    canonical: "https://myloveverse.com/proposal-ideas",
  },
};

export default function Page() {
  return <ProposalIdeasPage currentPage={1} />;
}
