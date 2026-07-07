import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Free Relationship Compatibility Test | Couple Match Quiz | LoveVerse",

  description:
    "Take our free Relationship Compatibility Test and discover how compatible you and your partner are in just 3–5 minutes. Get instant insights into communication, trust, emotional connection, shared values, conflict resolution, and long-term relationship potential.",

  keywords: [
    "relationship compatibility test",
    "relationship compatibility quiz",
    "relationship compatibility calculator",
    "relationship match test",
    "couple compatibility quiz",
    "couple compatibility test",
    "compatibility test for couples",
    "relationship assessment",
    "relationship health check",
    "partner compatibility quiz",
    "partner compatibility test",
    "relationship quiz",
    "love compatibility test",
    "love compatibility quiz",
    "relationship score",
    "relationship evaluation",
    "relationship analysis",
    "relationship health assessment",
    "healthy relationship quiz",
    "relationship communication test",
    "relationship trust test",
    "relationship values test",
    "emotional connection quiz",
    "long term compatibility",
    "marriage compatibility quiz",
    "dating compatibility quiz",
    "couple relationship test",
    "relationship advice",
    "relationship tools",
    "free compatibility test",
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
      "https://myloveverse.com/love-tools/relationship-compatibility-test",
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
      "Free Relationship Compatibility Test | LoveVerse",

    description:
      "Discover how compatible you and your partner are with our free Relationship Compatibility Test. Get instant insights into trust, communication, emotional connection, and long-term relationship potential.",

    url:
      "https://myloveverse.com/love-tools/relationship-compatibility-test",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/relationship-compatibility-test.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Relationship Compatibility Test showing personalized couple compatibility results",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Free Relationship Compatibility Test | LoveVerse",

    description:
      "Take our free Relationship Compatibility Test and discover your compatibility score with instant personalized relationship insights.",

    images: ["/og/relationship-compatibility-test.jpg"],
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