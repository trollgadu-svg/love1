import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Free Relationship Readiness Test | Am I Ready for Love? | LoveVerse",

  description:
    "Take our free Relationship Readiness Test and discover if you're truly ready for a committed relationship in just 3–5 minutes. Get instant insights into emotional availability, self-awareness, communication, commitment, and long-term relationship readiness.",

  keywords: [
    "relationship readiness test",
    "relationship readiness quiz",
    "am i ready for a relationship quiz",
    "am i ready for love",
    "ready for love quiz",
    "dating readiness test",
    "dating readiness quiz",
    "emotional availability test",
    "emotional readiness quiz",
    "relationship self assessment",
    "relationship assessment",
    "relationship maturity test",
    "relationship commitment test",
    "commitment readiness test",
    "healthy relationship quiz",
    "relationship goals quiz",
    "relationship mindset",
    "love readiness assessment",
    "relationship compatibility",
    "self awareness quiz",
    "relationship health check",
    "relationship personality test",
    "relationship advice",
    "relationship tools",
    "free relationship quiz",
    "online relationship test",
    "romantic readiness test",
    "love mindset quiz",
    "relationship confidence test",
    "relationship evaluation",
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
      "https://myloveverse.com/love-tools/relationship-readiness-test",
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
      "Free Relationship Readiness Test | LoveVerse",

    description:
      "Discover if you're ready for a committed relationship with our free Relationship Readiness Test. Get instant insights into emotional readiness, communication, commitment, and long-term relationship success.",

    url:
      "https://myloveverse.com/love-tools/relationship-readiness-test",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/relationship-readiness-test.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Relationship Readiness Test showing personalized relationship readiness results",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Free Relationship Readiness Test | LoveVerse",

    description:
      "Take our free Relationship Readiness Test and discover your readiness for a healthy, committed relationship with instant personalized insights.",

    images: ["/og/relationship-readiness-test.jpg"],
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