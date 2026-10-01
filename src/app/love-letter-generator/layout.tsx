import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Love Letter Generator | Free AI Love Letter Writer & Love Letter Maker Online | LoveVerse",
  description:
    "Create a free love letter generator result in seconds. Write romantic love letters for your boyfriend, girlfriend, husband, wife, crush, or soulmate with our AI love letter writer and love letter maker online.",
  keywords: [
    "love letter generator",
    "ai love letter generator",
    "love letter maker online",
    "love letter writer",
    "love letter generator free",
    "love letters generator",
    "ai generated love letter",
    "love letter creator",
    "make a love letter",
    "write love letter for me",
    "romantic letter writer",
    "text love letter",
    "love letter for boyfriend",
    "love letter for girlfriend",
    "love letter writing",
  ],
  authors: [{ name: "LoveVerse" }],
  category: "Relationships",
  creator: "LoveVerse",
  publisher: "LoveVerse",
  metadataBase: new URL("https://www.myloveverse.com"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://www.myloveverse.com/love-letter-generator",
  },
  openGraph: {
    title: "Love Letter Generator | Free AI Love Letter Writer & Love Letter Maker Online | LoveVerse",
    description:
      "Generate romantic love letters with our AI love letter generator. Use the free love letter writer and love letter maker online to create heartfelt messages for any special moment.",
    type: "website",
    locale: "en_US",
    url: "https://www.myloveverse.com/love-letter-generator",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://www.myloveverse.com/og/love-letter-generator.webp",
        width: 1200,
        height: 630,
        alt: "AI Love Letter Generator - Create Beautiful Romantic Letters Instantly",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Love Letter Generator | Free AI Love Letter Writer & Love Letter Maker Online | LoveVerse",
    description:
      "Try the free AI love letter generator to write romantic, heartfelt love letters for your partner in seconds.",
    images: ["https://www.myloveverse.com/og/love-letter-generator.webp"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
