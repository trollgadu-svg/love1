import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import ProposalIdeasPage from "@/components/proposal/ProposalIdeasPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "200+ Romantic Proposal Ideas (2026) | Best Engagement Ideas | LoveVerse",

  description:
    "Discover 200+ romantic proposal ideas for every couple. Explore beach proposals, rooftop proposals, luxury engagement ideas, surprise proposals, proposal speeches, proposal planning tips, ring ideas, indoor and outdoor proposal setups, and unforgettable ways to propose in 2026.",

  keywords: [
    "proposal ideas",
    "romantic proposal ideas",
    "marriage proposal ideas",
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
    canonical: "https://myloveverse.com/proposal-ideas",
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
    title:
      "200+ Romantic Proposal Ideas (2026) | LoveVerse",

    description:
      "Explore romantic proposal ideas, luxury engagement setups, beach proposals, rooftop proposals, surprise proposal plans, speeches, decorations, and creative ways to pop the question.",

    url: "https://myloveverse.com/proposal-ideas",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/proposal-ideas.jpg",
        width: 1200,
        height: 630,
        alt: "200+ Romantic Proposal Ideas | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "200+ Romantic Proposal Ideas (2026) | LoveVerse",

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

import Link from "next/link";

export default function Page() {
  return (
    <>
      <ProposalIdeasPage />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-200">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Browse Proposal Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          <Link href="/proposal-ideas/romantic-proposals" className="px-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-700 hover:bg-gray-900 hover:text-white transition-all text-center font-medium">Romantic Proposals</Link>
          <Link href="/proposal-ideas/beach-proposals" className="px-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-700 hover:bg-gray-900 hover:text-white transition-all text-center font-medium">Beach Proposals</Link>
          <Link href="/proposal-ideas/adventure-proposals" className="px-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-700 hover:bg-gray-900 hover:text-white transition-all text-center font-medium">Adventure Proposals</Link>
          <Link href="/proposal-ideas/destination-proposals" className="px-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-700 hover:bg-gray-900 hover:text-white transition-all text-center font-medium">Destination Proposals</Link>
          <Link href="/proposal-ideas/surprise-proposals" className="px-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-700 hover:bg-gray-900 hover:text-white transition-all text-center font-medium">Surprise Proposals</Link>
        </div>
        <div className="flex justify-center gap-4 mt-6">
          <Link href="/proposal-ideas/page/2" className="px-4 py-2 rounded-lg bg-gray-100 text-sm text-gray-600 hover:bg-gray-200 transition-all">Page 2</Link>
          <Link href="/proposal-ideas/page/3" className="px-4 py-2 rounded-lg bg-gray-100 text-sm text-gray-600 hover:bg-gray-200 transition-all">Page 3</Link>
        </div>
        <div className="flex justify-center mt-4">
          <Link href="/my-proposals" className="px-4 py-2 rounded-lg bg-gray-100 text-sm text-gray-600 hover:bg-gray-200 transition-all">My Proposals</Link>
        </div>
      </section>
    </>
  );
}
