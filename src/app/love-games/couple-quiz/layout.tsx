import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Couple Quiz Challenge - How Well Do You Know Your Partner? | LoveVerse",
  description:
    "Take the ultimate Couple Quiz Challenge and discover how well you know your partner. Test communication, romance, memories, future goals, and relationship compatibility with LoveVerse.",
  keywords: [
    "couple quiz",
    "couples quiz",
    "relationship quiz",
    "how well do you know your partner",
    "couple challenge",
    "couples game",
    "couples questions",
    "relationship challenge",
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
    title: "Couple Quiz Challenge - How Well Do You Know Your Partner?",
    description:
      "Take the ultimate relationship challenge, compare answers, and discover your couple compatibility score.",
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
    title: "Couple Quiz Challenge - How Well Do You Know Your Partner? | LoveVerse",
    description:
      "Take the ultimate relationship challenge and discover your couple compatibility score.",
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
