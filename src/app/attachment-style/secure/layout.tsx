import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Secure Attachment Style Guide (2026) | LoveVerse",
  description:
    "Understand secure attachment style: key characteristics, how it develops, its benefits in relationships, and practical tips to cultivate secure attachment patterns in your life.",

  alternates: {
    canonical: "https://www.myloveverse.com/attachment-style/secure",
  },

  openGraph: {
    title: "Secure Attachment Style Guide | LoveVerse",
    description: "Learn about secure attachment style — the foundation of healthy relationships. Discover its characteristics, benefits, and how to develop secure attachment patterns.",
    url: "https://www.myloveverse.com/attachment-style/secure",
    type: "website",
    siteName: "LoveVerse",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse - Secure Attachment Style Guide | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Secure Attachment Style Guide (2026) | LoveVerse",
    description: "Learn about secure attachment style — the foundation of healthy relationships. Discover its characteristics, benefits, and how to develop secure attachment patterns.",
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
