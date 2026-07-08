import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Free Crush Compatibility Test | Love Match Quiz & Compatibility Score | LoveVerse",

  description:
    "Take our free Crush Compatibility Test and discover your compatibility score in just 3–5 minutes. Get instant insights into chemistry, communication, emotional connection, and relationship compatibility.",

  keywords: [
    "crush compatibility test",
    "crush compatibility quiz",
    "crush quiz",
    "love compatibility quiz",
    "love compatibility test",
    "love match quiz",
    "crush match test",
    "are we compatible quiz",
    "compatibility with crush",
    "crush love test",
    "does my crush like me",
    "relationship compatibility quiz",
    "relationship compatibility test",
    "romantic compatibility",
    "compatibility score",
    "crush calculator",
    "relationship quiz",
    "online compatibility test",
    "relationship assessment",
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
      "https://myloveverse.com/love-tools/crush-compatibility-test",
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
      "Free Crush Compatibility Test | LoveVerse",

    description:
      "Take our free Crush Compatibility Test to explore your chemistry, communication, and relationship compatibility with instant personalized insights.",

    url:
      "https://myloveverse.com/love-tools/crush-compatibility-test",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/crush-compatibility-test.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Crush Compatibility Test with personalized compatibility results",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Free Crush Compatibility Test | LoveVerse",

    description:
      "Discover your compatibility with your crush through our free quiz. Get instant relationship insights and personalized results.",

    images: ["/og/crush-compatibility-test.jpg"],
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