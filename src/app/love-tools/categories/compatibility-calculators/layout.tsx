import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Free Compatibility Calculators | Love, Relationship & Soulmate Tools | LoveVerse",

  description:
    "Explore the best free compatibility calculators from LoveVerse. Calculate love percentage, relationship compatibility, soulmate matches, zodiac compatibility, marriage compatibility, and more with instant personalized insights.",

  keywords: [
    "compatibility calculators",
    "compatibility calculator",
    "love calculator",
    "love percentage calculator",
    "love compatibility calculator",
    "relationship calculator",
    "relationship compatibility calculator",
    "relationship compatibility test",
    "love match calculator",
    "love match test",
    "soulmate calculator",
    "soulmate compatibility calculator",
    "marriage compatibility calculator",
    "zodiac compatibility calculator",
    "birth date compatibility calculator",
    "couple compatibility calculator",
    "romantic compatibility calculator",
    "compatibility score calculator",
    "online love calculator",
    "free love calculator",
    "relationship tools",
    "love tools",
    "romantic compatibility",
    "couple compatibility",
    "love compatibility test",
    "relationship assessment",
    "online compatibility calculator",
    "dating compatibility calculator",
    "true love calculator",
    "love meter calculator",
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
      "https://myloveverse.com/love-tools/categories/compatibility-calculators",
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
      "Free Compatibility Calculators | LoveVerse",

    description:
      "Discover free love, soulmate, marriage, zodiac, and relationship compatibility calculators with instant personalized insights.",

    url:
      "https://myloveverse.com/love-tools/categories/compatibility-calculators",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/compatibility-calculators.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Compatibility Calculators Hub featuring love, relationship, soulmate, and zodiac calculators",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Free Compatibility Calculators | LoveVerse",

    description:
      "Explore free love, relationship, soulmate, marriage, and zodiac compatibility calculators with instant personalized results.",

    images: ["/og/compatibility-calculators.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}