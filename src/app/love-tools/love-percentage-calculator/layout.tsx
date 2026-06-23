import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Love Percentage Calculator – Free Love Match Score Test | LoveVerse",
  description:
    "Calculate your love percentage with your crush or partner using LoveVerse's free Love Percentage Calculator. Discover your compatibility score, relationship potential, and romantic match instantly.",
  keywords: [
    "love percentage calculator",
    "love calculator",
    "love percentage test",
    "love match calculator",
    "relationship percentage",
    "love compatibility score",
    "crush love calculator",
    "free love test",
    "love meter",
    "romance calculator",
  ],
  openGraph: {
    title: "Love Percentage Calculator – Free Love Match Score Test",
    description: "Calculate your love percentage with your crush or partner using LoveVerse's free Love Percentage Calculator.",
    url: "https://myloveverse.com/love-tools/love-percentage-calculator",
    type: "website",
    siteName: "LoveVerse",
    images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse Love Percentage Calculator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Love Percentage Calculator – Free Love Match Score Test",
    description: "Calculate your love percentage with your crush or partner using LoveVerse's free Love Percentage Calculator.",
    images: ["/og/love-tools.jpg"],
  },
  alternates: { canonical: "https://myloveverse.com/love-tools/love-percentage-calculator" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}