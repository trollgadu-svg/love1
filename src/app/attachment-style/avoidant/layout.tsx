import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Avoidant Attachment Style Guide (2026) | LoveVerse",
  description:
    "How avoidant attachment shows up in love — independence, emotional distance, commitment concerns — with gradual-vulnerability practices and partner guidance.",

  alternates: {
    canonical: "https://www.myloveverse.com/attachment-style/avoidant",
  },

  openGraph: {
    title: "Avoidant Attachment Style Guide | LoveVerse",
    description: "A practical guide to avoidant attachment: the buffering habits, flooding in conflict, commitment fears, strengths, and how to move toward closeness without losing yourself.",
    url: "https://www.myloveverse.com/attachment-style/avoidant",
    type: "website",
    siteName: "LoveVerse",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse - Avoidant Attachment Style Guide | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Avoidant Attachment Style Guide (2026) | LoveVerse",
    description: "A practical guide to avoidant attachment: the buffering habits, flooding in conflict, commitment fears, strengths, and how to move toward closeness without losing yourself.",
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
