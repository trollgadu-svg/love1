import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Attachment Style Test (Free) | Discover Your Relationship Pattern - LoveVerse",
  description:
    "Take our free Attachment Style Test to discover whether you are Secure, Anxious, Avoidant, or Fearful-Avoidant. Get instant personalized results and relationship insights.",
  keywords: [
    "attachment style test",
    "attachment style quiz",
    "attachment test",
    "anxious attachment test",
    "avoidant attachment test",
    "relationship attachment style",
    "attachment theory quiz",
    "secure attachment test",
    "what is my attachment style",
    "attachment style in relationships",
    "discover your attachment style",
    "relationship personality test",
  ],
  openGraph: {
    title: "Attachment Style Test (Free) | Discover Your Relationship Pattern - LoveVerse",
    description:
      "Take our free Attachment Style Test to discover whether you are Secure, Anxious, Avoidant, or Fearful-Avoidant. Get instant personalized results and relationship insights.",
    url: "https://myloveverse.com/attachment-style-test",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/attachment-style-test.jpg",
        width: 1200,
        height: 630,
        alt: "Attachment Style Test",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Attachment Style Test (Free) | LoveVerse",
    description:
      "Discover your attachment style: Secure, Anxious, Avoidant, or Fearful-Avoidant. Free test with instant results.",
    images: ["/og/attachment-style-test.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://myloveverse.com/attachment-style-test",
  },
};

export default function AttachmentStyleTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}