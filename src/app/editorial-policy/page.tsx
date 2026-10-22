import type { Metadata } from "next";
import {
  BookHeart,
  ClipboardCheck,
  FilePen,
  RotateCcw,
  MessageCircle,
  CalendarCheck,
  Shield,
  ArrowRight,
  Heart,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";

export const metadata: Metadata = {
  title: "Editorial Policy | How LoveVerse Creates & Reviews Content",
  description:
    "Read how LoveVerse creates, reviews, and fact-checks its articles, tools, guides, and romantic content — including our AI usage, corrections, and update policies.",
  alternates: {
    canonical: "https://www.myloveverse.com/editorial-policy",
  },
  openGraph: {
    title: "Editorial Policy | How LoveVerse Creates & Reviews Content",
    description:
      "Read how LoveVerse creates, reviews, and fact-checks its articles, tools, guides, and romantic content — including our AI usage, corrections, and update policies.",
    url: "https://www.myloveverse.com/editorial-policy",
    type: "website",
    siteName: "LoveVerse",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Editorial Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Editorial Policy | How LoveVerse Creates & Reviews Content",
    description:
      "Read how LoveVerse creates, reviews, and fact-checks its articles, tools, guides, and romantic content — including our AI usage, corrections, and update policies.",
    images: ["/og/loveverse-og.jpg"],
  },
};

const sections = [
  {
    icon: BookHeart,
    title: "How LoveVerse Creates Content",
    content:
      "LoveVerse publishes proposal ideas, relationship articles, love letters, messages, quotes, date ideas, travel inspiration, and gift guides under the LoveVerse Editorial Team byline. Our editorial standard is to answer a practical reader question with usable examples and context. Collections should help readers choose and adapt wording rather than repeat the same examples to increase page length.",
  },
  {
    icon: ClipboardCheck,
    title: "Editorial Review Process",
    content:
      "Our review standards cover clarity, usefulness, factual accuracy, attribution, and misleading claims. A team byline or editorial review is not clinical review or proof of professional credentials. Relationship and attachment content is informational, avoids diagnosis, and should direct readers to qualified professional support where appropriate. If a page contains an error, report its URL through Contact.",
  },
  {
    icon: FilePen,
    title: "Research & Fact-Checking Approach",
    content:
      "Specific facts should be supported by reliable sources, preferably primary research or official information from the relevant organization, venue, or tourism authority. A relationship framework is not a diagnosis or a guarantee of results. Prices, opening hours, permits, and availability can change; estimates are planning aids and readers should confirm details directly before booking. A destination guide does not imply an in-person visit unless the article explicitly says so.",
  },
  {
    icon: RotateCcw,
    title: "AI Usage Transparency",
    content:
      "LoveVerse uses AI-assisted tools in parts of its workflow, including outlines, example messages, and readability improvements. AI assistance is not evidence of accuracy, originality, or expertise. Our editorial standards require checking factual claims, attributed quotations, and practical recommendations. Tool outputs and example letters should be adapted to your own circumstances. Report unsupported claims or suspected attribution errors through Contact.",
  },
  {
    icon: CheckCircle,
    title: "Corrections Policy",
    content:
      "If you spot an error on LoveVerse — a factual mistake, a broken link, or outdated information — please tell us through our Contact page. Our team reviews reported errors, corrects confirmed inaccuracies, and, where it would help readers, notes the correction in the article. We take factual accuracy seriously and fix confirmed errors as quickly as we can.",
  },
  {
    icon: MessageCircle,
    title: "Reader Feedback Process",
    content:
      "For a correction, email loveverse.support@gmail.com with the page URL, the specific issue, and a supporting source where available. For a story inquiry, read /love-stories/submit before sending a short summary and obtain permission from the people involved. Editorial story inquiries are separate from the optional custom surprise page service. Sending a story does not guarantee publication.",
  },
  {
    icon: CalendarCheck,
    title: "Update Policy",
    content:
      "We update pages when details change or errors are confirmed. A last-updated date should reflect a meaningful content change rather than a new site build. Not every guide is checked daily, and time-sensitive details may become outdated. Verify prices, venue rules, and travel requirements directly before acting on them.",
  },
]

export default function EditorialPolicyPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F7]">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F7] via-white to-[#FAF8F7] py-16 sm:py-24 lg:py-32">
        <div className="absolute top-10 right-0 w-[400px] h-[400px] bg-pink-200/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-rose-200/15 rounded-full blur-[100px]" />

        <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#F0E6E9] bg-white/80 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
              <BookHeart className="w-4 h-4 text-[#D16D8A]" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#D16D8A]">
                Editorial Policy
              </span>
            </div>

            <h1 className="mt-8 text-[32px] sm:text-[52px] lg:text-[68px] font-black leading-[0.95] tracking-[-0.04em] text-[#09122C] text-center">
              How LoveVerse
              <span className="block mt-2 bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
                Creates & Reviews Content
              </span>
            </h1>

            <p className="mt-6 text-[15px] sm:text-lg lg:text-xl leading-relaxed text-[#5F6675] text-center">
              This policy explains how LoveVerse plans, writes, reviews, and updates its content,
              and how we handle accuracy, AI tools, corrections, and reader feedback.
              Last updated: October 23, 2026.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm font-semibold text-[#8A3C55]">
              <Link className="underline underline-offset-4" href="/love-stories/submit">Story submission guidelines</Link>
              <Link className="underline underline-offset-4" href="/affiliate-disclosure">Affiliate disclosure</Link>
              <Link className="underline underline-offset-4" href="/contact">Report a correction</Link>
            </div>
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

      {/* ===== RELATED PAGES ===== */}
      <section className="pb-20">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-[28px] sm:text-[40px] lg:text-[48px] font-black text-[#09122C] tracking-[-0.04em] leading-[0.95] text-center">
              Related Reading
            </h2>
            <p className="mt-4 text-[#5F6675] text-base sm:text-lg text-center">
              Learn more about who creates LoveVerse content and how to reach us.
            </p>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/authors/loveverse-editorial-team"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#09122C] px-8 py-4 text-white font-bold text-sm sm:text-base shadow-lg hover:scale-105 transition-all duration-300"
            >
              <Heart className="w-4 h-4 text-[#E8A0BF]" />
              Meet the Editorial Team
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/about"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F0E6E9] bg-white/80 backdrop-blur-sm px-8 py-4 text-[#09122C] font-bold text-sm sm:text-base hover:bg-white transition-all duration-300"
            >
              About LoveVerse
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F0E6E9] bg-white/80 backdrop-blur-sm px-8 py-4 text-[#09122C] font-bold text-sm sm:text-base hover:bg-white transition-all duration-300"
            >
              <Shield className="w-4 h-4 text-[#D16D8A]" />
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}