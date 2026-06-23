import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marriage Compatibility Test – Free Relationship Predictor | LoveVerse",
  description:
    "Take the free Marriage Compatibility Test to discover if you and your partner are truly compatible for marriage. Answer insightful questions about values, communication, and life goals.",
  keywords: [
    "marriage compatibility test",
    "marriage readiness quiz",
    "relationship compatibility test",
    "marriage predictor",
    "are we ready for marriage quiz",
    "couple compatibility test",
    "marriage assessment",
    "pre marriage quiz",
    "relationship test for couples",
    "free marriage test",
  ],
  openGraph: {
    title: "Marriage Compatibility Test – Free Relationship Predictor",
    description: "Take the free Marriage Compatibility Test to discover if you and your partner are truly compatible for marriage.",
    url: "https://myloveverse.com/love-tools/marriage-compatibility-test",
    type: "website",
    siteName: "LoveVerse",
    images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse Marriage Compatibility Test" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marriage Compatibility Test – Free Relationship Predictor",
    description: "Take the free Marriage Compatibility Test to discover if you and your partner are truly compatible for marriage.",
    images: ["/og/love-tools.jpg"],
  },
  alternates: { canonical: "https://myloveverse.com/love-tools/marriage-compatibility-test" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}