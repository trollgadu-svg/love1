import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Relationship Readiness Test – Free Am I Ready for Love Quiz | LoveVerse",
  description:
    "Take the free Relationship Readiness Test to discover if you're truly ready for a committed relationship. Answer insightful questions about emotional availability, self-awareness, and relationship goals.",
  keywords: [
    "relationship readiness test",
    "am I ready for a relationship quiz",
    "relationship readiness quiz",
    "emotional availability test",
    "ready for love quiz",
    "dating readiness test",
    "self assessment relationship",
    "free relationship quiz",
    "commitment readiness test",
    "love readiness assessment",
  ],
  openGraph: {
    title: "Relationship Readiness Test – Free Am I Ready for Love Quiz",
    description: "Take the free Relationship Readiness Test to discover if you're truly ready for a committed relationship.",
    url: "https://myloveverse.com/love-tools/relationship-readiness-test",
    type: "website",
    siteName: "LoveVerse",
    images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse Relationship Readiness Test" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Relationship Readiness Test – Free Am I Ready for Love Quiz",
    description: "Take the free Relationship Readiness Test to discover if you're truly ready for a committed relationship.",
    images: ["/og/love-tools.jpg"],
  },
  alternates: { canonical: "https://myloveverse.com/love-tools/relationship-readiness-test" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}