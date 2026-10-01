import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title:
    "Soulmate Initial Predictor | First Letter of My Soulmate & Initials Compatibility | LoveVerse",

  description:
    "Discover your soulmate's first initial with the free LoveVerse Soulmate Initial Predictor. Explore initials compatibility, romantic destiny insights, and playful soulmate prediction results in seconds.",

  keywords: [
    "soulmate initial predictor",
    "first letter of my soulmate",
    "soulmate initials generator",
    "soulmate initial generator",
    "initials compatibility calculator",
    "free soulmate prediction",
    "who is my soulmate",
    "future partner initial quiz",
    "soulmate prediction free",
    "soulmate finder free",
    "soulmate initial test",
    "soumate initials compatibility",
    "romantic destiny quiz",
    "love prediction quiz",
    "future soulmate test",
    "soulmate name predictor",
    "future partner quiz",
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
      "https://www.myloveverse.com/love-tools/soulmate-initial-predictor",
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
      "Soulmate Initial Predictor | First Letter of My Soulmate & Initials Compatibility | LoveVerse",

    description:
      "Discover your soulmate's first initial with the free LoveVerse Soulmate Initial Predictor. Explore initials compatibility, romantic destiny insights, and playful soulmate prediction results in seconds.",

    url:
      "https://www.myloveverse.com/love-tools/soulmate-initial-predictor",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/soulmate-initial-predictor.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Soulmate Initial Predictor showing personalized soulmate initial results",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Soulmate Initial Predictor | First Letter of My Soulmate & Initials Compatibility | LoveVerse",

    description:
      "Discover your soulmate's first initial with the free LoveVerse Soulmate Initial Predictor. Explore initials compatibility, romantic destiny insights, and playful soulmate predictions.",

    images: ["/og/soulmate-initial-predictor.jpg"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
