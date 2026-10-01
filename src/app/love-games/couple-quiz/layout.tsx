import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Free Couple Quiz Game | Test How Well You Know Your Partner | LoveVerse",
  description:
    "Play the free couple quiz game and test how well you know your partner. Discover your couples test score, relationship compatibility, and fun results in minutes.",
  keywords: [
    "couple quiz game",
    "couple quiz",
    "couples quiz",
    "couples test",
    "couple test",
    "dating quiz for couples",
    "relationship quiz for couples",
    "how well do you know your partner game",
    "couple challenge",
    "couples game",
    "how well do you know your partner",
    "relationship quiz",
    "fun questions for couples",
    "couples compatibility quiz",
    "relationship games",
    "couple questions game",
    "romantic quiz",
    "date night games",
  ],
  alternates: {
    canonical: "https://www.myloveverse.com/love-games/couple-quiz",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Free Couple Quiz Game | How Well Do You Know Your Partner?",
    description:
      "Take the free couple quiz game, compare answers, and discover your couples test score and relationship compatibility.",
    url: "https://www.myloveverse.com/love-games/couple-quiz",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/couple-quiz.jpg",
        width: 1200,
        height: 630,
        alt: "Couple Quiz Challenge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Couple Quiz Game | Test How Well You Know Your Partner | LoveVerse",
    description:
      "Play the free couple quiz game and discover how well you know your partner in a fun couples test.",
    images: ["/og/couple-quiz.jpg"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
