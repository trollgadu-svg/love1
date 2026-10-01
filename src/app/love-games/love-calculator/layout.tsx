import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title: "Love Calculator by Name | Free Love Percentage & Compatibility | LoveVerse",

  description:
    "Use the free LoveVerse love calculator by name to check your love percentage, compatibility score, and romantic match for two names. No signup required.",

  keywords: [
    "love calculator",
    "love calculator by name",
    "love percentage calculator",
    "love compatibility calculator",
    "love test",
    "love percentage",
    "love match by name",
    "romantic compatibility",
    "love score calculator",
  ],

  authors: [
    {
      name: "LoveVerse Editorial Team",
    },
  ],

  creator: "LoveVerse",

  publisher: "LoveVerse",

  applicationName: "LoveVerse | Love Calculator",

  category: "Relationship Tools",

  alternates: {
    canonical: "https://www.myloveverse.com/love-games/love-calculator",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  openGraph: {
    title: "Love Calculator by Name | Free Love Percentage & Compatibility | LoveVerse",
    description:
      "Use the free LoveVerse love calculator by name to check your love percentage, compatibility score, and romantic match for two names instantly — no signup required.",
    url: "https://www.myloveverse.com/love-games/love-calculator",
    siteName: "LoveVerse",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og/love-calculator.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Calculator showing love percentage meter and compatibility score for two names",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Love Calculator by Name | Free Love Percentage & Compatibility | LoveVerse",
    description:
      "Check your love percentage and compatibility score for any two names instantly. Free love calculator by name, no signup required.",
    images: ["/og/love-calculator.jpg"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}