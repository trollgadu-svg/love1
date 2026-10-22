import type { Metadata } from "next";
import { Shield, AlertTriangle, Info, ExternalLink, Scale, FileText, BookOpen, ArrowRight, Heart } from "lucide-react"
import { getSEOTitle } from '@/lib/seo-utils';;
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";
const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Disclaimer | LoveVerse – Legal Information | LoveVerse",
  description:
    "Read the LoveVerse disclaimer regarding proposal ideas, quotes, stories, romantic experiences, and website content.",
  alternates: {
    canonical: "https://www.myloveverse.com/disclaimer",
  },

    openGraph: {
      title: "Disclaimer | LoveVerse",
      description: "Read the LoveVerse disclaimer regarding proposal ideas, quotes, stories, romantic experiences, and website content.",
      url: "https://www.myloveverse.com/disclaimer",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/disclaimer.jpg",
          width: 1200,
          height: 630,
          alt: "LoveVerse Disclaimer",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Disclaimer | LoveVerse – Legal Information | LoveVerse",
      description: "Read the LoveVerse disclaimer regarding proposal ideas, quotes, stories, romantic experiences, and website content.",
      images: ["/og/disclaimer.jpg"],
    },
  };

const sections = [
  {
    number: "01",
    icon: Info,
    title: "Interactive Tools & Scores",
    content: "Quizzes, compatibility scores, name calculators, attachment questionnaires, and generated messages are for entertainment, inspiration, or self-reflection. They do not diagnose conditions, measure a partner's feelings, or predict relationship outcomes. Use qualified professional support for personal or clinical concerns.",
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Travel, Gifts & Custom Surprises",
    content: "Travel budgets and product prices are estimates, and availability, venue permissions, and booking rules can change. Check them directly with the provider before paying. A listing does not imply a personal visit or product test unless stated. Custom surprise pages cannot guarantee a recipient's reaction or proposal acceptance; confirm the service scope and terms before ordering.",
  },
  {
    number: "03",
    icon: Info,
    title: "General Information",
    content:
      "The information provided on LoveVerse is for general informational and inspirational purposes only. While we strive to keep content accurate and up to date, we make no guarantees regarding completeness, reliability, or accuracy of any information published on this platform.",
  },
  {
    number: "04",
    icon: BookOpen,
    title: "Proposal Ideas & Romantic Advice",
    content:
      "Proposal ideas, romantic experiences, relationship tips and suggestions published on LoveVerse are intended solely as inspiration. Results may vary depending on individual circumstances, preferences, and personal situations. We encourage users to adapt ideas to their unique relationships.",
  },
  {
    number: "05",
    icon: FileText,
    title: "Quotes & Stories",
    content:
      "Love quotes, messages, stories and romantic content are provided for entertainment and inspirational purposes. Users should exercise their own judgment before applying ideas in real-life situations. Some stories may be edited for clarity and readability.",
  },
  {
    number: "06",
    icon: AlertTriangle,
    title: "Relationship Content Disclaimer",
    content:
      "LoveVerse does not provide professional relationship, psychological, financial or legal advice. All content should be considered informational only and not a substitute for professional guidance from qualified experts or counselors.",
  },
  {
    number: "07",
    icon: ExternalLink,
    title: "External Links",
    content:
      "LoveVerse may contain links to third-party websites and resources for your convenience. We do not control, endorse, or guarantee the accuracy, availability, security, or content of any external websites or services linked from our platform.",
  },
  {
    number: "08",
    icon: Scale,
    title: "Limitation of Liability",
    content:
      "LoveVerse and its operators shall not be held responsible for any losses, damages, disappointments, or consequences arising directly or indirectly from reliance upon information, ideas, or suggestions available on this website.",
  },
  {
    number: "09",
    icon: Shield,
    title: "Content Availability",
    content:
      "Content and features may be updated or removed. Our Editorial Policy explains how we handle updates and reported errors. Details are not monitored continuously; check time-sensitive information directly before relying on it.",
  },
  {
    number: "10",
    icon: AlertTriangle,
    title: "User Responsibility",
    content:
      "Users are responsible for evaluating the suitability of all information and ideas presented on LoveVerse before applying them in their personal lives. Use your best judgment and consider your unique circumstances.",
  },
  {
    number: "11",
    icon: FileText,
    title: "Changes To This Disclaimer",
    content:
      "This Disclaimer may be updated periodically to reflect changes in our practices, legal requirements, or operational needs. Continued use of LoveVerse after updates have been published constitutes acceptance of the revised Disclaimer.",
  },
  {
    number: "12",
    icon: Heart,
    title: "Contact Us",
    content:
      "If you have questions or concerns regarding this Disclaimer or any content published on LoveVerse, please don't hesitate to contact us through our Contact page. We're here to help.",
  },
];

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F7]">

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F7] via-white to-[#FAF8F7] py-16 sm:py-24 lg:py-32">
        <div className="absolute top-10 right-0 w-[400px] h-[400px] bg-pink-200/15 rounded-full blur-[120px]" />
        
        <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#F0E6E9] bg-white/80 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
              <Scale className="w-4 h-4 text-[#D16D8A]" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#D16D8A]">
                Legal Information
              </span>
            </div>

            <h1 className="mt-8 text-[32px] sm:text-[56px] lg:text-[76px] font-black leading-[0.9] tracking-[-0.05em] text-[#09122C] text-center">
              Website
              <span className="block mt-2 bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
                Disclaimer
              </span>
            </h1>

            <p className="mt-6 mx-auto text-[15px] sm:text-lg lg:text-xl leading-relaxed text-[#5F6675] text-center">
              Please read this disclaimer carefully before using LoveVerse. 
              Last updated: October 23, 2026
            </p>
          </div>
        </div>
      </section>
      <SectionDivider/>

      {/* ===== SECTIONS ===== */}
      <section className="pb-24">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {sections.map((section) => {
            const SectionIcon = section.icon;
            return (
              <div
                key={section.number}
                className="group mb-16 sm:mb-20 last:mb-0"
              >
                <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-[#F0E6E9] p-6 sm:p-8 lg:p-10 shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-500">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6 text-center sm:text-left">
                    <div className="flex sm:flex-col items-center sm:items-center gap-3 sm:gap-4 shrink-0 mx-auto sm:mx-0">
                      <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#D16D8A] bg-[#FFF5F8] border border-[#F7D7E1] rounded-full px-3 sm:px-4 py-1.5 sm:py-2">
                        Sec {section.number}
                      </span>
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#FAF8F7] border border-[#F0E6E9] flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#D16D8A] group-hover:to-[#B76E79] transition-all duration-500">
                        <SectionIcon className="w-5 h-5 sm:w-6 sm:h-6 text-[#D16D8A] group-hover:text-white transition-colors duration-500" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#09122C] leading-tight text-center sm:text-left">
                        {section.title}
                      </h2>
                      <p className="mt-4 sm:mt-5 text-[#5F6675] text-[14px] sm:text-base lg:text-lg leading-[1.8] sm:leading-[1.9] text-center sm:text-left">
                        {section.content}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <SectionDivider/>

      {/* ===== CTA ===== */}
      <section className="pb-24">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] bg-[#09122C] p-8 sm:p-12 lg:p-16 text-center">
            <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-[#D16D8A]/10 blur-[120px]" />
            
            <div className="relative max-w-6xl mx-auto">
              <h2 className="text-white text-[24px] sm:text-[36px] lg:text-[48px] font-black leading-[0.95] tracking-[-0.04em] text-center">
                Have Questions?
              </h2>
              <p className="mt-4 text-white/60 text-sm sm:text-base lg:text-lg mx-auto text-center">
                If you have any questions about this disclaimer or any other aspect of LoveVerse, 
                our team is here to help.
              </p>
              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-[#09122C] font-bold text-sm sm:text-base shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/privacy-policy"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm px-8 py-4 text-white font-bold text-sm sm:text-base hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                >
                  <Shield className="w-4 h-4" />
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}