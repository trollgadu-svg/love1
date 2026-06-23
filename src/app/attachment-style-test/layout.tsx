import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Attachment Style Test – Free Relationship Quiz Online | LoveVerse",
  description:
    "Take the free Attachment Style Test to discover if you have a Secure, Anxious, Avoidant, or Fearful-Avoidant attachment style. Understand how you connect, love, trust, and build relationships through this scientifically inspired assessment.",
  keywords: [
    "attachment style test",
    "attachment style quiz",
    "attachment style assessment",
    "secure attachment",
    "anxious attachment",
    "avoidant attachment",
    "fearful avoidant",
    "relationship attachment test",
    "attachment theory quiz",
    "free attachment style test",
    "how is my attachment style",
    "attachment patterns test",
  ],
  openGraph: {
    title: "Attachment Style Test – Free Relationship Quiz Online",
    description:
      "Take the free Attachment Style Test to discover if you have a Secure, Anxious, Avoidant, or Fearful-Avoidant attachment style.",
    url: "https://myloveverse.com/attachment-style-test",
    type: "website",
    siteName: "LoveVerse",
    images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse Attachment Style Test" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Attachment Style Test – Free Relationship Quiz Online",
    description: "Take the free Attachment Style Test to discover your attachment style.",
    images: ["/og/love-tools.jpg"],
  },
  alternates: { canonical: "https://myloveverse.com/attachment-style-test" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}