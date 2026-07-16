import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import ContactUsSurprise from "@/components/landing/contact-us-surprise";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Contact Us | LoveVerse – Get In Touch & Support | LoveVerse",
  description:
    "Send your romantic wishes, birthday messages, anniversary stories, or proposal ideas to LoveVerse and we'll transform them into a luxury cinematic surprise page for your loved one.",
  openGraph: {
    url: "https://myloveverse.com/contact-us-surprise",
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