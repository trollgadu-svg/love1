import type { Metadata } from "next";
import { Shield, FileText, Scale, AlertTriangle, BookOpen, ExternalLink, Gavel, RefreshCw, Heart, Mail, ArrowRight, CheckCircle } from "lucide-react"
import { getSEOTitle } from '@/lib/seo-utils';;
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Terms & Conditions | LoveVerse – Legal Agreement | LoveVerse",
  description:
    "Read the Terms & Conditions governing the use of LoveVerse, including premium proposal ideas, quotes, stories, games, and romantic experiences.",
  alternates: {
    canonical: "https://www.myloveverse.com/terms-and-conditions",
  },

    openGraph: {
      title: "Terms & Conditions | LoveVerse",
      description: "Read the Terms & Conditions governing the use of LoveVerse, including premium proposal ideas, quotes, stories, games, and romantic experiences.",
      url: "https://www.myloveverse.com/terms-and-conditions",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/loveverse-og.jpg",
          width: 1200,
          height: 630,
          alt: "LoveVerse Terms & Conditions",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Terms & Conditions | LoveVerse – Legal Agreement | LoveVerse",
      description: "Read the Terms & Conditions governing the use of LoveVerse, including premium proposal ideas, quotes, stories, games, and romantic experiences.",
      images: ["/og/loveverse-og.jpg"],
    },
  };

const sections = [
  {
    number: "01",
    icon: BookOpen,
    title: "Free Content & Optional Services",
    content: "Editorial content and interactive tools are free to access. Optional custom surprise pages are a separate service. Before ordering, confirm the deliverables, price, preview process, delivery timing, hosting or access arrangements, and any revision, cancellation, or refund terms with support. Do not assume that a general website description is a confirmed order agreement.",
  },
  {
    number: "02",
    icon: Shield,
    title: "Submitted Stories & Media",
    content: "Send only stories, photos, or other materials you have the right to share, with permission from identifiable people where needed. Avoid sensitive information. A story inquiry does not guarantee publication, and sending an inquiry does not automatically authorize public publication. Discuss any proposed publication or custom page use before sending additional materials.",
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "Acceptance of Terms",
    content:
      "By accessing and using LoveVerse, you agree to comply with and be bound by these Terms & Conditions. If you do not agree with any part of these terms, please discontinue use of the website immediately.",
  },
  {
    number: "04",
    icon: BookOpen,
    title: "Use of Content",
    content:
      "Guides, stories, quotes, articles, and tools are provided for information, inspiration, or entertainment. You may share links and adapt example messages for personal use. Republishing articles, stories, photos, or attributed quotations may require permission from the relevant rights holder; attribution alone does not grant permission. This does not restrict uses permitted by applicable law.",
  },
  {
    number: "05",
    icon: Shield,
    title: "Intellectual Property",
    content:
      "LoveVerse branding and original materials belong to their respective owners. Third-party quotations, images, names, and other materials remain subject to the rights of their owners. Do not assume that appearing on this site makes material available for unrestricted reuse. For a rights concern, contact support with the page URL and details of the material.",
  },
  {
    number: "06",
    icon: AlertTriangle,
    title: "User Responsibilities",
    content:
      "Users agree not to misuse the platform, attempt unauthorized access, distribute harmful content, engage in activities that disrupt website functionality, or violate any applicable laws while using LoveVerse.",
  },
  {
    number: "07",
    icon: ExternalLink,
    title: "Third-Party Links",
    content:
      "LoveVerse may include links to third-party websites for additional information or services. We are not responsible for the content, privacy practices, or availability of any external websites or resources.",
  },
  {
    number: "08",
    icon: Gavel,
    title: "Limitation of Liability",
    content:
      "LoveVerse is provided on an 'as is' and 'as available' basis. We make no guarantees regarding uninterrupted access, accuracy of content, or suitability for specific purposes. We are not liable for damages arising from use of the website.",
  },
  {
    number: "09",
    icon: Scale,
    title: "Disclaimer",
    content:
      "Proposal ideas, relationship tips, romantic stories, and content are intended for inspiration only and should not be considered professional relationship, psychological, or legal advice.",
  },
  {
    number: "10",
    icon: FileText,
    title: "Termination",
    content:
      "We reserve the right to suspend or terminate access to the platform, without prior notice, if users violate these terms, engage in harmful activities, or behave in ways that negatively impact the LoveVerse community.",
  },
  {
    number: "11",
    icon: RefreshCw,
    title: "Changes To Terms",
    content:
      "LoveVerse may update these Terms & Conditions periodically to reflect changes in our services, legal requirements, or business operations. Continued use of the platform after updates indicates acceptance of revised terms.",
  },
  {
    number: "12",
    icon: Heart,
    title: "Contact Information",
    content:
      "If you have any questions regarding these Terms & Conditions or any aspect of LoveVerse, please contact us through our Contact page. We're here to help.",
  },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F7]">

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F7] via-white to-[#FAF8F7] py-16 sm:py-24 lg:py-32">
        <div className="absolute top-10 right-0 w-[400px] h-[400px] bg-pink-200/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-rose-200/15 rounded-full blur-[100px]" />

        <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#F0E6E9] bg-white/80 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
              <Scale className="w-4 h-4 text-[#D16D8A]" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#D16D8A]">
                Legal Information
              </span>
            </div>

            <h1 className="mt-8 text-[32px] sm:text-[56px] lg:text-[72px] font-black leading-[0.9] tracking-[-0.05em] text-[#09122C] text-center">
              Terms &
              <span className="block mt-2 bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
                Conditions
              </span>
            </h1>

            <p className="mt-6 mx-auto text-[15px] sm:text-lg lg:text-xl leading-relaxed text-[#5F6675] text-center">
              Please read these terms carefully before using LoveVerse. 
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
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
                <FileText className="w-4 h-4 text-[#E8A0BF]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/80">
                  Questions?
                </span>
              </div>

              <h2 className="mt-6 sm:mt-8 text-white text-[24px] sm:text-[36px] lg:text-[48px] font-black leading-[0.95] tracking-[-0.04em] text-center">
                Have Questions About Our Terms?
              </h2>

              <p className="mt-4 text-white/60 text-sm sm:text-base lg:text-lg mx-auto text-center">
                We&apos;re here to help. If you have any questions about our terms or any other aspect of LoveVerse, please don&apos;t hesitate to reach out.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-[#09122C] font-bold text-sm sm:text-base shadow-lg hover:scale-105 transition-all duration-300"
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

    </div>
  );
}