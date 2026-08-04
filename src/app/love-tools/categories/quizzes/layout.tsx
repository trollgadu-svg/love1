import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title:
    "Free Love Quizzes | Romantic, Relationship & Personality Tests | LoveVerse",

  description:
    "Explore the best free love quizzes from LoveVerse. Discover your love language, attachment style, flirting personality, relationship readiness, compatibility, and romantic personality with instant personalized insights.",

  keywords: [
    "love quizzes",
    "free love quizzes",
    "love quiz",
    "relationship quizzes",
    "relationship quiz",
    "romantic quiz",
    "romantic personality quiz",
    "love personality quiz",
    "relationship personality test",
    "love language quiz",
    "attachment style test",
    "relationship readiness test",
    "flirting style quiz",
    "green flag test",
    "red flag test",
    "toxic relationship test",
    "love bombing test",
    "compatibility test",
    "relationship compatibility test",
    "dating quiz",
    "dating personality quiz",
    "relationship assessment",
    "online love quiz",
    "couples quiz",
    "relationship psychology quiz",
    "healthy relationship quiz",
    "romance quiz",
    "love test",
    "relationship advice",
    "relationship tools",
  ],

  authors: [
    {
      name: "LoveVerse Editorial Team",
    },
  ],

  creator: "LoveVerse",

  publisher: "LoveVerse",

  applicationName: "LoveVerse",

  category: "Relationship Tools",

  alternates: {
    canonical:
      "https://www.myloveverse.com/love-tools/categories/quizzes",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  openGraph: {
    title:
      "Free Love Quizzes | LoveVerse",

    description:
      "Discover relationship, love language, flirting, attachment style, compatibility, and romantic personality quizzes with instant personalized insights.",

    url:
      "https://www.myloveverse.com/love-tools/categories/quizzes",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/love-quizzes.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Quizzes Hub featuring relationship, compatibility, and personality quizzes",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Free Love Quizzes | Romantic, Relationship & Personality Tests | LoveVerse",

    description:
      "Explore free relationship, love language, attachment style, flirting, and compatibility quizzes with instant personalized results.",

    images: ["/og/love-quizzes.jpg"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
