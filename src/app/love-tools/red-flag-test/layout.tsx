import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Red Flag Test – Free Relationship Warning Signs Quiz | LoveVerse",
  description:
    "Take the free Red Flag Test to identify warning signs in your relationship. Discover unhealthy patterns, toxic behaviors, and relationship red flags with this insightful assessment.",
  keywords: [
    "red flag test",
    "relationship red flags",
    "red flag quiz",
    "toxic relationship test",
    "relationship warning signs",
    "unhealthy relationship quiz",
    "red flags in relationships",
    "relationship health test",
    "dating red flags",
    "free red flag test",
  ],
  openGraph: {
    title: "Red Flag Test – Free Relationship Warning Signs Quiz",
    description: "Take the free Red Flag Test to identify warning signs in your relationship.",
    url: "https://myloveverse.com/love-tools/red-flag-test",
    type: "website",
    siteName: "LoveVerse",
    images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse Red Flag Test" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Red Flag Test – Free Relationship Warning Signs Quiz",
    description: "Take the free Red Flag Test to identify warning signs in your relationship.",
    images: ["/og/love-tools.jpg"],
  },
  alternates: { canonical: "https://myloveverse.com/love-tools/red-flag-test" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}