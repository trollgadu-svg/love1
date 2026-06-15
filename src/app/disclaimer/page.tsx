import type { Metadata } from "next";
import { Shield, AlertTriangle, Info, ExternalLink, Scale, FileText, BookOpen, ArrowRight, Heart } from "lucide-react";
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";
export const metadata: Metadata = {
  title: "Disclaimer | LoveVerse - Legal Information",
  description:
    "Read the LoveVerse disclaimer regarding proposal ideas, quotes, stories, romantic experiences, and website content.",
};

const sections = [
  {
    number: "01",
    icon: Info,
    title: "General Information",
    content:
      "The information provided on LoveVerse is for general informational and inspirational purposes only. While we strive to keep content accurate and up to date, we make no guarantees regarding completeness, reliability, or accuracy of any information published on this platform.",
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Proposal Ideas & Romantic Advice",
    content:
      "Proposal ideas, romantic experiences, relationship tips and suggestions published on LoveVerse are intended solely as inspiration. Results may vary depending on individual circumstances, preferences, and personal situations. We encourage users to adapt ideas to their unique relationships.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Quotes & Stories",
    content:
      "Love quotes, messages, stories and romantic content are provided for entertainment and inspirational purposes. Users should exercise their own judgment before applying ideas in real-life situations. Some stories may be edited for clarity and readability.",
  },
  {
    number: "04",
    icon: AlertTriangle,
    title: "Relationship Content Disclaimer",
    content:
      "LoveVerse does not provide professional relationship, psychological, financial or legal advice. All content should be considered informational only and not a substitute for professional guidance from qualified experts or counselors.",
  },
  {
    number: "05",
    icon: ExternalLink,
    title: "External Links",
    content:
      "LoveVerse may contain links to third-party websites and resources for your convenience. We do not control, endorse, or guarantee the accuracy, availability, security, or content of any external websites or services linked from our platform.",
  },
  {
    number: "06",
    icon: Scale,
    title: "Limitation of Liability",
    content:
      "LoveVerse and its operators shall not be held responsible for any losses, damages, disappointments, or consequences arising directly or indirectly from reliance upon information, ideas, or suggestions available on this website.",
  },
  {
    number: "07",
    icon: Shield,
    title: "Content Availability",
    content:
      "We reserve the right to modify, remove, update, or discontinue any content, feature, or service on LoveVerse without prior notice. We make no commitment to update any content on an ongoing basis.",
  },
  {
    number: "08",
    icon: AlertTriangle,
    title: "User Responsibility",
    content:
      "Users are responsible for evaluating the suitability of all information and ideas presented on LoveVerse before applying them in their personal lives. Use your best judgment and consider your unique circumstances.",
  },
  {
    number: "09",
    icon: FileText,
    title: "Changes To This Disclaimer",
    content:
      "This Disclaimer may be updated periodically to reflect changes in our practices, legal requirements, or operational needs. Continued use of LoveVerse after updates have been published constitutes acceptance of the revised Disclaimer.",
  },
  {
    number: "10",
    icon: Heart,
    title: "Contact Us",
    content:
      "If you have questions or concerns regarding this Disclaimer or any content published on LoveVerse, please don't hesitate to contact us through our Contact page. We're here to help.",
  },
];

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-[#faf7fb]">

      {/* ===== HERO ===== */}
      <section className="relative min-h-[45vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#fff0f5] via-white to-[#faf7fb]" />
        <div className="absolute top-10 right-0 w-[400px] h-[400px] bg-pink-200/20 rounded-full blur-[120px]" />
        
        <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="text-center max-w-7xl mx-auto">
            <div className="inline-flex items-center gap-3 rounded-full border border-pink-200/60 bg-white/80 backdrop-blur-sm px-6 py-2.5 shadow-sm mx-auto">
              <Scale className="w-4 h-4 text-pink-500" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-pink-600">
                Legal Information
              </span>
            </div>

            <h1 className="mt-8 text-[32px] sm:text-[56px] lg:text-[76px] font-black leading-[0.9] tracking-[-0.05em] text-[#09122C] text-center">
              Website
              <span className="block mt-2 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent">
                Disclaimer
              </span>
            </h1>

            <p className="mt-6 mx-auto text-[15px] sm:text-lg lg:text-xl leading-relaxed text-[#5d6472] text-center">
              Please read this disclaimer carefully before using LoveVerse. 
              Last updated: January 1, 2026
            </p>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#faf7fb] to-transparent" />
      </section>
      <SectionDivider/>

      {/* ===== SECTIONS ===== */}
      <section className="pb-24">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sections.map((section) => {
            const SectionIcon = section.icon;
            return (
              <div
                key={section.number}
                className="group mb-16 sm:mb-20 last:mb-0"
              >
                <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-pink-100 p-6 sm:p-8 lg:p-10 shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-500">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6 text-center sm:text-left">
                    <div className="flex sm:flex-col items-center sm:items-center gap-3 sm:gap-4 shrink-0 mx-auto sm:mx-0">
                      <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-pink-500 bg-pink-50 border border-pink-100 rounded-full px-3 sm:px-4 py-1.5 sm:py-2">
                        Sec {section.number}
                      </span>
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-100 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-pink-500 group-hover:to-rose-500 transition-all duration-500">
                        <SectionIcon className="w-5 h-5 sm:w-6 sm:h-6 text-pink-500 group-hover:text-white transition-colors duration-500" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#09122C] leading-tight text-center sm:text-left">
                        {section.title}
                      </h2>
                      <p className="mt-4 sm:mt-5 text-[#5d6472] text-[14px] sm:text-base lg:text-lg leading-[1.8] sm:leading-[1.9] text-center sm:text-left">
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
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] bg-gradient-to-br from-[#0a0a1a] via-[#120A24] to-[#1A0D2E] p-8 sm:p-12 lg:p-16 text-center">
            <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-pink-500/10 blur-[120px]" />
            
            <div className="relative max-w-7xl mx-auto">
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
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 text-white font-bold text-sm sm:text-base shadow-lg shadow-pink-500/25 hover:shadow-xl hover:shadow-pink-500/30 hover:-translate-y-0.5 transition-all duration-300"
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
      <SectionDivider/>

    </main>
  );
}