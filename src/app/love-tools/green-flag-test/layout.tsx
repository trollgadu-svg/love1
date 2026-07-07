import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Free Green Flag Test | Discover Healthy Relationship Signs | LoveVerse",

  description:
    "Take our free Green Flag Test to discover healthy relationship signs in just 3–5 minutes. Get instant insights into trust, communication, emotional safety, respect, and long-term relationship compatibility.",

  keywords: [
    "green flag test",
    "green flag relationship quiz",
    "relationship green flags",
    "green flags in relationships",
    "healthy relationship quiz",
    "healthy relationship test",
    "healthy relationship signs",
    "relationship assessment",
    "relationship health check",
    "relationship strengths test",
    "good relationship quiz",
    "relationship trust test",
    "communication in relationships",
    "relationship compatibility",
    "emotional safety",
    "healthy relationship habits",
    "respect in relationships",
    "relationship communication",
    "trust in relationships",
    "healthy dating quiz",
    "healthy couple quiz",
    "relationship advice",
    "healthy relationship checklist",
    "relationship self assessment",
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
      "https://myloveverse.com/love-tools/green-flag-test",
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
      "Free Green Flag Test | LoveVerse",

    description:
      "Discover healthy relationship signs with our free Green Flag Test. Get instant insights into trust, communication, respect, and emotional safety.",

    url:
      "https://myloveverse.com/love-tools/green-flag-test",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/green-flag-test.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Green Flag Test showing healthy relationship assessment results",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Free Green Flag Test | LoveVerse",

    description:
      "Take our free Green Flag Test and discover healthy relationship strengths with instant personalized insights.",

    images: ["/og/green-flag-test.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function GreenFlagTestLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}