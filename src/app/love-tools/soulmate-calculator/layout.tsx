import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title:
    "Free Soulmate Calculator | Soulmate Test & True Love Compatibility | LoveVerse",

  description:
    "Use our free soulmate calculator to check soulmate compatibility, true love potential, and relationship chemistry. Explore your soulmate match, free soulmate test, and compatibility score in seconds.",

  keywords: [
    "soulmate calculator",
    "soul mate calculator",
    "free soulmate calculator",
    "soulmate calculator free",
    "soulmate test",
    "free soulmate test",
    "soulmate compatibility calculator",
    "soulmate compatibility test",
    "soulmate match calculator",
    "true love calculator soulmate",
    "soulmate probability calculator",
    "soulmate meeting calculator",
    "find your soulmate",
    "soulmate finder",
    "true love calculator",
    "love calculator soulmate",
    "relationship soulmate calculator",
    "romantic compatibility",
    "love compatibility calculator",
    "relationship compatibility",
    "love match calculator",
    "relationship chemistry",
    "couple compatibility",
    "destiny calculator",
    "soulmate prediction",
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
      "https://www.myloveverse.com/love-tools/soulmate-calculator",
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
      "Check your soulmate compatibility, true love potential, and relationship chemistry with our free soulmate calculator and soulmate test.",

    url:
      "https://www.myloveverse.com/love-tools/soulmate-calculator",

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

    title: "Free Soulmate Calculator | Soulmate Test & True Love Compatibility | LoveVerse",

    description:
      "Try the LoveVerse soulmate calculator to check soulmate compatibility, true love potential, and relationship chemistry in seconds.",

    images: ["/og/soulmate-calculator.jpg"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
