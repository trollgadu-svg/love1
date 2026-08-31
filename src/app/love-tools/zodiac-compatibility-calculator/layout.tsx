import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zodiac Compatibility Calculator by Birth Date | LoveVerse",

  description:
    "Use our free zodiac compatibility calculator by birth date to discover your zodiac love match. Compare romance, trust, communication, passion, and marriage compatibility instantly.",

  keywords: [
    "zodiac compatibility calculator",
    "zodiac compatibility calculator by birth date",
    "zodiac love calculator",
    "astrology compatibility calculator",
    "zodiac compatibility",
    "love compatibility by zodiac sign",
    "zodiac soulmate calculator",
    "birth date compatibility calculator",
    "star sign compatibility",
    "relationship compatibility zodiac",
    "sun sign compatibility",
    "moon sign compatibility",
    "rising sign compatibility",
    "zodiac match calculator",
    "zodiac love match",
    "zodiac relationship compatibility",
    "free zodiac compatibility",
    "compatible zodiac signs",
    "astrological compatibility",
    "zodiac love compatibility",
  ],

  alternates: {
    canonical:
      "https://www.myloveverse.com/love-tools/zodiac-compatibility-calculator",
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

  authors: [
    {
      name: "LoveVerse Editorial Team",
    },
  ],

  creator: "LoveVerse",
  publisher: "LoveVerse",

  category: "Relationships",

  openGraph: {
    title: "Zodiac Compatibility Calculator by Birth Date | LoveVerse",
    description:
      "Use our free zodiac compatibility calculator by birth date to discover your zodiac love match. Compare romance, trust, communication, passion, and marriage compatibility instantly.",
    url:
      "https://www.myloveverse.com/love-tools/zodiac-compatibility-calculator",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/zodiac-compatibility.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Zodiac Compatibility Calculator showing personalized love compatibility results",
      },
    ],
  },

  
    twitter: {
      card: "summary_large_image",
      title: "Zodiac Compatibility Calculator by Birth Date | LoveVerse",
      description: "Use our free zodiac compatibility calculator by birth date to discover your zodiac love match. Compare romance, trust, communication, passion, and marriage compatibility instantly.",
      images: ["/og/love-tools.jpg"],
    },
};

export default function ZodiacCompatibilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}