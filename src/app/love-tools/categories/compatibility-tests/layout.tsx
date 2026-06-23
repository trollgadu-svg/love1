import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compatibility Tests – Free Love & Relationship Quizzes | LoveVerse",
  description:
    "Take free compatibility tests to assess your relationship. Explore crush, marriage, soulmate, and relationship compatibility quizzes to discover your love match.",
  keywords: ["compatibility test", "relationship quiz", "love test", "couple quiz", "relationship assessment"],
  openGraph: { title: "Compatibility Tests – Free Love & Relationship Quizzes", description: "Take free compatibility tests to assess your relationship.", url: "https://myloveverse.com/love-tools/categories/compatibility-tests", type: "website", siteName: "LoveVerse", images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse Compatibility Tests" }] },
  twitter: { card: "summary_large_image", title: "Compatibility Tests – Free Love & Relationship Quizzes", description: "Take free compatibility tests to assess your relationship.", images: ["/og/love-tools.jpg"] },
  alternates: { canonical: "https://myloveverse.com/love-tools/categories/compatibility-tests" },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }