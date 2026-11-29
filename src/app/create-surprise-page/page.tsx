import SurpriseDirectory from "@/components/surprise/SurpriseDirectory";
import ExampleGallery from "@/modules/surprise-examples/ExampleGallery";
import type { Metadata } from "next";
import Schema from "@/modules/create-surprise/schemas";
import CreateSurpriseHero from "@/modules/create-surprise/components/CreateSurpriseHero";
import ExperienceCards from "@/modules/create-surprise/components/ExperienceCards";
import ExperienceSelector from "@/modules/create-surprise/components/ExperienceSelector";
import SurpriseLab from "@/modules/create-surprise/components/SurpriseLab";
import PersonalitySelector from "@/modules/create-surprise/components/PersonalitySelector";
import CustomizationPreview from "@/modules/create-surprise/components/CustomizationPreview";
import LoveVerseExperience from "@/modules/create-surprise/components/LoveVerseExperience";
import UseCases from "@/modules/create-surprise/components/UseCases";
import HowItWorks from "@/modules/create-surprise/components/HowItWorks";
import Showcase from "@/modules/create-surprise/components/Showcase";
import Pricing from "@/modules/create-surprise/components/Pricing";
import SocialProof from "@/modules/create-surprise/components/SocialProof";
import InstagramCTA from "@/modules/create-surprise/components/InstagramCTA";
import FAQ from "@/modules/create-surprise/components/FAQ";
import FinalCTA from "@/modules/create-surprise/components/FinalCTA";
import { BASE_URL } from "@/modules/create-surprise/data/config";

const PAGE_URL = `${BASE_URL}/create-surprise-page`;

export const metadata: Metadata = {
  title: "Create a Personalized Digital Surprise | LoveVerse",
  description:
    "Explore personalized birthday, anniversary and proposal surprise websites from INR 399. Try the demos and request a quote for your occasion and reveal date.",
  alternates: {
    canonical: PAGE_URL,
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
    url: PAGE_URL,
    type: "website",
    locale: "en_US",
    siteName: "LoveVerse",
    title: "Create a Personalized Digital Surprise | LoveVerse",
    description:
      "Explore personalized birthday, anniversary and proposal surprise websites from INR 399. Try the demos and request a quote for your occasion and reveal date.",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse - Create a Personalized Digital Surprise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Create a Personalized Digital Surprise | LoveVerse",
    description:
      "Explore personalized birthday, anniversary and proposal surprise websites from INR 399. Try the demos and request a quote for your occasion and reveal date.",
    images: ["/og/loveverse-og.jpg"],
  },
};

export default function CreateSurprisePage() {
  return (
    <>
      <Schema />
      <main className="overflow-x-clip bg-[#0B0710] text-[#F4EFE6]">
        <CreateSurpriseHero />
        <SurpriseDirectory />
        <ExampleGallery />
        <ExperienceCards />
        <ExperienceSelector />
        <SurpriseLab />
        <PersonalitySelector />
        <CustomizationPreview />
        <LoveVerseExperience />
        <UseCases />
        <HowItWorks />
        <Showcase />
        <Pricing />
        <SocialProof />
        <InstagramCTA />
        <FAQ />
        <FinalCTA />
      </main>
    </>
  );
}
