import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title:
    "Compatibility Tests for Couples | Love & Relationship Quizzes | LoveVerse",

  description:
    "Take free compatibility tests for couples to explore love, communication, trust, emotional connection, and relationship compatibility with instant results.",

  keywords: [
    "compatibility tests for couples",
    "relationship compatibility test",
    "couple compatibility test",
    "love compatibility test",
    "compatibility quiz for couples",
    "relationship compatibility quiz",
    "romantic compatibility test",
    "couple compatibility assessment",
    "free relationship compatibility test",
    "online compatibility test",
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
      "https://www.myloveverse.com/love-tools/categories/compatibility-tests",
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
    title: "Compatibility Tests for Couples | Love & Relationship Quizzes | LoveVerse",

    description:
      "LoveVerse offers free compatibility tests for couples, covering love, communication, trust, and emotional connection with instant results.",

    url:
      "https://www.myloveverse.com/love-tools/categories/compatibility-tests",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/compatibility-tests.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Compatibility Tests for Couples — free love and relationship compatibility quizzes",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Compatibility Tests for Couples | LoveVerse",

    description:
      "Take free compatibility tests for couples to explore love, communication, trust, and relationship compatibility with instant results.",

    images: ["/og/compatibility-tests.jpg"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
