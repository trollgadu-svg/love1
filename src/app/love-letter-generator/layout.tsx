import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Love Letter Generator (2026) – Romantic Letters for Girlfriend, Boyfriend & Soulmate | LoveVerse",
  description:
    "Generate personalized love letters for your girlfriend, boyfriend, wife, husband, crush, soulmate, or long-distance partner. Create romantic, emotional, poetic and heartfelt letters instantly.",
  keywords: [
    "love letter generator",
    "romantic letter generator",
    "love letter for girlfriend",
    "love letter for boyfriend",
    "love letter for wife",
    "love letter for husband",
    "love letter for soulmate",
    "love letter for crush",
    "long distance love letter",
    "romantic letter writer",
    "love letter template",
    "ai love letter",
    "romantic message generator",
    "handwritten love letter",
    "personalized love letter",
    "anniversary love letter",
    "birthday love letter",
    "apology love letter",
    "valentine love letter",
  ],
  authors: [{ name: "LoveVerse" }],
  category: "Relationships",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://myloveverse.com/love-letter-generator",
  },
  openGraph: {
    title: "Love Letter Generator (2026) | Romantic Letters for Girlfriend, Boyfriend & Soulmate | LoveVerse",
    description:
      "Generate personalized love letters for your girlfriend, boyfriend, wife, husband, crush, soulmate, or long-distance partner. Create romantic, emotional, poetic and heartfelt letters instantly.",
    type: "website",
    url: "https://myloveverse.com/love-letter-generator",
    siteName: "LoveVerse",
  },
  twitter: {
    card: "summary_large_image",
    title: "Love Letter Generator (2026) | Romantic Letters for Girlfriend, Boyfriend & Soulmate | LoveVerse",
    description:
      "Generate personalized love letters for your girlfriend, boyfriend, wife, husband, crush, soulmate, or long-distance partner. Create romantic, emotional, poetic and heartfelt letters instantly.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
