import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Free Flirting Style Quiz | Discover Your Flirting Personality | LoveVerse",

  description:
    "Take our free Flirting Style Quiz and discover your unique flirting personality in just 3–5 minutes. Get instant insights into your communication style, attraction patterns, romantic strengths, and relationship compatibility.",

  keywords: [
    "flirting style quiz",
    "flirting personality test",
    "free flirting quiz",
    "what is my flirting style",
    "flirting assessment",
    "flirting archetype",
    "flirting personality",
    "dating style quiz",
    "attraction style test",
    "love personality test",
    "romantic personality test",
    "communication style quiz",
    "relationship assessment",
    "relationship personality test",
    "dating personality",
    "romantic communication",
    "relationship compatibility",
    "charmer personality",
    "playful flirting style",
    "romantic flirting style",
    "intellectual flirting style",
    "mysterious flirting style",
    "gentle flirting style",
    "online flirting quiz",
    "flirting habits",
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
      "https://myloveverse.com/love-tools/flirting-style-quiz",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title:
      "Free Flirting Style Quiz | LoveVerse",

    description:
      "Discover your flirting personality in just 3–5 minutes. Take our free quiz and receive instant personalized relationship insights.",

    url:
      "https://myloveverse.com/love-tools/flirting-style-quiz",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/love-tools.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Flirting Style Quiz showing personalized flirting personality results",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Free Flirting Style Quiz | LoveVerse",

    description:
      "Take our free Flirting Style Quiz and discover your flirting personality with instant personalized insights.",

    images: ["/og/love-tools.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function FlirtingStyleQuizLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}