import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Soulmate Calculator - Discover Your Soulmate Match Online | LoveVerse",

  description:
    "Use the LoveVerse Soulmate Calculator to discover soulmate compatibility, emotional connection, relationship potential, romantic chemistry, and cosmic love insights.",

  keywords: [
    "soulmate calculator",
    "soulmate test",
    "soulmate compatibility calculator",
    "find your soulmate",
    "true soulmate test",
    "soulmate match calculator",
    "relationship soulmate calculator",
    "love soulmate calculator",
    "soulmate compatibility test",
    "romantic soulmate quiz",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/love-tools/soulmate-calculator",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Soulmate Calculator | LoveVerse",
    description:
      "Discover your soulmate compatibility, emotional connection, and cosmic love insights.",
    url:
      "https://myloveverse.com/love-tools/soulmate-calculator",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/soulmate-calculator.jpg",
        width: 1200,
        height: 630,
        alt: "Soulmate Calculator",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Soulmate Calculator | LoveVerse",
    description:
      "Calculate soulmate compatibility and discover your cosmic love match.",
    images: ["/og/soulmate-calculator.jpg"],
  },
};

export default function SoulmateCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}