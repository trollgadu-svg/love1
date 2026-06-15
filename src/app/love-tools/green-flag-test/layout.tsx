import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Green Flag Test - Discover Healthy Relationship Signs | LoveVerse",

  description:
    "Take the LoveVerse Green Flag Test to discover healthy relationship signs, trust levels, emotional safety, communication strengths, and long-term compatibility indicators.",

  keywords: [
    "green flag test",
    "relationship green flags",
    "healthy relationship quiz",
    "healthy relationship test",
    "green flags in relationships",
    "healthy relationship signs",
    "relationship health check",
    "good relationship quiz",
    "relationship trust test",
    "communication in relationships",
    "relationship assessment",
    "healthy relationship habits",
    "relationship strengths test",
    "green flag relationship quiz",
    "signs of healthy relationship",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/love-tools/green-flag-test",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Green Flag Test - Discover Healthy Relationship Signs | LoveVerse",
    description:
      "Take the LoveVerse Green Flag Test to discover healthy relationship signs, trust levels, emotional safety, communication strengths, and long-term compatibility indicators.",
    url:
      "https://myloveverse.com/love-tools/green-flag-test",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/green-flag-test.jpg",
        width: 1200,
        height: 630,
        alt: "Green Flag Test",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Green Flag Test | LoveVerse",
    description:
      "Take the LoveVerse Green Flag Test to discover healthy relationship signs and strengths.",
    images: ["/og/green-flag-test.jpg"],
  },
};

export default function GreenFlagTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}