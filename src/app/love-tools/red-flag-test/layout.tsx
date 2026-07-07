import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Toxic Relationship Test – Am I in a Toxic Relationship? | LoveVerse",
  description:
    "Take this clinically-informed toxic relationship test to identify warning signs, emotional abuse patterns, gaslighting, and control issues across 7 key relationship categories.",
  keywords: [
    "toxic relationship test",
    "am I in a toxic relationship",
    "toxic relationship quiz",
    "relationship red flags",
    "red flag test",
    "relationship warning signs",
    "unhealthy relationship quiz",
    "relationship health test",
    "dating red flags",
    "emotional abuse signs",
    "gaslighting test",
    "love bombing signs",
    "controlling relationship",
    "boundary violations",
    "healthy vs toxic relationship",
  ],
  authors: [{ name: "LoveVerse Editorial Team", url: "https://myloveverse.com/about" }],
  creator: "LoveVerse",
  publisher: "LoveVerse",
  category: "relationship health",
  openGraph: {
    title: "Toxic Relationship Test – Identify Warning Signs & Red Flags",
    description:
      "Take this clinically-informed toxic relationship test to identify warning signs, emotional abuse patterns, gaslighting, and control issues across 7 key relationship categories.",
    url: "https://myloveverse.com/love-tools/red-flag-test",
    type: "website",
    siteName: "LoveVerse",
    locale: "en_US",
    images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse Toxic Relationship Test – Identify Red Flags & Warning Signs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Toxic Relationship Test – Am I in a Toxic Relationship?",
    description:
      "Take this clinically-informed toxic relationship test to identify warning signs, emotional abuse patterns, gaslighting, and control issues across 7 key relationship categories.",
    images: ["/og/love-tools.jpg"],
  },
  alternates: { canonical: "https://myloveverse.com/love-tools/red-flag-test" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}