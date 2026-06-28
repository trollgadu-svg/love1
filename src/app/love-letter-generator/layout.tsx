import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Love Letter Generator – Free Romantic Letter Writer for Every Relationship | LoveVerse",
  description:
    "Create heartfelt AI love letters for your girlfriend, boyfriend, wife, husband, crush, soulmate or long-distance partner. Free, personalized, romantic, emotional and beautifully written in seconds.",
  authors: [{ name: "LoveVerse" }],
  category: "Relationships",
  creator: "LoveVerse",
  publisher: "LoveVerse",
  metadataBase: new URL("https://myloveverse.com"),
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
    canonical: "https://myloveverse.com/love-letter-generator",
  },
  openGraph: {
    title: "AI Love Letter Generator – Free Romantic Letter for Girlfriend, Boyfriend & More | LoveVerse",
    description:
      "Create heartfelt AI love letters for your girlfriend, boyfriend, wife, husband, crush, soulmate or long-distance partner. Free, personalized, romantic, emotional and beautifully written in seconds.",
    type: "website",
    locale: "en_US",
    url: "https://myloveverse.com/love-letter-generator",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://myloveverse.com/og/love-letter-generator.webp",
        width: 1200,
        height: 630,
        alt: "AI Love Letter Generator - Create Beautiful Romantic Letters Instantly",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Love Letter Generator – Free Romantic Letter for Every Relationship | LoveVerse",
    description:
      "Create heartfelt AI love letters for your girlfriend, boyfriend, wife, husband, crush, soulmate or long-distance partner. Free, personalized, romantic, emotional and beautifully written in seconds.",
    images: ["https://myloveverse.com/og/love-letter-generator.webp"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}