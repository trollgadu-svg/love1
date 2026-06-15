import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Love Bombing Test - Are You Being Love Bombed? | LoveVerse",

  description:
    "Take the LoveVerse Love Bombing Test to identify signs of excessive affection, emotional manipulation, unhealthy attachment, and relationship warning signals. Discover whether your relationship is moving at a healthy pace.",

  keywords: [
    "love bombing test",
    "am i being love bombed",
    "love bombing signs",
    "love bombing quiz",
    "love bombing relationship",
    "relationship manipulation test",
    "dating red flags",
    "toxic relationship quiz",
    "emotional manipulation signs",
    "relationship warning signs",
    "narcissistic love bombing",
    "healthy relationship assessment",
  ],

  alternates: {
    canonical: "https://myloveverse.com/love-tools/love-bombing-test",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Love Bombing Test - Are You Being Love Bombed? | LoveVerse",
    description:
      "Take the LoveVerse Love Bombing Test to identify signs of excessive affection, emotional manipulation, unhealthy attachment, and relationship warning signals.",
    url: "https://myloveverse.com/love-tools/love-bombing-test",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/love-bombing-test.jpg",
        width: 1200,
        height: 630,
        alt: "Love Bombing Test",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Love Bombing Test | LoveVerse",
    description:
      "Take the LoveVerse Love Bombing Test to identify signs of excessive affection and emotional manipulation.",
    images: ["/og/love-bombing-test.jpg"],
  },
};

export default function LoveBombingTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}