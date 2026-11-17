import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Birthday Compatibility Calculator by Zodiac Sign | LoveVerse",

  description:
    "Enter two birthdays to compare zodiac signs and explore an entertainment-only birthday compatibility reading, including romance and communication themes.",

  keywords: [
    "zodiac compatibility",
    "astrology compatibility",
    "birthday compatibility",
    "love match by birth date",
    "horoscope compatibility",
    "zodiac love calculator",
    "compatibility calculator",
    "zodiac signs compatibility",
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
    title: "Birthday Compatibility Calculator by Zodiac Sign | LoveVerse",
    description:
      "Compare two birthdays and zodiac signs with an entertainment-only compatibility reading.",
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
    title: "Birthday Compatibility Calculator by Zodiac Sign | LoveVerse",
    description:
      "Compare two birthdays and zodiac signs with an entertainment-only compatibility reading.",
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
