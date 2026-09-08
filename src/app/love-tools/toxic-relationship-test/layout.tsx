import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title:
    "Free Toxic Relationship Test | Is Your Relationship Healthy? | LoveVerse",

  description:
    "Take LoveVerse's free Toxic Relationship Test to reflect on unhealthy relationship patterns, emotional manipulation, controlling behaviors, communication issues, and relationship red flags. A self-reflection exercise, not a diagnostic tool.",

  keywords: [
    "toxic relationship test",
    "toxic relationship quiz",
    "am i in a toxic relationship",
    "relationship toxicity test",
    "healthy vs toxic relationship",
    "relationship health assessment",
    "relationship health test",
    "relationship warning signs",
    "relationship red flags",
    "toxic partner signs",
    "controlling relationship signs",
    "emotional abuse quiz",
    "gaslighting test",
    "love bombing signs",
    "relationship assessment",
    "relationship evaluation",
    "toxic partner test",
    "relationship score",
    "emotional manipulation",
    "healthy relationship quiz",
    "am i being toxic in my relationship",
    "relationship safety",
    "relationship self assessment",
    "relationship behavior test",
    "healthy relationship signs",
    "relationship check",
    "partner behavior quiz",
    "emotional safety in relationships",
    "relationship counselling guide",
    "relationship advice",
  ],

  authors: [
    {
      name: "LoveVerse Editorial Team",
    },
  ],

  creator: "LoveVerse",

  publisher: "LoveVerse",

  category: "Relationship Tools",

  alternates: {
    canonical:
      "https://www.myloveverse.com/love-tools/toxic-relationship-test",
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
      "Free Toxic Relationship Test | LoveVerse",

    description:
      "Take our free Toxic Relationship Test to discover unhealthy relationship patterns, emotional manipulation, communication issues, and personalized relationship insights.",

    url:
      "https://www.myloveverse.com/love-tools/toxic-relationship-test",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/toxic-relationship-test.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Toxic Relationship Test showing relationship health analysis",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Free Toxic Relationship Test | Is Your Relationship Healthy? | LoveVerse",

    description:
      "Take our free Toxic Relationship Test and receive instant personalized insights into your relationship health and warning signs.",

    images: ["/og/toxic-relationship-test.jpg"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
