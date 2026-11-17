import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title: "Marriage Compatibility Test: 30 Questions | LoveVerse",

  description:
    "Take a free 30-question marriage compatibility test about communication, trust, finances, family values and future plans. Compare results and discuss them together.",

  keywords: [
    "marriage compatibility test",
    "free marriage compatibility test",
    "compatibility test for marriage",
    "marriage compatibility",
    "marriage compatibility quiz",
    "free love compatibility test",
    "relationship compatibility test",
    "couples compatibility test questions",
    "couple compatibility test",
    "marriage match test",
    "marital compatibility test",
    "compatibility test for couples",
    "relationship readiness test",
    "marriage readiness test",
    "premarital compatibility test",
    "free compatibility test for couples",
    "love compatibility test",
    "couples compatibility questions",
    "marriage assessment",
    "relationship advice",
    "marriage relationship test",
    "healthy relationship quiz",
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
      "https://www.myloveverse.com/love-tools/marriage-compatibility-test",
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
    title: "Marriage Compatibility Test: 30 Questions | LoveVerse",

    description:
      "Explore communication, trust, money, family values and future plans with a free 30-question couples quiz.",

    url:
      "https://www.myloveverse.com/love-tools/marriage-compatibility-test",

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

    title: "Marriage Compatibility Test: 30 Questions | LoveVerse",

    description:
      "Discuss trust, finances, values and future goals with a free 30-question marriage compatibility quiz.",

    images: ["/og/marriage-compatibility-test.jpg"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
