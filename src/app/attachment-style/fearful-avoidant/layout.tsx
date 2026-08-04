import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fearful-Avoidant Attachment Style Guide (2026) | LoveVerse",
  description:
    "Explore fearful-avoidant (disorganized) attachment style: symptoms, causes, relationship challenges, and effective strategies for healing and developing secure attachments.",

  alternates: {
    canonical: "https://www.myloveverse.com/attachment-style/fearful-avoidant",
  },

  openGraph: {
    title: "Fearful-Avoidant Attachment Style Guide | LoveVerse",
    description: "In-depth guide to fearful-avoidant attachment — understand the push-pull dynamic, childhood origins, and how to heal disorganized attachment patterns.",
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
    description: "In-depth guide to fearful-avoidant attachment — understand the push-pull dynamic, childhood origins, and how to heal disorganized attachment patterns.",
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
