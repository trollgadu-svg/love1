import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Toxic Relationship Test - Is Your Relationship Healthy or Toxic? | LoveVerse",

  description:
    "Take the LoveVerse Toxic Relationship Test to identify unhealthy relationship patterns, emotional manipulation, control issues, communication problems, and warning signs of a toxic relationship.",

  keywords: [
    "toxic relationship test",
    "am i in a toxic relationship",
    "toxic relationship quiz",
    "relationship toxicity test",
    "unhealthy relationship signs",
    "toxic partner signs",
    "emotional abuse quiz",
    "relationship red flags",
    "controlling relationship signs",
    "healthy vs toxic relationship",
    "relationship health assessment",
    "toxic relationship quiz",
    "relationship warning signs",
    "am i being toxic in my relationship",
    "relationship health test",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/love-tools/toxic-relationship-test",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Toxic Relationship Test - Is Your Relationship Healthy or Toxic? | LoveVerse",
    description:
      "Take the LoveVerse Toxic Relationship Test to identify unhealthy relationship patterns, emotional manipulation, control issues, communication problems, and warning signs of a toxic relationship.",
    url:
      "https://myloveverse.com/love-tools/toxic-relationship-test",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/toxic-relationship-test.jpg",
        width: 1200,
        height: 630,
        alt: "Toxic Relationship Test",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Toxic Relationship Test | LoveVerse",
    description:
      "Take the LoveVerse Toxic Relationship Test to identify unhealthy relationship patterns, emotional manipulation, and control issues.",
    images: ["/og/toxic-relationship-test.jpg"],
  },
};

export default function ToxicRelationshipTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}