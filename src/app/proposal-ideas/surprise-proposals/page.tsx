import SurpriseLeadCTA from "@/components/surprise/SurpriseLeadCTA";
import type { Metadata } from "next";
import { proposalCategories } from "@/data/proposalCategories";
import ProposalCategoryTemplate from "@/components/proposal/ProposalCategoryTemplate";

const category = proposalCategories.surprise;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: category.metadata.title,
  description: category.metadata.description,
  keywords: category.metadata.keywords,
  authors: [{ name: "LoveVerse Editorial Team" }],
  creator: "LoveVerse",
  publisher: "LoveVerse",
  applicationName: "LoveVerse",
  category: "Relationship Advice",
  alternates: { canonical: category.metadata.canonical },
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
    title: category.metadata.title,
    description: category.metadata.description,
    url: category.metadata.canonical,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "website",
    images: [{ url: category.metadata.ogImage, width: 1200, height: 630, alt: category.metadata.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: category.metadata.title,
    description: category.metadata.description,
    images: [category.metadata.ogImage],
  },
  other: { "theme-color": "#ec4899" },
};

export default function SurpriseProposalsPage() {
  return <><ProposalCategoryTemplate category={category} /><SurpriseLeadCTA proposal /></>;
}