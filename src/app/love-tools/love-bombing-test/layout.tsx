import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Love Bombing Test – Free Quiz: Are You Being Love Bombed? | LoveVerse",
  description:
    "Take this free love bombing test to discover if you're experiencing emotional manipulation. Get instant results, warning signs, and personalized advice. Trusted by 50,000+ users.",
  keywords: [
    "love bombing test",
    "love bombing quiz",
    "love bombing signs",
    "am I being love bombed",
    "relationship manipulation test",
    "love bombing assessment",
    "love bombing red flags",
    "emotional manipulation quiz",
    "narcissistic love bombing",
    "love bombing checklist",
    "toxic relationship test",
    "relationship health quiz",
    "free love bombing test",
    "love bombing warning signs",
    "love bombing vs real love",
  ],
  authors: [{ name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/about" }],
  creator: "LoveVerse",
  publisher: "LoveVerse",
  category: "relationship assessment",
  alternates: {
    canonical: "https://www.myloveverse.com/love-tools/love-bombing-test",
  },
  openGraph: {
    title: "Love Bombing Test – Free Quiz: Are You Being Love Bombed?",
    description:
      "Take this free love bombing test to discover if you're experiencing emotional manipulation. Get instant results, warning signs, and personalized advice.",
    url: "https://www.myloveverse.com/love-tools/love-bombing-test",
    type: "website",
    siteName: "LoveVerse",
    locale: "en_US",
    images: [
      {
        url: "/og/love-tools.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Bombing Test – Free Relationship Assessment",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Love Bombing Test – Free Quiz: Are You Being Love Bombed? | LoveVerse",
    description:
      "Take this free love bombing test to discover if you're experiencing emotional manipulation. Get instant results and personalized advice.",
    images: ["/og/love-tools.jpg"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
