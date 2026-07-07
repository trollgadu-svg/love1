import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Free Attachment Style Test | Discover Your Relationship Style | LoveVerse",

  description:
    "Take our free Attachment Style Test and discover whether you have a Secure, Anxious, Avoidant, or Fearful-Avoidant attachment style. Get instant insights into your relationship patterns, emotional needs, trust, and communication in just 3–5 minutes.",

  keywords: [
    "attachment style test",
    "attachment style quiz",
    "free attachment style test",
    "attachment style assessment",
    "attachment theory quiz",
    "relationship attachment test",
    "attachment patterns test",
    "secure attachment",
    "anxious attachment",
    "avoidant attachment",
    "fearful avoidant attachment",
    "dismissive avoidant attachment",
    "relationship psychology quiz",
    "relationship personality test",
    "relationship communication",
    "relationship trust",
    "emotional attachment",
    "attachment theory",
    "relationship quiz",
    "love quiz",
    "dating personality test",
    "relationship assessment",
    "healthy relationship quiz",
    "relationship advice",
    "relationship tools",
    "communication style quiz",
    "relationship compatibility",
    "emotional intelligence quiz",
    "online attachment style test",
    "attachment style in relationships",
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
      "https://myloveverse.com/attachment-style-test",
    // Change to:
    // https://myloveverse.com/love-tools/attachment-style-test
    // if that's your real route.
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
      "Free Attachment Style Test | LoveVerse",

    description:
      "Discover your attachment style with our free Attachment Style Test. Learn whether you're Secure, Anxious, Avoidant, or Fearful-Avoidant with instant personalized insights.",

    url:
      "https://myloveverse.com/attachment-style-test",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/attachment-style-test.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Attachment Style Test showing personalized attachment style results",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Free Attachment Style Test | LoveVerse",

    description:
      "Take our free Attachment Style Test and discover your relationship attachment style with instant personalized insights.",

    images: ["/og/attachment-style-test.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}