import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import ContactUsSurprise from "@/components/landing/contact-us-surprise";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Contact Us | LoveVerse – Get In Touch & Support | LoveVerse",
  description:
    "Send your romantic wishes, birthday messages, anniversary stories, or proposal ideas to LoveVerse and we'll transform them into a luxury cinematic surprise page for your loved one.",
  
    openGraph: {
      title: "Contact Us | LoveVerse – Get In Touch & Support | LoveVerse",
      description: "Send your romantic wishes, birthday messages, anniversary stories, or proposal ideas to LoveVerse and we",
      url: "https://www.myloveverse.com/contact-us-surprise",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/loveverse-og.jpg",
          width: 1200,
          height: 630,
          alt: "Contact Us | LoveVerse – Get In Touch & Support | LoveVerse",
        },
      ],
    },
  alternates: {
    canonical: "https://www.myloveverse.com/contact-us-surprise",
  },

    twitter: {
      card: "summary_large_image",
      title: "Contact Us | LoveVerse – Get In Touch & Support | LoveVerse",
      description: "Send your romantic wishes, birthday messages, anniversary stories, or proposal ideas to LoveVerse and we",
      images: ["/og/loveverse-og.jpg"],
    },
};

export default function Page() {
  return (
    <>
      <ContactUsSurprise />
    </>
  );
}