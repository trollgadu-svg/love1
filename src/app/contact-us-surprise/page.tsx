import type { Metadata } from "next";
import ContactUsSurprise from "@/components/landing/contact-us-surprise";

export const metadata: Metadata = {
  title: "Contact Us Surprise | LoveVerse - Create A Romantic Surprise",
  description:
    "Send your romantic wishes, birthday messages, anniversary stories, or proposal ideas to LoveVerse and we'll transform them into a luxury cinematic surprise page for your loved one.",
  openGraph: {
    title: "Surprise Someone Beautifully | LoveVerse",
    description: "Create a luxury cinematic surprise page for your loved one with LoveVerse.",
    type: "website",
  },
  alternates: {
    canonical: "https://myloveverse.com/contact-us-surprise",
  },
};

export default function Page() {
  return (
    <>
      <ContactUsSurprise />
    </>
  );
}