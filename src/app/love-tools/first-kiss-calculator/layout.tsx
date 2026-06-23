import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "First Kiss Calculator – Free Kiss Predictor & Romance Quiz | LoveVerse",
  description:
    "Take the free First Kiss Calculator to predict when and how your first kiss might happen. Discover romantic insights, chemistry analysis, and fun relationship predictions instantly.",
  keywords: [
    "first kiss calculator",
    "kiss predictor",
    "when will I get my first kiss quiz",
    "first kiss test",
    "romance calculator",
    "first kiss prediction",
    "kiss compatibility test",
    "love kiss quiz",
    "relationship milestone calculator",
    "free first kiss quiz",
  ],
  openGraph: {
    title: "First Kiss Calculator – Free Kiss Predictor & Romance Quiz",
    description: "Take the free First Kiss Calculator to predict when and how your first kiss might happen.",
    url: "https://myloveverse.com/love-tools/first-kiss-calculator",
    type: "website",
    siteName: "LoveVerse",
    images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse First Kiss Calculator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "First Kiss Calculator – Free Kiss Predictor & Romance Quiz",
    description: "Take the free First Kiss Calculator to predict when and how your first kiss might happen.",
    images: ["/og/love-tools.jpg"],
  },
  alternates: { canonical: "https://myloveverse.com/love-tools/first-kiss-calculator" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}