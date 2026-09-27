import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title:
    "Relationship Compatibility Test & Couple Compatibility Quiz (Free) | LoveVerse",

  description:"Take our free Relationship Compatibility Test to discover your compatibility score, trust, communication, emotional connection, and long-term relationship potential.",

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
    "compatibility test online",
"relationship compatibility checker",
"couple relationship compatibility",
"compatibility assessment",
"relationship compatibility questionnaire",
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
      "https://www.myloveverse.com/love-tools/relationship-compatibility-test",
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
      "https://www.myloveverse.com/love-tools/relationship-compatibility-test",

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

    title: "Free Relationship Compatibility Test | Couple Match Quiz | LoveVerse",

    description:
      "Take our free Relationship Compatibility Test and discover your compatibility score with instant personalized relationship insights.",

    images: ["/og/relationship-compatibility-test.jpg"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
