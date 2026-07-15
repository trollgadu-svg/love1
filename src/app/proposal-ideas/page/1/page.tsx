
import type { Metadata } from "next";
import ProposalIdeasPage from "@/components/proposal/ProposalIdeasPage";

export const metadata: Metadata = {
  title: "Proposal Ideas Page 1 | Romantic Proposal Inspiration | LoveVerse",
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
