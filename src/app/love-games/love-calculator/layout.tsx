import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Love Calculator | Free Love Percentage Calculator by Name | LoveVerse",

  description:
    "Calculate your love percentage instantly with the free LoveVerse Love Calculator. Check compatibility by name, get your love score, and share your results in seconds.",

  keywords: [
    "love calculator",
    "free love calculator",
    "love percentage calculator",
    "love calculator online",
    "love compatibility calculator",
    "love compatibility test",
    "love match calculator",
    "love percentage test",
    "love calculator by name",
    "name love calculator",
    "online love calculator",
    "true love calculator",
    "relationship compatibility calculator",
    "relationship compatibility test",
    "relationship match calculator",
    "couple compatibility calculator",
    "couple compatibility test",
    "romantic compatibility",
    "relationship test",
    "love test",
    "love score calculator",
    "love score",
    "compatibility calculator",
    "compatibility test",
    "crush compatibility",
    "soulmate calculator",
    "romance calculator",
    "relationship calculator",
    "love meter",
    "couple love test",
  ],

  authors: [
    {
      name: "LoveVerse Editorial Team",
    },
  ],

  creator: "LoveVerse",

  publisher: "LoveVerse",

  applicationName: "LoveVerse",

  category: "Relationship Tools",

  alternates: {
    canonical:
      "https://myloveverse.com/love-games/love-calculator",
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
    title:
      "Love Calculator by Name | Free Compatibility Test | LoveVerse",

    description:
      "Calculate your love percentage instantly and discover your compatibility score, soulmate match, and romantic chemistry with the LoveVerse Love Calculator.",

    url:
      "https://myloveverse.com/love-games/love-calculator",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/love-calculator.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Calculator showing love percentage and compatibility results",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Love Calculator by Name | Free Compatibility Test | LoveVerse",

    description:
      "Check your love percentage, relationship compatibility, and soulmate match instantly with the free LoveVerse Love Calculator.",

    images: ["/og/love-calculator.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function LoveCalculatorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}