import SurprisePlanningBrief from "@/components/surprise/SurprisePlanningBrief";
import type { Metadata } from "next";
import Link from "next/link";
import { ANNI_URL } from "@/modules/anniversary/data/config";
import Schema from "@/modules/anniversary/components/Schema";
import AnniversaryHero from "@/modules/anniversary/components/AnniversaryHero";
import ExperienceSelector from "@/modules/anniversary/components/ExperienceSelector";
import LiveExperience from "@/modules/anniversary/components/LiveExperience";
import StorySection from "@/modules/anniversary/components/StorySection";
import ExperienceFeatures from "@/modules/anniversary/components/ExperienceFeatures";
import CustomizationPreview from "@/modules/anniversary/components/CustomizationPreview";
import AnniversaryStyles from "@/modules/anniversary/components/AnniversaryStyles";
import Pricing from "@/modules/anniversary/components/Pricing";
import HowItWorks from "@/modules/anniversary/components/HowItWorks";
import InstagramCTA from "@/modules/anniversary/components/InstagramCTA";
import FAQ from "@/modules/anniversary/components/FAQ";
import FinalCTA from "@/modules/anniversary/components/FinalCTA";

export const metadata: Metadata = {
  title: "Anniversary Surprise Website",
  description:
    "Create a personalized digital anniversary surprise for your partner. Turn your photos, memories and love story into a private online surprise they'll remember.",
  alternates: {
    canonical: ANNI_URL,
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
    url: ANNI_URL,
    type: "website",
    locale: "en_US",
    siteName: "LoveVerse",
    title: "Anniversary Surprise Website | Create a Digital Anniversary Surprise",
    description:
      "Create a personalized digital anniversary surprise for your partner. Turn your photos, memories and love story into a private online surprise they'll remember.",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse - Personalized Digital Anniversary Surprise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anniversary Surprise Website | LoveVerse",
    description:
      "Create a personalized digital anniversary surprise — a private, cinematic page for the one you love.",
    images: ["/og/loveverse-og.jpg"],
  },
};

const relatedSurprises = [
  { href: "/birthday-surprise", label: "Birthday Surprise" },
  { href: "/proposal-surprise", label: "Proposal Surprise" },
  { href: "/love-letters", label: "Love Letters" },
  { href: "/love-stories", label: "Love Stories" },
  { href: "/gifts/anniversary-gifts", label: "Anniversary Gifts" },
  { href: "/relationship-advice", label: "Relationship Advice" },
];

export default function AnniversarySurprisePage() {
  return (
    <>
      <Schema />
      <main className="overflow-x-clip bg-[#FBF7F0] text-[#171717]">
        <AnniversaryHero />
        <SurprisePlanningBrief occasion="anniversary" />
        <ExperienceSelector />
        <LiveExperience />
        <StorySection />
        <ExperienceFeatures />

        {/* Internal linking strip */}
        <section
          aria-label="More LoveVerse experiences"
          className="border-y border-[#c9a84c]/15 bg-white/40 px-4 py-10 sm:px-6"
        >
          <div className="mx-auto max-w-6xl">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-[#a5792f]">
              Continue exploring LoveVerse
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {relatedSurprises.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-[#c9a84c]/25 bg-white/60 px-4 py-2 text-sm font-medium text-[#8b3a5a] transition-colors hover:bg-[#c9a84c]/10"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CustomizationPreview />
        <AnniversaryStyles />
        <Pricing />
        <HowItWorks />
        <InstagramCTA />
        <FAQ />
        <FinalCTA />
      </main>
    </>
  );
}