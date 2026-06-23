import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compatibility Calculators – Free Love Match Tests | LoveVerse",
  description:
    "Explore free love compatibility calculators to assess your relationship match. Take love percentage, marriage compatibility, soulmate, and zodiac compatibility tests online.",
  keywords: ["compatibility calculator", "love calculator", "relationship calculator", "love match test", "soulmate calculator"],
  openGraph: {
    title: "Compatibility Calculators – Free Love Match Tests",
    description: "Explore free love compatibility calculators to assess your relationship match.",
    url: "https://myloveverse.com/love-tools/categories/compatibility-calculators",
    type: "website",
    siteName: "LoveVerse",
    images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse Compatibility Calculators" }],
  },
  twitter: { card: "summary_large_image", title: "Compatibility Calculators – Free Love Match Tests", description: "Explore free love compatibility calculators.", images: ["/og/love-tools.jpg"] },
  alternates: { canonical: "https://myloveverse.com/love-tools/categories/compatibility-calculators" },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}