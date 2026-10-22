import type { Metadata } from "next";
import { PROPOSAL_URL } from "./constants";

const title = "Proposal Surprise Website | Create a Digital Marriage Proposal";
const description =
  "Create a personalized online proposal surprise for your partner — three cinematic experiences, your photos, your words, your song, and the question itself. Discuss delivery and access settings with the team.";

export const proposalMetadata: Metadata = {
  title,
  description,
  keywords: [
    "proposal surprise",
    "digital proposal",
    "digital proposal website",
    "proposal website",
    "online proposal",
    "online proposal surprise",
    "marriage proposal website",
    "personalized proposal website",
    "romantic proposal website",
    "virtual proposal",
    "Will You Marry Me website",
    "digital marriage proposal",
    "online marriage proposal",
    "proposal page",
    "proposal gift",
  ],
  alternates: {
    canonical: PROPOSAL_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    url: PROPOSAL_URL,
    type: "website",
    locale: "en_US",
    siteName: "LoveVerse",
    title: "Proposal Surprise Website | LoveVerse",
    description,
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse - Digital Proposal Surprise Experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Proposal Surprise Website | LoveVerse",
    description,
    images: ["/og/loveverse-og.jpg"],
  },
};
