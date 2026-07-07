import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Free Soulmate Initial Predictor | Future Partner Initial Quiz | LoveVerse",

  description:
    "Take our free Soulmate Initial Predictor and discover your future partner's predicted first initial in just 3–5 minutes. Enjoy fun personality insights, romantic archetypes, compatibility themes, and personalized relationship guidance.",

  keywords: [
    "soulmate initial predictor",
    "free soulmate initial predictor",
    "soulmate initial test",
    "future partner initial quiz",
    "future partner initial test",
    "soulmate name predictor",
    "future love predictor",
    "soulmate quiz",
    "who is my soulmate",
    "future partner quiz",
    "romantic destiny quiz",
    "future relationship predictor",
    "love prediction quiz",
    "relationship prediction",
    "love destiny quiz",
    "future soulmate test",
    "initial soulmate finder",
    "love compatibility quiz",
    "relationship compatibility",
    "romantic compatibility",
    "relationship quiz",
    "love calculator",
    "soulmate calculator",
    "future partner personality",
    "relationship personality quiz",
    "online soulmate quiz",
    "relationship advice",
    "love tools",
    "fun relationship quiz",
    "future love quiz",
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
      "https://myloveverse.com/love-tools/soulmate-initial-predictor",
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
      "Free Soulmate Initial Predictor | LoveVerse",

    description:
      "Discover your future partner's predicted first initial with our fun Soulmate Initial Predictor. Get instant personality insights, romantic archetypes, and compatibility guidance.",

    url:
      "https://myloveverse.com/love-tools/soulmate-initial-predictor",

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

    title:
      "Free Soulmate Initial Predictor | LoveVerse",

    description:
      "Discover your future partner's predicted first initial with our fun Soulmate Initial Predictor and receive instant personalized relationship insights.",

    images: ["/og/soulmate-initial-predictor.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function SoulmateInitialPredictorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}