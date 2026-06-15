import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Love Calculator - Check Love Percentage & Compatibility Online | LoveVerse",
  description:
    "Use the LoveVerse Love Calculator to check your love percentage, soulmate compatibility, relationship match score, and romantic chemistry instantly. Free online love test.",
  keywords: [
    "love calculator",
    "love percentage calculator",
    "love calculator online",
    "love compatibility calculator",
    "love compatibility test",
    "soulmate calculator",
    "relationship compatibility calculator",
    "true love calculator",
    "couple compatibility test",
    "romantic compatibility",
    "love test",
    "love match calculator",
    "relationship test",
    "compatibility test",
    "name love calculator",
    "online love calculator",
  ],
  alternates: {
    canonical: "https://myloveverse.com/love-games/love-calculator",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Love Calculator - Check Love Compatibility Online",
    description:
      "Discover your love percentage and soulmate compatibility instantly.",
    url: "https://myloveverse.com/love-games/love-calculator",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/love-calculator.jpg",
        width: 1200,
        height: 630,
        alt: "Love Calculator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Love Calculator - Check Love Compatibility Online",
    description:
      "Calculate your love percentage instantly with LoveVerse.",
    images: ["/og/love-calculator.jpg"],
  },
};

export default function LoveCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}