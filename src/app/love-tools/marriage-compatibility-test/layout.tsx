import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Free Marriage Compatibility Test | Marriage Match Quiz | LoveVerse",

  description:
    "Take our free Marriage Compatibility Test and discover your relationship strengths in just 3–5 minutes. Get instant insights into communication, trust, shared values, emotional connection, and long-term marriage compatibility.",

  keywords: [
    "marriage compatibility test",
    "marriage compatibility quiz",
    "marriage match quiz",
    "marriage readiness test",
    "marriage readiness quiz",
    "relationship compatibility test",
    "relationship compatibility quiz",
    "marriage assessment",
    "marriage relationship test",
    "couple compatibility test",
    "relationship test for couples",
    "pre marriage quiz",
    "premarital compatibility test",
    "premarital relationship quiz",
    "marriage compatibility calculator",
    "relationship assessment",
    "relationship health check",
    "relationship communication test",
    "relationship trust test",
    "emotional connection quiz",
    "shared values quiz",
    "marriage goals quiz",
    "healthy relationship quiz",
    "relationship evaluation",
    "long term compatibility",
    "relationship advice",
    "love compatibility test",
    "relationship tools",
    "free marriage test",
    "online marriage quiz",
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
      "https://myloveverse.com/love-tools/marriage-compatibility-test",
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
      "Free Marriage Compatibility Test | LoveVerse",

    description:
      "Discover how compatible you and your partner are for marriage with our free Marriage Compatibility Test. Get instant insights into communication, trust, shared values, and long-term relationship potential.",

    url:
      "https://myloveverse.com/love-tools/marriage-compatibility-test",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/marriage-compatibility-test.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Marriage Compatibility Test showing personalized marriage compatibility results",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Free Marriage Compatibility Test | LoveVerse",

    description:
      "Take our free Marriage Compatibility Test and discover your compatibility for a healthy long-term relationship with instant personalized insights.",

    images: ["/og/marriage-compatibility-test.jpg"],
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