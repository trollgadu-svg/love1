import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Red Flag Test - Check Relationship Warning Signs | LoveVerse",

  description:
    "Take the LoveVerse Red Flag Test to identify relationship warning signs, unhealthy patterns, communication issues, trust problems, and emotional compatibility challenges.",

  keywords: [
    "red flag test",
    "relationship red flags",
    "toxic relationship quiz",
    "dating red flags",
    "relationship warning signs",
    "healthy relationship quiz",
    "relationship assessment",
    "am i in a toxic relationship",
    "relationship compatibility test",
    "relationship health check",
    "green flags relationship",
    "unhealthy relationship signs",
    "relationship red flags quiz",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/love-tools/red-flag-test",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Red Flag Test - Check Relationship Warning Signs | LoveVerse",
    description:
      "Take the LoveVerse Red Flag Test to identify unhealthy patterns, communication issues, trust problems, and build a stronger connection.",
    url:
      "https://myloveverse.com/love-tools/red-flag-test",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/red-flag-test.jpg",
        width: 1200,
        height: 630,
        alt: "Red Flag Test",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Red Flag Test | LoveVerse",
    description:
      "Take the LoveVerse Red Flag Test to identify relationship warning signs and unhealthy patterns.",
    images: ["/og/red-flag-test.jpg"],
  },
};

export default function RedFlagTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}