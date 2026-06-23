import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flirting Style Quiz – Free Flirting Personality Test Online | LoveVerse",
  description:
    "Take the free Flirting Style Quiz to discover your unique flirting personality. Answer 20 psychology-based questions to reveal your flirting archetype, communication style, attraction patterns, and relationship insights. Find out if you're a Charmer, Romantic, Playful, Intellectual, Mysterious, or Gentle Soul.",
  keywords: [
    "flirting style quiz",
    "flirting personality test",
    "flirting assessment",
    "how do I flirt",
    "flirting types",
    "flirting archetype",
    "what is my flirting style",
    "flirting personality",
    "attraction style test",
    "dating style quiz",
    "romantic personality test",
    "communication style quiz",
    "relationship assessment",
    "love personality test",
    "free flirting quiz",
  ],
  openGraph: {
    title: "Flirting Style Quiz – Free Flirting Personality Test Online",
    description:
      "Take the free Flirting Style Quiz to discover your unique flirting personality. Answer 20 psychology-based questions to reveal your flirting archetype, communication style, and attraction patterns.",
    url: "https://myloveverse.com/love-tools/flirting-style-quiz",
    type: "website",
    siteName: "LoveVerse",
    images: [
      {
        url: "/og/love-tools.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Flirting Style Quiz - Discover Your Flirting Personality",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flirting Style Quiz – Free Flirting Personality Test Online",
    description:
      "Take the free Flirting Style Quiz to discover your unique flirting personality. Answer 20 psychology-based questions to reveal your flirting archetype.",
    images: ["/og/love-tools.jpg"],
  },
  alternates: {
    canonical: "https://myloveverse.com/love-tools/flirting-style-quiz",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function FlirtingStyleQuizLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}