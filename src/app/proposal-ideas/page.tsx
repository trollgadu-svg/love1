import type { Metadata } from "next";
import ProposalIdeasPage from "@/components/proposal/ProposalIdeasPage";

export const metadata: Metadata = {
  title:
    "200+ Romantic Proposal Ideas (2026) | Beach, Rooftop, Luxury & Unique Engagement Ideas | LoveVerse",

  description:
    "Discover 200+ romantic proposal ideas including beach proposals, rooftop proposals, luxury engagement ideas, surprise proposals, proposal speeches, proposal planning tips and unforgettable ways to pop the question.",

  keywords: [
    "proposal ideas",
    "romantic proposal ideas",
    "marriage proposal ideas",
    "engagement ideas",
    "proposal inspiration",
    "proposal planning",
    "proposal speech ideas",
    "beach proposal ideas",
    "rooftop proposal ideas",
    "luxury proposal ideas",
    "surprise proposal ideas",
    "proposal setup ideas",
    "proposal decoration ideas",
    "outdoor proposal ideas",
    "indoor proposal ideas",
    "unique proposal ideas",
    "creative proposal ideas",
    "proposal ideas for girlfriend",
    "engagement proposal ideas",
    "best proposal ideas 2026",
  ],

  alternates: {
    canonical: "https://myloveverse.com/proposal-ideas",
  },

  openGraph: {
    title:
      "200+ Romantic Proposal Ideas (2026) | LoveVerse",

    description:
      "Explore beach, rooftop, luxury, surprise and unique proposal ideas with planning guides, speeches and engagement inspiration.",

    url: "https://myloveverse.com/proposal-ideas",

    type: "website",

    siteName: "LoveVerse",

    images: [
      {
        url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic Proposal Ideas",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "200+ Romantic Proposal Ideas (2026) | LoveVerse",

    description:
      "Explore romantic proposal ideas, luxury setups, beach proposals and engagement inspiration.",

    images: ["https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200&auto=format&fit=crop"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <ProposalIdeasPage />;
}