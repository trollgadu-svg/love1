import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title:
    "Free Crush Compatibility Test | Crush Compatibility Quiz & Relationship Match | LoveVerse",

  description:
    "Take the free crush compatibility test to measure crush compatibility, compatibility test for crush, and relationship chemistry. Explore whether your crush is a match in minutes.",

  keywords: [
    "crush compatibility test",
    "compatibility test for crush",
    "crush compatibility",
    "crush compatibility quiz",
    "crush match test",
    "are you and your crush compatible",
    "are we compatible quiz",
    "compatibility with crush",
    "crush love test",
    "love compatibility test",
    "relationship compatibility quiz",
    "romantic compatibility",
    "crush tester",
    "crush match",
    "love match quiz",
    "compatibility score",
    "crush calculator",
    "does my crush like me",
    "relationship assessment",
    "free compatibility test",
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
      "https://www.myloveverse.com/love-tools/crush-compatibility-test",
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
      "Free Crush Compatibility Test | LoveVerse",

    description:
      "Measure crush compatibility, compatibility test for crush, and relationship chemistry with a free compatibility quiz built for your questions and feelings.",

    url:
      "https://www.myloveverse.com/love-tools/crush-compatibility-test",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/crush-compatibility-test.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Crush Compatibility Test with personalized compatibility results",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Free Crush Compatibility Test | Crush Compatibility Quiz & Relationship Match | LoveVerse",

    description:
      "Try the free crush compatibility test to check your crush compatibility and compatibility score with your crush in minutes.",

    images: ["/og/crush-compatibility-test.jpg"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
