import type { Metadata } from "next";
import { Shield, FileText, Scale, AlertTriangle, BookOpen, ExternalLink, Gavel, RefreshCw, Heart, Mail, ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";

export const metadata: Metadata = {
  title: "Terms & Conditions | LoveVerse - Legal Agreement",
  description:
    "Read the Terms & Conditions governing the use of LoveVerse, including premium proposal ideas, quotes, stories, games, and romantic experiences.",
};

const sections = [
  {
    number: "01",
    icon: CheckCircle,
    title: "Acceptance of Terms",
    content:
      "By accessing and using LoveVerse, you agree to comply with and be bound by these Terms & Conditions. If you do not agree with any part of these terms, please discontinue use of the website immediately.",
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Use of Content",
    content:
      "All content available on LoveVerse including premium proposal ideas, romantic stories, love quotes, games, articles, and romantic experiences is provided for informational and inspirational purposes only. Content may not be reproduced without proper attribution.",
  },
  {
    number: "03",
    icon: Shield,
    title: "Intellectual Property",
    content:
      "All branding, content, designs, logos, graphics, and materials displayed on LoveVerse are protected by copyright, trademark, and intellectual property laws. Unauthorized use, reproduction, or distribution is strictly prohibited.",
  },
  {
    number: "04",
    icon: AlertTriangle,
    title: "User Responsibilities",
    content:
      "Users agree not to misuse the platform, attempt unauthorized access, distribute harmful content, engage in activities that disrupt website functionality, or violate any applicable laws while using LoveVerse.",
  },
  {
    number: "05",
    icon: ExternalLink,
    title: "Third-Party Links",
    content:
      "LoveVerse may include links to third-party websites for additional information or services. We are not responsible for the content, privacy practices, or availability of any external websites or resources.",
  },
  {
    number: "06",
    icon: Gavel,
    title: "Limitation of Liability",
    content:
      "LoveVerse is provided on an 'as is' and 'as available' basis. We make no guarantees regarding uninterrupted access, accuracy of content, or suitability for specific purposes. We are not liable for damages arising from use of the website.",
  },
  {
    number: "07",
    icon: Scale,
    title: "Disclaimer",
    content:
      "Proposal ideas, relationship tips, romantic stories, and content are intended for inspiration only and should not be considered professional relationship, psychological, or legal advice.",
  },
  {
    number: "08",
    icon: FileText,
    title: "Termination",
    content:
      "We reserve the right to suspend or terminate access to the platform, without prior notice, if users violate these terms, engage in harmful activities, or behave in ways that negatively impact the LoveVerse community.",
  },
  {
    number: "09",
    icon: RefreshCw,
    title: "Changes To Terms",
    content:
      "LoveVerse may update these Terms & Conditions periodically to reflect changes in our services, legal requirements, or business operations. Continued use of the platform after updates indicates acceptance of revised terms.",
  },
  {
    number: "10",
    icon: Heart,
    title: "Contact Information",
    content:
      "If you have any questions regarding these Terms & Conditions or any aspect of LoveVerse, please contact us through our Contact page. We're here to help.",
  },
];

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-[#faf7fb]">

      {/* ===== HERO ===== */}
      <section className="relative min-h-[45vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#fff0f5] via-white to-[#faf7fb]" />
        <div className="absolute top-10 right-0 w-[400px] h-[400px] bg-pink-200/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-rose-200/20 rounded-full blur-[100px]" />

        <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="text-center max-w-7xl mx-auto">
            <div className="inline-flex items-center gap-3 rounded-full border border-pink-200/60 bg-white/80 backdrop-blur-sm px-6 py-2.5 shadow-sm mx-auto">
              <Scale className="w-4 h-4 text-pink-500" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-pink-600">
                Legal Information
              </span>
            </div>

            <h1 className="mt-8 text-[32px] sm:text-[56px] lg:text-[72px] font-black leading-[0.9] tracking-[-0.05em] text-[#09122C] text-center">
              Terms &
              <span className="block mt-2 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent">
                Conditions
              </span>
            </h1>

            <p className="mt-6 mx-auto text-[15px] sm:text-lg lg:text-xl leading-relaxed text-[#5d6472] text-center">
              Please read these terms carefully before using LoveVerse. 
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
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
                <FileText className="w-4 h-4 text-amber-400" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/80">
                  Questions?
                </span>
              </div>

              <h2 className="mt-6 sm:mt-8 text-white text-[24px] sm:text-[36px] lg:text-[48px] font-black leading-[0.95] tracking-[-0.04em] text-center">
                Have Questions About Our Terms?
              </h2>

              <p className="mt-4 text-white/60 text-sm sm:text-base lg:text-lg mx-auto text-center">
                We're here to help. If you have any questions about our terms or any other aspect of LoveVerse, please don't hesitate to reach out.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 text-white font-bold text-sm sm:text-base shadow-lg shadow-pink-500/25 hover:shadow-xl hover:shadow-pink-500/30 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Mail className="w-4 h-4" />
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