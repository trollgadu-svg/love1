import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),
  title: "Love Percentage Calculator | Free Love Calculator | LoveVerse",
  description:
    "Calculate your love percentage instantly with LoveVerse's free Love Calculator. Discover your compatibility score, love match, romantic compatibility, and relationship insights in seconds.",
  keywords: [
    "love percentage calculator",
    "love calculator",
    "free love calculator",
    "love match calculator",
    "love compatibility calculator",
    "love calculator by name",
    "love compatibility by name",
    "name compatibility calculator",
    "true love percentage",
    "couple love calculator",
    "love percentage by names",
    "online love calculator",
    "love match percentage",
    "crush calculator",
    "love score",
    "true love calculator",
    "romantic compatibility",
    "partner compatibility",
    "couple compatibility",
    "love meter",
    "love percentage test",
    "love prediction",
    "romance calculator",
    "crush compatibility",
    "love percentage by name",
    "love test online",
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
  authors: [
    {
      name: "LoveVerse Editorial Team",
    },
  ],
  creator: "LoveVerse",
  publisher: "LoveVerse",
  applicationName: "LoveVerse",
  category: "Love Calculator",
  openGraph: {
    title: "Love Percentage Calculator | Free Love Calculator",
    description:
      "Calculate your love percentage instantly with LoveVerse's free Love Calculator. Discover your compatibility score, love match, romantic compatibility, and relationship insights in seconds.",
    url: "https://myloveverse.com/love-tools/love-percentage-calculator",
    type: "website",
    siteName: "LoveVerse",
    locale: "en_US",
    images: [
      {
        url: "/og/love-percentage-calculator.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Percentage Calculator - Free Love Compatibility Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Love Percentage Calculator | Free Love Calculator",
    description:
      "Calculate your love percentage instantly with LoveVerse's free Love Calculator. Discover your compatibility score, love match, romantic compatibility, and relationship insights in seconds.",
    images: ["/og/love-percentage-calculator.jpg"],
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
      "max-video-preview": -1,
    },
  },
  other: {
    "theme-color": "#ec4899",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}