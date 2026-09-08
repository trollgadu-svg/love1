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
      "LoveVerse publishes proposal ideas, relationship advice, love letters, messages, quotes, date ideas, travel inspiration, and gift guides for couples. Topics are chosen based on questions we hear from readers, gaps in existing coverage, and seasonal moments readers care about (proposals, anniversaries, date nights, and celebrations). Content is planned by our in-house team and written to be useful, clear, and practical — not to rank for keywords at the expense of usefulness.",
  },
  {
    icon: ClipboardCheck,
    title: "Editorial Review Process",
    content:
      "Before anything is published, drafts are reviewed by the LoveVerse Editorial Team for accuracy, clarity, tone, and usefulness. The review is a human editorial review — we do not claim that licensed therapists or certified psychologists review every article, because that is not how we work. Where an article covers a sensitive topic (mental health, abuse, or clinical conditions), we keep it informational, avoid diagnosis, and encourage readers to seek qualified professional support.",
  },
  {
    icon: FilePen,
    title: "Research & Fact-Checking Approach",
    content:
      "Our writers research each topic using reliable published sources, official tourism and industry information, and established frameworks where relevant (for example, the Five Love Languages concept or Gottman research). When we state a specific fact, statistic, price, or location detail, we aim to cross-check it against a published source. Where current details change often — prices, availability, opening hours — we describe them as estimates and encourage readers to verify them directly before making plans.",
  },
  {
    icon: RotateCcw,
    title: "AI Usage Transparency",
    content:
      "Like many modern publishers, LoveVerse uses AI-assisted tools in parts of its production workflow — for example, brainstorming outlines, drafting example love letters or messages, or improving readability. All content that appears on the site goes through human editorial review before publication. We never present AI output as a named human author or as expert analysis, and AI is never credited as a reviewer, therapist, or professional expert. If a page is generated from AI in a way that materially affects how it should be read, we disclose that on the page itself.",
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
      "We welcome questions, suggestions, corrections, and story submissions. Reader feedback shapes the content we plan and helps us improve existing articles. You can reach us through the Contact page, submit a love story through Share Your Story, or use the feedback options on individual pages where available.",
  },
  {
    icon: CalendarCheck,
    title: "Update Policy",
    content:
      "We review and update content on a rolling basis. High-traffic guides are reviewed more frequently, and all content receives a periodic review to keep details current. Articles that contain time-sensitive information (prices, venues, travel details) show a last-updated note where practical. We also add new content throughout the year to reflect reader interest and seasonal moments.",
  },
]

export default function EditorialPolicyPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F7]">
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
    </main>
  );
}