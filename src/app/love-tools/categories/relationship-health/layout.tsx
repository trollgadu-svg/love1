import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Relationship Health Tests – Free Love & Couple Assessments | LoveVerse",
  description:
    "Take free relationship health tests to assess your partnership. Explore red flag, green flag, love bombing, and toxic relationship tests to understand your relationship better.",
  keywords: ["relationship health test", "relationship assessment", "couple health quiz", "relationship check", "love health test"],
  openGraph: { title: "Relationship Health Tests – Free Love & Couple Assessments", description: "Take free relationship health tests to assess your partnership.", url: "https://myloveverse.com/love-tools/categories/relationship-health", type: "website", siteName: "LoveVerse", images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse Relationship Health Tests" }] },
  twitter: { card: "summary_large_image", title: "Relationship Health Tests – Free Love & Couple Assessments", description: "Take free relationship health tests to assess your partnership.", images: ["/og/love-tools.jpg"] },
  alternates: { canonical: "https://myloveverse.com/love-tools/categories/relationship-health" },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }