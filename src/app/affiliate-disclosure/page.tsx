import type { Metadata } from "next";
import {
  Link2,
  BadgeDollarSign,
  Scale,
  ShieldCheck,
  HeartHandshake,
  Mail,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";

export const metadata: Metadata = {
  title: "Affiliate Disclosure | How LoveVerse Handles Affiliate Links",
  description:
    "Read how LoveVerse handles affiliate links, commissions, and sponsored content — including our commitment to editorial independence and reader-first recommendations.",
  alternates: {
    canonical: "https://www.myloveverse.com/affiliate-disclosure",
  },
  openGraph: {
    title: "Affiliate Disclosure | How LoveVerse Handles Affiliate Links",
    description:
      "Read how LoveVerse handles affiliate links, commissions, and sponsored content — including our commitment to editorial independence and reader-first recommendations.",
    url: "https://www.myloveverse.com/affiliate-disclosure",
    type: "website",
    siteName: "LoveVerse",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Affiliate Disclosure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Affiliate Disclosure | How LoveVerse Handles Affiliate Links",
    description:
      "Read how LoveVerse handles affiliate links, commissions, and sponsored content — including our commitment to editorial independence and reader-first recommendations.",
    images: ["/og/loveverse-og.jpg"],
  },
};

const sections = [
  {
    icon: Link2,
    title: "What This Policy Covers",
    content:
      "This page explains how LoveVerse handles affiliate links, commissions, and commercial relationships. It applies wherever LoveVerse links to retailers or services — for example, in gift guides, proposal ideas, or travel content. Transparency about commercial relationships is part of our editorial standards.",
  },
  {
    icon: BadgeDollarSign,
    title: "How Affiliate Links Work",
    content:
      "Some product and service links on LoveVerse may be affiliate links. If you click one of these links and make a purchase, we may earn a small commission from the retailer. This comes at no extra cost to you — the price you pay is the same whether or not you use our link. Affiliate links are disclosed in the content where they appear.",
  },
  {
    icon: HeartHandshake,
    title: "Our Commitment to Editorial Independence",
    content:
      "Recommendations on LoveVerse are made by our editorial team based on quality, meaning, usefulness, and reader trust — never by commercial incentive. We do not accept payment in exchange for positive coverage, a higher position in a list, or inclusion in our gift lists and guides. Commercial relationships never influence what we publish or how we rank recommendations.",
  },
  {
    icon: Scale,
    title: "Sponsored Content & Advertising",
    content:
      "LoveVerse does not currently publish paid sponsored articles or paid reviews. If we ever do, they will be clearly labelled as sponsored or advertising content and kept separate from editorial recommendations, following standard industry disclosure practices. The \"Featured Offer\" link in our site footer is a paid, monetized link and is marked as sponsored for search engines. It is an advertisement placement, not an editorial recommendation, and it does not influence how we research, rank, or review anything on LoveVerse.",
  },
  {
    icon: ShieldCheck,
    title: "How to Identify Affiliate Links",
    content:
      "Where an affiliate link is used, the surrounding text discloses it. On pages that may contain product links, you may also see a short note such as: \"LoveVerse may earn a commission on products purchased through links on this page, at no extra cost to you.\" If you are ever unsure whether a link is affiliated, you can assume it may be when it points to a retailer or marketplace.",
  },
  {
    icon: Mail,
    title: "Questions",
    content:
      "If you have questions about our affiliate relationships or commercial policies, please contact us through our Contact page. We are happy to explain how our monetization works and how it relates to the content we publish.",
  },
]

export default function AffiliateDisclosurePage() {
  return (
    <main className="min-h-screen bg-[#FAF8F7]">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F7] via-white to-[#FAF8F7] py-16 sm:py-24 lg:py-32">
        <div className="absolute top-10 right-0 w-[400px] h-[400px] bg-pink-200/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-rose-200/15 rounded-full blur-[100px]" />

        <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#F0E6E9] bg-white/80 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
              <BadgeDollarSign className="w-4 h-4 text-[#D16D8A]" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#D16D8A]">
                Affiliate Disclosure
              </span>
            </div>

            <h1 className="mt-8 text-[32px] sm:text-[52px] lg:text-[68px] font-black leading-[0.95] tracking-[-0.04em] text-[#09122C] text-center">
              How LoveVerse
              <span className="block mt-2 bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
                Handles Affiliate Links
              </span>
            </h1>

            <p className="mt-6 text-[15px] sm:text-lg lg:text-xl leading-relaxed text-[#5F6675] text-center">
              We believe in being open about how LoveVerse is funded. This page explains our
              affiliate relationships and our commitment to editorial independence.
              Last updated: September 2026.
            </p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ===== SECTIONS ===== */}
      <section className="pb-24">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <div
                key={section.title}
                className="group mb-12 sm:mb-16"
              >
                <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-[#F0E6E9] p-6 sm:p-8 lg:p-10 shadow-lg hover:shadow-2xl transition-all duration-500">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#FAF8F7] border border-[#F0E6E9] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#D16D8A]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#09122C] leading-tight">
                        {section.title}
                      </h2>
                      <p className="mt-4 sm:mt-5 text-[#5F6675] text-[14px] sm:text-base lg:text-lg leading-[1.8] sm:leading-[1.9]">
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
      <SectionDivider />

      {/* ===== CTA ===== */}
      <section className="pb-20">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] bg-[#09122C] p-8 sm:p-12 lg:p-16 text-center">
            <div className="relative max-w-4xl mx-auto">
              <h2 className="text-[24px] sm:text-[36px] lg:text-[48px] font-black text-white leading-[0.95] tracking-[-0.04em] text-center">
                Have a Question About Our Policies?
              </h2>
              <p className="mt-4 text-white/60 text-sm sm:text-base lg:text-lg mx-auto text-center">
                We are happy to answer questions about how LoveVerse is funded or how our
                recommendations are made.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-[#09122C] font-bold text-sm sm:text-base shadow-lg hover:scale-105 transition-all duration-300"
                >
                  <Mail className="w-4 h-4" />
                  Contact Us
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/editorial-policy"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm px-8 py-4 text-white font-bold text-sm sm:text-base hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                >
                  Editorial Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}