import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title:
    "Compatibility Test for Couples | Free Relationship Compatibility Test & Partner Quiz | LoveVerse",

  description:
    "Take our free compatibility test for couples and relationship compatibility test to check your connection, trust, communication, emotional compatibility, and long-term relationship potential.",

  keywords: [
    "compatibility test",
    "relationship compatibility test",
    "compatibility test for couples",
    "couple compatibility test",
    "partner compatibility test",
    "dating compatibility test",
    "free compatibility test for couples",
    "couples compatibility test",
    "compatibility tests",
    "relationship compatibility quiz",
    "compatibility test online",
    "love compatibility test",
    "free relationship compatibility test",
    "compatibility test for couples free",
    "marriage compatibility test",
    "partner compatibility quiz",
    "couple compatibility quiz",
    "relationship test",
    "relationship compatibility checker",
    "compatibility questionnaire for couples",
    "love compatibility quiz",
    "compatibility assessment for romantic partners",
    "free online relationship compatibility test",
    "relationship assessment",
    "compatibility test questions for couples"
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
      "Compatibility Test for Couples | Free Relationship Compatibility Test | LoveVerse",

    description:
      "Discover your compatibility score with our free compatibility test for couples and relationship compatibility test. Explore trust, communication, emotional connection, and long-term potential.",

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

    title: "Compatibility Test for Couples | Free Relationship Compatibility Test | LoveVerse",

    description:
      "Take our free compatibility test for couples and relationship compatibility test to get instant insight into your trust, communication, and long-term compatibility.",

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
