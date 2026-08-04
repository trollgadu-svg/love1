import type { Metadata } from "next";
import ProposalIdeasPage from "@/components/proposal/ProposalIdeasPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title: "150+ Romantic Proposal Ideas (2026) | LoveVerse",

  description:
    "Discover 150+ romantic proposal ideas for every couple. Explore beach proposals, rooftop proposals, luxury engagement ideas, surprise proposals, proposal speeches, proposal planning tips, ring ideas, indoor and outdoor proposal setups, and unforgettable ways to propose in 2026.",

  keywords: [
    "proposal ideas",
    "romantic proposal ideas",
    "marriage proposal ideas",
    "proposal ideas in india",
    "engagement proposal ideas",
    "proposal ideas for girlfriend",
    "proposal ideas for boyfriend",
    "proposal ideas for wife",
    "proposal ideas for husband",
    "proposal planning",
    "proposal speech",
    "proposal speech ideas",
    "proposal decoration ideas",
    "proposal setup ideas",
    "proposal ring ideas",
    "beach proposal ideas",
    "rooftop proposal ideas",
    "luxury proposal ideas",
    "surprise proposal ideas",
    "creative proposal ideas",
    "cute proposal ideas",
    "simple proposal ideas",
    "unique proposal ideas",
    "outdoor proposal ideas",
    "indoor proposal ideas",
    "destination proposal ideas",
    "proposal inspiration",
    "engagement ideas",
    "how to propose",
    "best proposal ideas",
    "proposal ideas 2026",
  ],

  authors: [
    {
      name: "LoveVerse Editorial Team",
    },
  ],

  creator: "LoveVerse",

  publisher: "LoveVerse",

  applicationName: "LoveVerse",

  category: "Relationship Advice",

  alternates: {
    canonical: "https://www.myloveverse.com/proposal-ideas",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  openGraph: {
    title: "150+ Romantic Proposal Ideas (2026) | LoveVerse",

    description:
      "Explore romantic proposal ideas, luxury engagement setups, beach proposals, rooftop proposals, surprise proposal plans, speeches, decorations, and creative ways to pop the question.",

    url: "https://www.myloveverse.com/proposal-ideas",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/proposal-ideas.jpg",
        width: 1200,
        height: 630,
        alt: "150+ Romantic Proposal Ideas | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "150+ Romantic Proposal Ideas (2026) | LoveVerse",

    description:
      "Discover unforgettable proposal ideas, luxury engagement setups, speeches, decorations, and creative ways to propose.",

    images: [
      "/og/proposal-ideas.jpg",
    ],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return (
    <>
      <ProposalIdeasPage currentPage={1} />
    </>
  );
}
