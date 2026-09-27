import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zodiac & Astrology Compatibility Calculator | LoveVerse",

  description:
    "Free zodiac compatibility calculator by birth date — also works as an astrology compatibility calculator or horoscope compatibility calculator. Compare romance, trust, communication, passion, and marriage compatibility for any birthday compatibility test.",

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
    title: "Zodiac & Astrology Compatibility Calculator | LoveVerse",
    description:
      "Free zodiac compatibility calculator by birth date — also works as an astrology compatibility calculator or horoscope compatibility calculator. Compare romance, trust, communication, passion, and marriage compatibility for any birthday compatibility test.",
    url:
      "https://www.myloveverse.com/love-tools/zodiac-compatibility-calculator",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/zodiac-compatibility.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Zodiac Compatibility Calculator by Birth Date",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Zodiac & Astrology Compatibility Calculator | LoveVerse",
    description:
      "Free zodiac compatibility calculator by birth date — also works as an astrology compatibility calculator or horoscope compatibility calculator. Compare romance, trust, communication, passion, and marriage compatibility for any birthday compatibility test.",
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