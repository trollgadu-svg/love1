import type { Metadata } from "next";
import ToxicRelationshipTestClient from "./ToxicRelationshipTestClient";

export const metadata: Metadata = {
  title: "Toxic Relationship Test - Is Your Relationship Healthy or Toxic? | LoveVerse",
  description:
    "Take the LoveVerse Toxic Relationship Test to identify unhealthy relationship patterns, emotional manipulation, control issues, communication problems, and warning signs of a toxic relationship.",
  openGraph: {
    title: "Toxic Relationship Test - Is Your Relationship Healthy or Toxic? | LoveVerse",
    description:
      "Take the LoveVerse Toxic Relationship Test to identify unhealthy relationship patterns, emotional manipulation, control issues, communication problems, and warning signs of a toxic relationship.",
    type: "website",
    locale: "en_US",
    siteName: "LoveVerse",
    url: "https://myloveverse.com/love-tools/toxic-relationship-test",
    images: [{ url: "/og/toxic-relationship-test.jpg", width: 1200, height: 630, alt: "Toxic Relationship Test" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Toxic Relationship Test | LoveVerse",
    description:
      "Take the LoveVerse Toxic Relationship Test to identify unhealthy relationship patterns, emotional manipulation, and control issues.",
    images: ["/og/toxic-relationship-test.jpg"],
  },
  alternates: {
    canonical: "https://myloveverse.com/love-tools/toxic-relationship-test",
  },
};

export default function Page() {
  return <ToxicRelationshipTestClient />;
}