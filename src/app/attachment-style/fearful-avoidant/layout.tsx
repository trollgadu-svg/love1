import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fearful-Avoidant Attachment Style Guide (2026) | LoveVerse",
  description:
    "How fearful-avoidant attachment shows up in love — push-pull cycles, trust, conflict — with emotional-regulation tools and strategies for building consistency.",

  alternates: {
    canonical: "https://www.myloveverse.com/attachment-style/fearful-avoidant",
  },

  openGraph: {
    title: "Fearful-Avoidant Attachment Style Guide | LoveVerse",
    description: "A practical guide to fearful-avoidant attachment: the four-stage push-pull cycle, trust tests, conflict, regulation tools, and building consistency — without the shame.",
    url: "https://www.myloveverse.com/attachment-style/fearful-avoidant",
    type: "website",
    siteName: "LoveVerse",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse - Fearful-Avoidant Attachment Style Guide | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fearful-Avoidant Attachment Style Guide (2026) | LoveVerse",
    description: "A practical guide to fearful-avoidant attachment: the four-stage push-pull cycle, trust tests, conflict, regulation tools, and building consistency — without the shame.",
    images: ["/og/loveverse-og.jpg"],
  },
};

export default function CanonicalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
