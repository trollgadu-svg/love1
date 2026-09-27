import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Love Percentage Calculator – Check Your Compatibility % | LoveVerse",
  description:
    "Find your love percentage in seconds — enter two names and get an instant compatibility score, relationship insights, and a full compatibility breakdown. Free, no signup.",
  keywords: [
    "love percentage calculator",
    "love percentage by name",
    "love percentage by names",
    "love compatibility calculator",
    "love compatibility by name",
    "name compatibility calculator",
    "true love percentage",
    "love percentage test",
    "love compatibility score",
    "couple compatibility",
    "love meter",
    "relationship compatibility test",
  ],
  authors: [
    {
      name: "LoveVerse Editorial Team",
    },
  ],
  creator: "LoveVerse",
  publisher: "LoveVerse",
  applicationName: "LoveVerse",
  category: "Love Calculator",
  alternates: {
    canonical: "https://www.myloveverse.com/love-tools/love-percentage-calculator",
  },
  openGraph: {
    title: "Love Percentage Calculator – Check Your Compatibility %",
    description:
      "Find your love percentage in seconds — enter two names and get an instant compatibility score, relationship insights, and a full compatibility breakdown. Free, no signup.",
    url: "https://www.myloveverse.com/love-tools/love-percentage-calculator",
    type: "website",
    siteName: "LoveVerse",
    locale: "en_US",
    images: [
      {
        url: "/og/love-percentage-calculator.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Percentage Calculator - Free Love Compatibility Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Love Percentage Calculator – Check Your Compatibility % | LoveVerse",
    description:
      "Find your love percentage in seconds — enter two names and get an instant compatibility score, relationship insights, and a full compatibility breakdown. Free, no signup.",
    images: ["/og/love-percentage-calculator.jpg"],
    site: "@loveverse",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
