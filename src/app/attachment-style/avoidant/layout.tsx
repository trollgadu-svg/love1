import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Avoidant Attachment Style Guide (2026) | LoveVerse",
  description:
    "Discover everything about avoidant attachment style: characteristics, root causes, relationship patterns, and proven strategies to develop secure attachment and emotional intimacy.",

  alternates: {
    canonical: "https://www.myloveverse.com/attachment-style/avoidant",
  },

  openGraph: {
    title: "Avoidant Attachment Style Guide | LoveVerse",
    description: "Comprehensive guide to avoidant attachment style — understand emotional distance, fear of intimacy, and how to build lasting, secure connections.",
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
    description: "Comprehensive guide to avoidant attachment style — understand emotional distance, fear of intimacy, and how to build lasting, secure connections.",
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
