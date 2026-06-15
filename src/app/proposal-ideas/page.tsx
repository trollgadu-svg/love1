import type { Metadata } from "next";
import ProposalIdeasPage from "@/components/proposal/ProposalIdeasPage";

export const metadata: Metadata = {
  title: "Romantic Proposal Ideas for Couples | LoveVerse",
  description:
    "Discover unforgettable romantic proposal ideas, luxury setups, beach proposals, rooftop surprises and heartfelt engagement inspiration for your perfect proposal.",
  keywords: [
    "proposal ideas",
    "romantic proposal",
    "engagement ideas",
    "proposal inspiration",
    "surprise proposal",
    "proposal planning",
    "romantic engagement",
  ],
  openGraph: {
    title: "Romantic Proposal Ideas for Couples | LoveVerse",
    description:
      "Discover unforgettable romantic proposal ideas, luxury setups, beach proposals, rooftop surprises and heartfelt engagement inspiration.",
    type: "website",
    url: "https://loveverse.com/proposal-ideas",
    images: [
      {
        url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic proposal ideas on LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Romantic Proposal Ideas for Couples | LoveVerse",
    description:
      "Discover unforgettable romantic proposal ideas, luxury setups, beach proposals, rooftop surprises and heartfelt engagement inspiration.",
    images: [
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
  },
};

export default function Page() {
  return <ProposalIdeasPage />;
}