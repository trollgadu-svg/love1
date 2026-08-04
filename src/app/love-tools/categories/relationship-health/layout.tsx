import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title:
    "Relationship Health Tests & Quizzes | Free Healthy Relationship Assessments | LoveVerse",

  description:
    "Explore free Relationship Health Tests from LoveVerse. Assess trust, communication, emotional safety, relationship red flags, green flags, love bombing, toxic behaviors, and overall relationship health with expert-designed quizzes and instant personalized insights.",

  keywords: [
    "relationship health tests",
    "relationship health test",
    "healthy relationship quiz",
    "healthy relationship test",
    "relationship assessment",
    "relationship assessment quiz",
    "relationship health check",
    "relationship evaluation",
    "relationship quiz",
    "couple relationship quiz",
    "relationship advice",
    "relationship wellness",
    "relationship improvement",
    "relationship communication",
    "relationship trust",
    "green flag test",
    "red flag test",
    "toxic relationship test",
    "love bombing test",
    "attachment style test",
    "relationship readiness test",
    "emotional safety in relationships",
    "healthy relationship signs",
    "relationship psychology",
    "relationship compatibility",
    "dating red flags",
    "relationship boundaries",
    "couple communication",
    "relationship tools",
    "free relationship quizzes"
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
      "https://www.myloveverse.com/love-tools/categories/relationship-health",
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
      "Free Relationship Health Tests | LoveVerse",

    description:
      "Assess your relationship with free quizzes covering trust, communication, emotional safety, green flags, red flags, toxic relationships, and love bombing.",

    url:
      "https://www.myloveverse.com/love-tools/categories/relationship-health",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/relationship-health-tests.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Relationship Health Tests Hub featuring relationship assessments and healthy relationship quizzes",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Relationship Health Tests & Quizzes | Free Healthy Relationship Assessments | LoveVerse",

    description:
      "Explore relationship health quizzes covering communication, trust, green flags, red flags, toxic relationships, and emotional wellbeing.",

    images: ["/og/relationship-health-tests.jpg"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
