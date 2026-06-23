import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Love Bombing Test – Free Relationship Red Flag Detector | LoveVerse",
  description:
    "Take the free Love Bombing Test to identify if you're experiencing love bombing in your relationship. Detect manipulation patterns, unhealthy intensity, and emotional red flags early.",
  keywords: [
    "love bombing test",
    "love bombing quiz",
    "relationship red flags",
    "love bombing detector",
    "emotional manipulation test",
    "love bombing signs",
    "toxic relationship test",
    "relationship health quiz",
    "love bombing assessment",
    "free love bombing test",
  ],
  openGraph: {
    title: "Love Bombing Test – Free Relationship Red Flag Detector",
    description: "Take the free Love Bombing Test to identify if you're experiencing love bombing in your relationship.",
    url: "https://myloveverse.com/love-tools/love-bombing-test",
    type: "website",
    siteName: "LoveVerse",
    images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse Love Bombing Test" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Love Bombing Test – Free Relationship Red Flag Detector",
    description: "Take the free Love Bombing Test to identify if you're experiencing love bombing in your relationship.",
    images: ["/og/love-tools.jpg"],
  },
  alternates: { canonical: "https://myloveverse.com/love-tools/love-bombing-test" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}