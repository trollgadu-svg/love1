import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Love Quizzes – Free Romantic & Relationship Tests | LoveVerse",
  description:
    "Take free love quizzes to discover your romantic personality. Explore flirting style, love language, attachment style, and relationship readiness quizzes for fun insights.",
  keywords: ["love quiz", "relationship quiz", "romantic quiz", "personality quiz", "love test", "free quiz"],
  openGraph: { title: "Love Quizzes – Free Romantic & Relationship Tests", description: "Take free love quizzes to discover your romantic personality.", url: "https://myloveverse.com/love-tools/categories/quizzes", type: "website", siteName: "LoveVerse", images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse Love Quizzes" }] },
  twitter: { card: "summary_large_image", title: "Love Quizzes – Free Romantic & Relationship Tests", description: "Take free love quizzes to discover your romantic personality.", images: ["/og/love-tools.jpg"] },
  alternates: { canonical: "https://myloveverse.com/love-tools/categories/quizzes" },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }