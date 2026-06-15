import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Love Language Quiz - Discover Your Love Language | LoveVerse",

  description:
    "Take the LoveVerse Love Language Quiz to discover whether your primary love language is Words of Affirmation, Acts of Service, Receiving Gifts, Quality Time, or Physical Touch.",

  keywords: [
    "love language quiz",
    "love language test",
    "what is my love language",
    "5 love languages quiz",
    "relationship love language test",
    "couples love language quiz",
    "romantic love language test",
    "acts of service love language",
    "words of affirmation love language",
    "physical touch love language",
    "quality time love language",
    "receiving gifts love language",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/love-tools/love-language-quiz",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Love Language Quiz | LoveVerse",
    description:
      "Discover your primary love language—Words of Affirmation, Acts of Service, Receiving Gifts, Quality Time, or Physical Touch.",
    url:
      "https://myloveverse.com/love-tools/love-language-quiz",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/love-language-quiz.jpg",
        width: 1200,
        height: 630,
        alt: "Love Language Quiz",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Love Language Quiz | LoveVerse",
    description:
      "Take the LoveVerse Love Language Quiz to discover your primary love language.",
    images: ["/og/love-language-quiz.jpg"],
  },
};

export default function LoveLanguageQuizLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}