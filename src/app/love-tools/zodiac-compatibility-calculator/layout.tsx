import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Zodiac Compatibility Calculator - Check Love Match & Astrology Compatibility | LoveVerse",

  description:
    "Calculate zodiac compatibility using birth dates, sun signs, moon signs, and rising signs. Discover love compatibility, soulmate matches, marriage potential, trust, communication, and romance insights.",

  keywords: [
    "zodiac compatibility calculator",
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
    "astrology love calculator",
    "marriage compatibility calculator",
    "zodiac match calculator",
    "love horoscope calculator",
    "best zodiac matches",
    "zodiac signs compatibility",
    "romantic zodiac compatibility",
    "couple zodiac compatibility",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/love-tools/zodiac-compatibility-calculator",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Zodiac Compatibility Calculator | LoveVerse",
    description:
      "Discover your cosmic love match using zodiac signs, moon signs, and rising signs.",
    url:
      "https://myloveverse.com/love-tools/zodiac-compatibility-calculator",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/zodiac-compatibility.jpg",
        width: 1200,
        height: 630,
        alt: "Zodiac Compatibility Calculator",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Zodiac Compatibility Calculator | LoveVerse",
    description:
      "Calculate zodiac love compatibility and discover your soulmate match.",
    images: ["/og/zodiac-compatibility.jpg"],
  },
};

export default function ZodiacCompatibilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}