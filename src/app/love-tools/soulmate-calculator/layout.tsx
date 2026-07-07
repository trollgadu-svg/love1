import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Free Soulmate Calculator | Discover Your Soulmate Match | LoveVerse",

  description:
    "Use our free Soulmate Calculator to discover your soulmate compatibility in just 3–5 minutes. Get instant insights into emotional connection, romantic chemistry, relationship potential, and long-term compatibility.",

  keywords: [
    "soulmate calculator",
    "free soulmate calculator",
    "soulmate test",
    "soulmate compatibility calculator",
    "soulmate compatibility test",
    "find your soulmate",
    "true soulmate test",
    "soulmate match calculator",
    "love soulmate calculator",
    "relationship soulmate calculator",
    "romantic soulmate quiz",
    "soulmate quiz",
    "love compatibility calculator",
    "relationship compatibility",
    "romantic compatibility",
    "true love calculator",
    "love match calculator",
    "relationship calculator",
    "soulmate finder",
    "destiny calculator",
    "soulmate prediction",
    "relationship chemistry",
    "love connection",
    "compatibility score",
    "romantic relationship test",
    "relationship assessment",
    "couple compatibility",
    "love quiz",
    "relationship advice",
    "love tools",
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
      "https://myloveverse.com/love-tools/soulmate-calculator",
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
      "Free Soulmate Calculator | LoveVerse",

    description:
      "Discover your soulmate compatibility with our free Soulmate Calculator. Get instant insights into emotional connection, romantic chemistry, and long-term relationship potential.",

    url:
      "https://myloveverse.com/love-tools/soulmate-calculator",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/soulmate-calculator.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Soulmate Calculator showing personalized soulmate compatibility results",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Free Soulmate Calculator | LoveVerse",

    description:
      "Take our free Soulmate Calculator and discover your compatibility with instant personalized relationship insights.",

    images: ["/og/soulmate-calculator.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function SoulmateCalculatorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}