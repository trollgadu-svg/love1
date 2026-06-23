import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Soulmate Initial Predictor – Free Future Partner Initial Test Online | LoveVerse",
  description:
    "Discover your predicted soulmate's first initial with LoveVerse's free Soulmate Initial Predictor. Take the fun soulmate name predictor quiz, get personality insights, archetype analysis, cosmic compatibility score, and a personalized destiny reading. Reveal your future love initial instantly!",
  keywords: [
    "soulmate initial predictor",
    "soulmate name predictor",
    "future partner initial test",
    "soulmate initial test",
    "soulmate initial quiz",
    "future love predictor",
    "soulmate calculator",
    "soulmate quiz",
    "love prediction test",
    "romantic destiny quiz",
    "future relationship predictor",
    "who is my soulmate",
    "future partner test",
    "soulmate predictions",
    "initial soulmate finder",
    "free soulmate initial test",
  ],
  openGraph: {
    title: "Soulmate Initial Predictor – Free Future Partner Initial Test Online",
    description:
      "Discover your predicted soulmate's first initial with LoveVerse's free Soulmate Initial Predictor. Take the fun soulmate name predictor quiz, get personality insights, archetype analysis, cosmic compatibility score, and a personalized destiny reading.",
    url: "https://myloveverse.com/love-tools/soulmate-initial-predictor",
    type: "website",
    siteName: "LoveVerse",
    images: [
      {
        url: "/og/love-tools.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Soulmate Initial Predictor - Future Partner Initial Test",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Soulmate Initial Predictor – Free Future Partner Initial Test Online",
    description:
      "Discover your predicted soulmate's first initial with LoveVerse's free Soulmate Initial Predictor. Take the fun soulmate name predictor quiz and get a personalized destiny reading.",
    images: ["/og/love-tools.jpg"],
  },
  alternates: {
    canonical: "https://myloveverse.com/love-tools/soulmate-initial-predictor",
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
};

export default function SoulmateInitialPredictorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}