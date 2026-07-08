import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Free Compatibility Tests for Couples — Love, Relationship & Soulmate Quizzes | LoveVerse",

  description:
    "Take the best free compatibility tests for couples. Discover relationship, crush, soulmate, marriage, zodiac, and love compatibility quizzes with instant personalized insights, expert guidance, and actionable relationship advice from LoveVerse.",

  keywords: [
    "compatibility tests for couples",
    "free relationship compatibility test",
    "love compatibility quiz",
    "couple compatibility assessment",
    "marriage compatibility test",
    "crush compatibility test",
    "soulmate calculator",
    "zodiac compatibility calculator",
    "love percentage calculator",
    "relationship readiness test",
    "attachment style test",
    "green flag test",
    "red flag test",
    "toxic relationship test",
    "love bombing test",
    "love language quiz",
    "relationship health quiz",
    "online relationship quiz",
    "dating compatibility quiz",
    "romantic compatibility assessment",
    "partner alignment test",
    "couple alignment quiz",
    "relationship evaluation tool",
    "free couple assessment",
    "love compatibility test online",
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
      "https://myloveverse.com/love-tools/categories/compatibility-tests",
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
      "Free Compatibility Tests for Couples — Love, Relationship & Soulmate Quizzes | LoveVerse",

    description:
      "Take the best free compatibility tests for couples. Discover relationship, crush, soulmate, marriage, zodiac, and love compatibility quizzes with instant personalized insights and expert relationship guidance.",

    url:
      "https://myloveverse.com/love-tools/categories/compatibility-tests",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/compatibility-tests.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Compatibility Tests Hub — Free relationship, love, soulmate, and marriage compatibility quizzes for couples",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Free Compatibility Tests for Couples | LoveVerse",

    description:
      "Take the best free relationship, love, soulmate, marriage, and compatibility quizzes with instant personalized results and expert relationship guidance.",

    images: ["/og/compatibility-tests.jpg"],
  },

  other: {
    "theme-color": "#7c3aed",
  },
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}