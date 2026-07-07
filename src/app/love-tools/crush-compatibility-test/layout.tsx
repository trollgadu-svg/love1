import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Free Crush Compatibility Test | Love Match Quiz & Compatibility Score | LoveVerse",

  description:
    "Take our free Crush Compatibility Test and discover your love match score in 3–5 minutes. Get instant insights on chemistry, communication & connection!",

  keywords: [
    "crush compatibility test",
    "crush compatibility quiz",
    "crush quiz",
    "love compatibility quiz",
    "love match quiz",
    "crush match test",
    "are we compatible quiz",
    "compatibility with crush",
    "crush love test",
    "relationship compatibility quiz",
    "does my crush like me",
    "free compatibility test",
    "crush personality test",
    "love compatibility test",
    "relationship compatibility",
    "crush calculator",
    "compatibility score",
    "romantic compatibility",
    "relationship quiz",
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
      "https://myloveverse.com/love-tools/crush-compatibility-test",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title:
      "Free Crush Compatibility Test | LoveVerse",

    description:
      "Discover your compatibility score with your crush in just 3–5 minutes. Free quiz with instant relationship insights.",

    url:
      "https://myloveverse.com/love-tools/crush-compatibility-test",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/love-tools.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Crush Compatibility Test - Love Match Score",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Free Crush Compatibility Test | LoveVerse",

    description:
      "Take our free Crush Compatibility Test and discover your love match score with instant personalized insights.",

    images: ["/og/love-tools.jpg"],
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