import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Relationship Compatibility Test - Discover Your Relationship Match | LoveVerse",

  description:
    "Take the LoveVerse Relationship Compatibility Test to discover emotional connection, communication strength, trust levels, romance compatibility, and long-term relationship potential.",

  keywords: [
    "relationship compatibility test",
    "relationship compatibility calculator",
    "couple compatibility test",
    "relationship test",
    "compatibility quiz for couples",
    "love compatibility test",
    "relationship assessment",
    "couple relationship quiz",
    "healthy relationship test",
    "relationship match test",
    "long term compatibility test",
    "romantic compatibility test",
    "relationship score calculator",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/love-tools/relationship-compatibility-test",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Relationship Compatibility Test | LoveVerse",
    description:
      "Discover emotional connection, communication strength, trust levels, and long-term relationship potential with the LoveVerse Compatibility Test.",
    url:
      "https://myloveverse.com/love-tools/relationship-compatibility-test",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/relationship-compatibility-test.jpg",
        width: 1200,
        height: 630,
        alt: "Relationship Compatibility Test",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Relationship Compatibility Test | LoveVerse",
    description:
      "Take the LoveVerse Relationship Compatibility Test to discover your relationship match.",
    images: ["/og/relationship-compatibility-test.jpg"],
  },
};

export default function RelationshipCompatibilityTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}