import { birthdaySurpriseFaqs } from "@/components/birthday-surprise/faqs";
import { surprisePrices } from "@/lib/surprise-enquiry";
import SurprisePlanningBrief from "@/components/surprise/SurprisePlanningBrief";
import type { Metadata } from "next";
import Hero from "@/components/birthday-surprise/Hero";
import Story from "@/components/birthday-surprise/Story";
import Demo from "@/components/birthday-surprise/Demo";
import Features from "@/components/birthday-surprise/Features";
import Packages from "@/components/birthday-surprise/Packages";
import Preview from "@/components/birthday-surprise/Preview";
import HowItWorks from "@/components/birthday-surprise/HowItWorks";
import Showcase from "@/components/birthday-surprise/Showcase";
import Trust from "@/components/birthday-surprise/Trust";
import FAQ from "@/components/birthday-surprise/FAQ";
import CTA from "@/components/birthday-surprise/CTA";

const BASE_URL = "https://www.myloveverse.com";

export const metadata: Metadata = {
  title: "Birthday Surprise Website | Personalized Digital Gift | LoveVerse",
  description: "Create a personalized birthday surprise website from INR 399. Explore photo and message demos, choose a package and request your birthday reveal.",
  keywords: [
    "digital birthday surprise",
    "online birthday surprise",
    "birthday surprise website",
    "personalized birthday surprise",
    "virtual birthday surprise",
    "premium birthday surprise",
    "create birthday surprise",
    "best birthday surprise website",
    "birthday surprise for boyfriend",
    "birthday surprise for girlfriend",
    "birthday surprise for husband",
    "birthday surprise for wife",
    "birthday surprise for best friend",
    "birthday surprise for parents",
    "birthday surprise for sister",
    "birthday surprise for brother",
    "online birthday gift",
    "virtual birthday gift",
    "birthday website",
    "surprise birthday page",
  ],
  alternates: {
    canonical: `${BASE_URL}/birthday-surprise`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    url: `${BASE_URL}/birthday-surprise`,
    type: "website",
    locale: "en_US",
    siteName: "LoveVerse",
    title: "Digital Birthday Surprise Website | Create an Unforgettable Online Birthday Surprise",
    description:
      "Create a personalized digital birthday surprise website with countdown, photo gallery, love letter, music, video, and confetti. Explore the demos and request a personalized package.",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse - Digital Birthday Surprise Website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Birthday Surprise Website | LoveVerse",
    description:
      "Create a personalized digital birthday surprise website with countdown, photo gallery, love letter, music, video, and confetti. Explore the demos and request a personalized package.",
    images: ["/og/loveverse-og.jpg"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: birthdaySurpriseFaqs.map(item => ({
    "@type": "Question", name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: BASE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Digital Birthday Surprise",
      item: `${BASE_URL}/birthday-surprise`,
    },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Birthday Surprise Website",
  serviceType: "Personalized Birthday Surprise",
  description:
    "Create a personalized digital birthday surprise website with countdown, photo gallery, memory timeline, love letter, music, video, and confetti. Premium online birthday surprise experience for your loved ones.",
  provider: {
    "@type": "Organization",
    name: "LoveVerse",
    url: BASE_URL,
  },
  areaServed: "Worldwide",
  audience: {
    "@type": "Audience",
    audienceType: "Couples and loved ones",
  },
  offers: {
    "@type": "Offer",
    priceCurrency: "INR",
    price: surprisePrices.Essential,
    url: `${BASE_URL}/birthday-surprise#packages`,
    description: "Basic digital birthday surprise package",
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Digital Birthday Surprise Website | LoveVerse",
  url: `${BASE_URL}/birthday-surprise`,
  description: "Create a personalized birthday surprise website from INR 399. Explore photo and message demos, choose a package and request your birthday reveal.",
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    name: "LoveVerse",
    url: BASE_URL,
  },
  about: {
    "@type": "Thing",
    name: "Digital Birthday Surprise",
  },
};

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function BirthdaySurprisePage() {
  return (
    <>
      <JsonLdScript data={faqSchema} />
      <JsonLdScript data={breadcrumbSchema} />
      <JsonLdScript data={serviceSchema} />
      <JsonLdScript data={webPageSchema} />
      <main className="overflow-x-clip bg-[#0B0710] text-white">
        <Hero />
        <SurprisePlanningBrief occasion="birthday" />
        <Story />
        <Demo />
        <Features />
        <Packages />
        <Preview />
        <HowItWorks />
        <Showcase />
        <Trust />
        <FAQ />
        <CTA />
      </main>
    </>
  );
}