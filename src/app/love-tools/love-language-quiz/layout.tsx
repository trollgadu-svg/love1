const pageUrl = "/love-tools/love-language-quiz";

import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: "Love Language Quiz (Free) - Discover Your 5 Love Languages | LoveVerse",

  description:
    "Take the free LoveVerse Love Language Quiz to discover your primary and secondary love languages. Get instant results in 3–5 minutes with personalized relationship insights based on the 5 Love Languages.",

  keywords: [
    "love language quiz",
    "love language test",
    "free love language quiz",
    "what is my love language",
    "discover your love language",
    "5 love languages quiz",
    "five love languages test",
    "relationship love language test",
    "couples love language quiz",
    "romantic love language test",
    "love language compatibility",
    "words of affirmation",
    "acts of service",
    "receiving gifts",
    "quality time",
    "physical touch",
    "relationship communication",
    "relationship quiz",
    "relationship tools",
    "relationship advice",
  ],

  alternates: { canonical: pageUrl,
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

  category: "Relationships",

  applicationName: "LoveVerse",

  creator: "LoveVerse",

  publisher: "LoveVerse",

  authors: [
    {
      name: "LoveVerse Editorial Team",
      url: "https://myloveverse.com",
    },
  ],

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://myloveverse.com/love-tools/love-language-quiz",
    siteName: "LoveVerse",

    title: "Love Language Quiz (Free) | Discover Your 5 Love Languages",

    description:
      "Discover whether your love language is Words of Affirmation, Acts of Service, Receiving Gifts, Quality Time, or Physical Touch. Free quiz with instant personalized results.",

    images: [
      {
        url: "/og/love-language-quiz.jpg",
        width: 1200,
        height: 630,
        alt: "Love Language Quiz - Discover Your Primary Love Language",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Love Language Quiz (Free) | LoveVerse",

    description:
      "Discover your primary love language in just 3–5 minutes with our free Love Language Quiz.",

    images: ["/og/love-language-quiz.jpg"],

    creator: "@LoveVerse",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },

  other: {
    "theme-color": "#ec4899",
    "color-scheme": "dark light",
  },
};

export default function LoveLanguageQuizLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}