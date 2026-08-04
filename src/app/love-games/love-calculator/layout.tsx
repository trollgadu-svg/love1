import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title:
    "Love Calculator | Free Love Percentage Calculator by Name | LoveVerse",

  description:
    "Calculate your love percentage instantly with the free LoveVerse Love Calculator. Enter two names to reveal compatibility score, love meter reading, and romantic chemistry. Free · Privacy First · No Signup",

  keywords: [
    "love calculator",
    "free love calculator",
    "love calculator by name",
    "love percentage calculator",
    "love compatibility calculator",
    "love test",
    "love match calculator",
    "online love calculator",
    "romance calculator",
    "love meter",
    "love percentage",
    "love score",
    "compatibility test",
    "relationship calculator",
    "couple compatibility",
    "romantic compatibility",
    "soulmate calculator",
    "name love calculator",
    "love score calculator",
    "compatibility calculator",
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
    title: "Love Calculator by Name | Free Love Percentage & Compatibility Test | LoveVerse",
    description:
      "Calculate love percentage for any two names. Discover your compatibility score, romantic chemistry, soulmate match, and love meter reading — all free, no signup, privacy first.",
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
    title: "Love Calculator by Name | Free Love Percentage Calculator Online | LoveVerse",
    description:
      "Check your love percentage, relationship compatibility, and soulmate match instantly. Free love calculator by name. Results in seconds.",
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