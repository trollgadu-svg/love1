import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Anxious Attachment Style Guide (2026) | LoveVerse",
  description:
    "Learn about anxious attachment style: causes, signs, triggers, and how to build secure relationships. Complete guide with coping strategies and communication tips for anxious partners.",

  alternates: {
    canonical: "https://www.myloveverse.com/attachment-style/anxious",
  },

  openGraph: {
    title: "Anxious Attachment Style Guide | LoveVerse",
    description: "Complete guide to anxious attachment style — understand the causes, recognize the signs, and learn how to build healthier, more secure relationships.",
    url: "https://www.myloveverse.com/attachment-style/anxious",
    type: "website",
    siteName: "LoveVerse",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse - Anxious Attachment Style Guide | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anxious Attachment Style Guide (2026) | LoveVerse",
    description: "Complete guide to anxious attachment style — understand the causes, recognize the signs, and learn how to build healthier, more secure relationships.",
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
