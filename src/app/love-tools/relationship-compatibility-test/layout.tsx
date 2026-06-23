import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Relationship Compatibility Test – Free Couple Match Quiz | LoveVerse",
  description:
    "Take the free Relationship Compatibility Test to discover how compatible you and your partner truly are. Assess communication, values, emotional connection, and long-term potential.",
  keywords: [
    "relationship compatibility test",
    "couple compatibility quiz",
    "relationship match test",
    "compatibility test for couples",
    "relationship assessment",
    "partner compatibility quiz",
    "love compatibility test",
    "relationship health check",
    "free compatibility test",
    "couple quiz",
  ],
  openGraph: {
    title: "Relationship Compatibility Test – Free Couple Match Quiz",
    description: "Take the free Relationship Compatibility Test to discover how compatible you and your partner truly are.",
    url: "https://myloveverse.com/love-tools/relationship-compatibility-test",
    type: "website",
    siteName: "LoveVerse",
    images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse Relationship Compatibility Test" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Relationship Compatibility Test – Free Couple Match Quiz",
    description: "Take the free Relationship Compatibility Test to discover how compatible you and your partner truly are.",
    images: ["/og/love-tools.jpg"],
  },
  alternates: { canonical: "https://myloveverse.com/love-tools/relationship-compatibility-test" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}