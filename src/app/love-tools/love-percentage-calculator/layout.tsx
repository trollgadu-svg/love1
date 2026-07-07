import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Love Percentage Calculator | LoveVerse",
  description:
    "Calculate your free love percentage with LoveVerse's Love Calculator. Discover your compatibility score, love match, and relationship compatibility instantly.",
  keywords: [
    "love percentage calculator",
    "love calculator",
    "love match calculator",
    "love compatibility calculator",
    "relationship compatibility",
    "crush calculator",
    "love score",
    "true love calculator",
    "romantic compatibility",
    "relationship match",
    "partner compatibility",
    "couple compatibility",
    "love meter",
    "love percentage test",
    "compatibility percentage",
    "relationship score",
    "love prediction",
    "romance calculator",
    "crush compatibility",
    "love percentage by name",
    "love test online",
    "free love calculator",
    "best love calculator",
    "love compatibility score",
    "relationship test",
    "love match test",
    "relationship test free",
    "love test for couples",
    "free compatibility test",
    "romance match",
    "love score test",
  ],
  openGraph: {
    title: "Free Love Percentage Calculator | LoveVerse",
    description:
      "Calculate your love percentage free with LoveVerse's love calculator and discover your compatibility score, romantic match potential, and relationship insights instantly.",
    url: "https://myloveverse.com/love-tools/love-percentage-calculator",
    type: "website",
    siteName: "LoveVerse",
    locale: "en_US",
    images: [
      {
        url: "/og/love-tools.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Free Love Percentage Calculator Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Love Percentage Calculator | LoveVerse",
    description:
      "Calculate your love percentage free with LoveVerse's love calculator and discover your compatibility score, romantic match potential, and relationship insights instantly.",
    images: ["/og/love-tools.jpg"],
    site: "@loveverse",
  },
  alternates: {
    canonical: "https://myloveverse.com/love-tools/love-percentage-calculator",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}