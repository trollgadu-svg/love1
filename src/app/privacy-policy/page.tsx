import type { Metadata } from "next";
import { Shield, Lock, Eye, FileText, Server, Cookie, Users, Globe, RefreshCw, Heart, Mail, ArrowRight, Scale } from "lucide-react"
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";

export const metadata: Metadata = {
  title: "Privacy Policy | LoveVerse",
  description:
    "Learn how LoveVerse collects, uses, and protects your information while providing premium romantic experiences, proposal ideas, quotes, and love stories.",
  alternates: {
    canonical: "https://www.myloveverse.com/privacy-policy",
  },

    openGraph: {
      title: "Privacy Policy | LoveVerse",
      description: "Learn how LoveVerse collects, uses, and protects your information while providing premium romantic experiences, proposal ideas, quotes, and love stories.",
      url: "https://www.myloveverse.com/privacy-policy",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/privacy-policy.jpg",
          width: 1200,
          height: 630,
          alt: "LoveVerse Privacy Policy",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Privacy Policy | LoveVerse",
      description: "Learn how LoveVerse collects, uses, and protects your information while providing premium romantic experiences, proposal ideas, quotes, and love stories.",
      images: ["/og/privacy-policy.jpg"],
    },
  };

const sections = [
  {
    number: "01",
    icon: Eye,
    title: "Information We Collect",
    content:
      "LoveVerse may collect information that you voluntarily provide, including your name, email address, messages submitted through contact forms, feedback requests, and other information necessary to provide and improve our services. We may also collect limited technical information such as browser type, device information, pages visited, and usage statistics to enhance your experience.",
  },
  {
    number: "02",
    icon: FileText,
    title: "How We Use Information",
    content:
      "Information collected may be used to operate and improve LoveVerse, respond to inquiries, provide support, personalize user experience, analyze website performance, maintain security, and communicate updates regarding our services and romantic inspiration content.",
  },
  {
    number: "03",
    icon: Cookie,
    title: "Cookies and Analytics Preferences",
    content:
      "LoveVerse uses browser storage for functional preferences and your Analytics cookie choice. Google Analytics loads on all pages using Advanced Consent Mode. Before you choose, or if you decline cookies, Analytics cookie storage is denied and Google receives limited cookieless signals about consent, page visits and usage. Cookieless does not mean no data is sent: these requests may include page URLs, browser/device information and technical request information. Google can use these signals for aggregate measurement and modeling; they do not provide us with a persistent cookie-based visitor history. If you allow Analytics cookies, Google may use cookies such as _ga for more detailed visit and session measurement. Advertising storage, advertising user data and ad personalization remain denied. Use the cookie control below the footer to change your choice. Turning cookies off updates Google consent and clears accessible Analytics cookies; cookieless signals continue. Browser settings can also remove cookies and stored preferences.",
  },
  {
    number: "04",
    icon: Server,
    title: "Third-Party Services",
    content:
      <>We use third-party services for hosting and image delivery, and Google Analytics in cookieless mode by default or with Analytics cookies when you allow them. These services may process technical information under their own policies. See <a className="underline" href="https://policies.google.com/privacy">Google&apos;s Privacy Policy</a> and <a className="underline" href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>. AdSense advertising is not currently served by this frontend. Before enabling ads, we will update these disclosures to describe advertising partners, cookies, and choices, and configure the applicable advertising consent controls.</>,
  },
  {
    number: "05",
    icon: Lock,
    title: "Data Security",
    content:
      "We implement reasonable administrative, technical, and organizational safeguards designed to protect personal information from unauthorized access, misuse, alteration, or disclosure. However, no method of transmission over the internet is 100% secure.",
  },
  {
    number: "06",
    icon: Shield,
    title: "Your Rights",
    content:
      "Depending on your location and applicable laws, you may have rights regarding your personal information, including access, correction, deletion, restriction of processing, or withdrawal of consent. Please contact us to exercise these rights.",
  },
  {
    number: "07",
    icon: Users,
    title: "Children's Privacy",
    content:
      "LoveVerse is not directed toward children under 13 years of age. We do not knowingly collect personal information from children. If we become aware of such collection, we will take steps to delete the information promptly.",
  },
  {
    number: "08",
    icon: Globe,
    title: "International Users",
    content:
      "Visitors may access LoveVerse from different countries around the world. Information may be processed and stored in jurisdictions with different privacy regulations. Analytics cookie storage follows your preference; limited cookieless measurement runs even if you do not allow Analytics cookies.",
  },
  {
    number: "09",
    icon: RefreshCw,
    title: "Changes To This Policy",
    content:
      "We may update this Privacy Policy periodically to reflect changes in legal requirements, technologies, or business operations. Updated versions will be posted on this page with the effective date. Where a change requires a new choice, we will request it before enabling the relevant optional processing.",
  },
  {
    number: "10",
    icon: Heart,
    title: "Contact Us",
    content:
      "If you have questions regarding this Privacy Policy, your personal information, or our privacy practices, please contact us through our Contact page. We are committed to addressing your concerns.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F7]">

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F7] via-white to-[#FAF8F7] py-16 sm:py-24 lg:py-32">
        <div className="absolute top-10 right-0 w-[400px] h-[400px] bg-pink-200/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-rose-200/15 rounded-full blur-[100px]" />

        <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#F0E6E9] bg-white/80 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
              <Shield className="w-4 h-4 text-[#D16D8A]" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#D16D8A]">
                Privacy Policy
              </span>
            </div>

            <h1 className="mt-8 text-[32px] sm:text-[56px] lg:text-[76px] font-black leading-[0.9] tracking-[-0.05em] text-[#09122C] text-center">
              Your Privacy
              <span className="block mt-2 bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
                Matters
              </span>
            </h1>

            <p className="mt-6 mx-auto text-[15px] sm:text-lg lg:text-xl leading-relaxed text-[#5F6675] text-center">
              Learn how LoveVerse collects, protects and manages your information while helping create unforgettable romantic experiences.
            </p>
          </div>
        </div>
      </section>

      <SectionDivider/>

      <p className="px-5 pb-8 text-center text-sm text-gray-600">Last updated: October 26, 2026</p>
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
            
            <div className="relative max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
                <Scale className="w-4 h-4 text-[#E8A0BF]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/80">
                  Legal Information
                </span>
              </div>

              <h2 className="mt-6 sm:mt-8 text-white text-[24px] sm:text-[36px] lg:text-[48px] font-black leading-[0.95] tracking-[-0.04em] text-center">
                Questions About Privacy?
              </h2>

              <p className="mt-4 text-white/60 text-sm sm:text-base lg:text-lg mx-auto text-center">
                We take your privacy seriously. If you have any questions or concerns about how we handle your data, please reach out to our team.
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
                  href="/terms-and-conditions"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm px-8 py-4 text-white font-bold text-sm sm:text-base hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                >
                  <FileText className="w-4 h-4" />
                  Terms & Conditions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}