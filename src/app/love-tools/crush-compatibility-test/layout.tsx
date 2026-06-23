import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Crush Compatibility Test – Free Love Match Quiz Online | LoveVerse",
  description:
    "Take the free Crush Compatibility Test to see if your crush is a good match for you. Answer fun questions about personality, values, and interests to discover your love compatibility score instantly.",
  keywords: [
    "crush compatibility test",
    "crush quiz",
    "love compatibility test",
    "crush match test",
    "are we compatible quiz",
    "crush personality test",
    "relationship compatibility quiz",
    "free crush test",
    "love match quiz",
    "compatibility test for couples",
  ],
  openGraph: {
    title: "Crush Compatibility Test – Free Love Match Quiz Online",
    description:
      "Take the free Crush Compatibility Test to see if your crush is a good match for you. Answer fun questions to discover your love compatibility score instantly.",
    url: "https://myloveverse.com/love-tools/crush-compatibility-test",
    type: "website",
    siteName: "LoveVerse",
    images: [{ url: "/og/love-tools.jpg", width: 1200, height: 630, alt: "LoveVerse Crush Compatibility Test" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crush Compatibility Test – Free Love Match Quiz Online",
    description: "Take the free Crush Compatibility Test to see if your crush is a good match for you.",
    images: ["/og/love-tools.jpg"],
  },
  alternates: { canonical: "https://myloveverse.com/love-tools/crush-compatibility-test" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}