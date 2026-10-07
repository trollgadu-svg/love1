import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Anxious Attachment Style Guide (2026) | LoveVerse",
  description:
    "How anxious attachment shows up in love — reassurance seeking, overthinking, conflict, jealousy — with self-regulation tools, scripts, and partner guidance.",

  alternates: {
    canonical: "https://www.myloveverse.com/attachment-style/anxious",
  },

  openGraph: {
    title: "Anxious Attachment Style Guide | LoveVerse",
    description: "A practical guide to anxious attachment: the reassurance loop, overthinking, jealousy, strengths, and concrete ways to communicate without pushing your partner away.",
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
    description: "A practical guide to anxious attachment: the reassurance loop, overthinking, jealousy, strengths, and concrete ways to communicate without pushing your partner away.",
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
