import DatePracticalPlan from "@/components/dateIdeas/DatePracticalPlan";
import { notFound } from "next/navigation";
import type { Metadata, Viewport } from "next";
import { dateIdeas } from "@/data/dateIdeas";

import DateIdeaDetailHero from "@/components/dateIdeas/DateIdeaDetailHero";
import DateIdeaTrustIndicators from "@/components/dateIdeas/DateIdeaTrustIndicators";
import DateIdeaOverview from "@/components/dateIdeas/DateIdeaOverview";
import DateIdeaStoryIntro from "@/components/dateIdeas/DateIdeaStoryIntro";
import DateIdeaPerfectFor from "@/components/dateIdeas/DateIdeaPerfectFor";
import DateIdeaLastingMemories from "@/components/dateIdeas/DateIdeaLastingMemories";
import DateIdeaGallery from "@/components/dateIdeas/DateIdeaGallery";
import DateIdeaHighlights from "@/components/dateIdeas/DateIdeaHighlights";
import DateIdeaHowToPlan from "@/components/dateIdeas/DateIdeaHowToPlan";
import DateIdeaTimeline from "@/components/dateIdeas/DateIdeaTimeline";
import DateIdeaBudgetGuide from "@/components/dateIdeas/DateIdeaBudgetGuide";
import DateIdeaTips from "@/components/dateIdeas/DateIdeaTips";
import DateIdeaRichContent from "@/components/dateIdeas/DateIdeaRichContent";
import DateIdeaFAQ from "@/components/dateIdeas/DateIdeaFAQ";
import DateIdeaQuote from "@/components/dateIdeas/DateIdeaQuote";
import DateIdeaTravel from "@/components/dateIdeas/DateIdeaTravel";
import DateIdeaInternalLinks from "@/components/dateIdeas/DateIdeaInternalLinks";
import RelatedDateIdeas from "@/components/dateIdeas/RelatedDateIdeas";
import RomanticCTA from "@/components/dateIdeas/RomanticCTA";

import BreadcrumbNav from "@/components/editorial/BreadcrumbNav";
import ShareSection from "@/components/editorial/ShareSection";
import ReferencesSection from "@/components/editorial/ReferencesSection";

import {
  buildDateIdeaGraphSchema,
} from "@/lib/schema-builders";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

const BASE_URL = "https://www.myloveverse.com";

/* ------------------------------------------------------------------ */
/*  STATIC PARAMS                                                      */
/* ------------------------------------------------------------------ */

export async function generateStaticParams() {
  return dateIdeas.map((idea) => ({
    slug: idea.slug,
  }));
}

/* ------------------------------------------------------------------ */
/*  SEO METADATA — Full EEAT                                          */
/* ------------------------------------------------------------------ */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const idea = dateIdeas.find((item) => item.slug === slug);

  if (!idea) return {};

  const url = `${BASE_URL}/date-ideas/${idea.slug}`;
  const imageUrl = idea.image.startsWith("http")
    ? idea.image
    : `${BASE_URL}${idea.image}`;

  const keywords = [
    idea.title,
    `${idea.title} for couples`,
    `romantic ${idea.title}`,
    "date ideas for couples",
    "romantic date ideas",
    "luxury date ideas",
    "anniversary date ideas",
    "romantic experiences",
    "couple activities",
    "romantic getaways",
  ];

  if (idea.slug === "rainy-day-date-ideas") {
    keywords.push(
      "rainy day date ideas",
      "what to do on a rainy day with boyfriend",
      "date ideas for rainy days",
      "good dates for rainy days",
      "rainy day activities for couples",
      "rainy day date night ideas",
      "indoor date ideas for couples"
    );
  }

  return {
    metadataBase: new URL(BASE_URL),
    title: idea.seoTitle,
    description: idea.seoDescription,
    applicationName: "LoveVerse",
    creator: "LoveVerse Editorial Team",
    publisher: "LoveVerse",
    category: "Date Ideas",
    keywords,

    authors: [
      {
        name: "LoveVerse Editorial Team",
        url: `${BASE_URL}/authors/loveverse-editorial-team`,
      },
    ],

    alternates: {
      canonical: url,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    icons: {
      icon: "/favicon.png",
      apple: "/apple-touch-icon.png",
    },

    openGraph: {
      title: idea.seoTitle,
      description: idea.seoDescription,
      url,
      siteName: "LoveVerse",
      type: "article",
      locale: "en_US",
      publishedTime: "2026-06-01",
      modifiedTime: new Date().toISOString().split("T")[0],
      section: "Date Ideas",
      tags: keywords.slice(0, 10),

      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: idea.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: idea.seoTitle,
      description: idea.seoDescription,
      images: [imageUrl],
    },
  };
}

/* ------------------------------------------------------------------ */
/*  VIEWPORT                                                           */
/* ------------------------------------------------------------------ */

export const viewport: Viewport = {
  themeColor: "#FFFDF9",
};

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default async function DateIdeaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idea = dateIdeas.find((item) => item.slug === slug);

  if (!idea) {
    notFound();
  }

  const url = `${BASE_URL}/date-ideas/${idea.slug}`;

  /* ---- JSON-LD Schemas ---- */

  const graphSchema = buildDateIdeaGraphSchema(idea);

  /* ---- Breadcrumb items ---- */

  const breadcrumbItems = [
    { name: "Date Ideas", href: "/date-ideas" },
    { name: idea.title },
  ];

  return (
    <main
      className="bg-[#fffdf9] overflow-hidden"
      role="main"
      aria-label={`${idea.title} - Date Idea Guide`}
    >
      {/* ===== SCHEMA.ORG MARKUP — Single @graph ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }}
      />

      {/* ===== VISIBLE BREADCRUMB ===== */}
      <BreadcrumbNav items={breadcrumbItems} />

      {/* HERO - LCP Image loaded with high priority */}
      <DateIdeaDetailHero idea={idea} />
      <DatePracticalPlan slug={idea.slug} />

      {/* TRUST INDICATORS */}
      <DateIdeaTrustIndicators />

      {/* OVERVIEW */}
      <DateIdeaOverview idea={idea} />

      {/* QUICK IDEAS — Fast list before detailed guide */}
      {idea.quickIdeas && idea.quickIdeas.length > 0 && (
        <section
          id="quick-ideas"
          className="relative py-12 sm:py-16 lg:py-24 overflow-hidden"
          aria-labelledby="quick-ideas-heading"
        >
          <div className="absolute inset-0 bg-linear-to-b from-rose-50/50 to-transparent" />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="text-center mb-10 sm:mb-14">
              <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black">
                Quick Ideas
              </span>
              <h2
                id="quick-ideas-heading"
                className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]"
              >
                Quick {idea.title}
              </h2>
              <p className="mt-3 text-[#5A5552] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
                Looking for fast inspiration? Here are 10 quick {idea.title.toLowerCase()} you can plan right now.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
              {idea.quickIdeas.map((quickIdea, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-4 bg-white rounded-xl border border-[rgba(23,23,23,0.06)] shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#ff2f7b]/10 flex items-center justify-center text-[#ff2f7b] text-xs font-black">
                    {idx + 1}
                  </span>
                  <span className="text-[#171717] text-sm font-medium">
                    {quickIdea}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* STORY INTRO */}
      <DateIdeaStoryIntro idea={idea} />

      {/* LASTING MEMORIES - Editorial Block */}
      {idea.lastingMemories && (
        <DateIdeaLastingMemories content={idea.lastingMemories} />
      )}

      {/* PERFECT FOR */}
      {idea.perfectFor && idea.perfectFor.length > 0 && (
        <DateIdeaPerfectFor items={idea.perfectFor} />
      )}

      {/* GALLERY */}
      <section className="overflow-hidden" aria-label="Date idea gallery">
        <DateIdeaGallery images={idea.gallery} ideaTitle={idea.title} />
      </section>

      {/* HIGHLIGHTS */}
      <DateIdeaHighlights highlights={idea.highlights} />

      {/* HOW TO PLAN THIS DATE */}
      {idea.howToPlan && <DateIdeaHowToPlan content={idea.howToPlan} />}

      {/* TIMELINE */}
      <section
        className="relative py-12 sm:py-16 lg:py-24 overflow-hidden"
        aria-labelledby="timeline-heading"
      >
        <div className="absolute inset-0 bg-linear-to-b from-rose-50/50 to-transparent" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black">
              Plan Your Day
            </span>

            <h2
              id="timeline-heading"
              className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]"
            >
              Your Romantic Timeline
            </h2>
          </div>

          <DateIdeaTimeline timeline={idea.timeline} />
        </div>
      </section>

      {/* BUDGET GUIDE */}
      {idea.budgetGuide && idea.budgetGuide.length > 0 && (
        <DateIdeaBudgetGuide budgetGuide={idea.budgetGuide} />
      )}

      {/* COMPARISON TABLE */}
      {idea.comparisonTable && idea.comparisonTable.length > 0 && (
        <section
          id="comparison-table"
          className="relative py-12 sm:py-16 lg:py-24 overflow-hidden"
          aria-labelledby="comparison-heading"
        >
          <div className="absolute inset-0 bg-[#0a0a0f]" />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="text-center mb-10 sm:mb-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
                  Budget Comparison
                </span>
              </div>
              <h2
                id="comparison-heading"
                className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"
              >
                <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
                  {idea.title} Budget Comparison
                </span>
              </h2>
            </div>
            <div className="overflow-x-auto max-w-4xl mx-auto">
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">
                  {idea.title} comparison by budget, best option, and estimated time required
                </caption>
                <thead>
                  <tr className="border-b border-white/10">
                    <th scope="col" className="py-4 px-6 text-white/60 text-xs uppercase tracking-[0.2em] font-bold">Budget</th>
                    <th scope="col" className="py-4 px-6 text-white/60 text-xs uppercase tracking-[0.2em] font-bold">Best Idea</th>
                    <th scope="col" className="py-4 px-6 text-white/60 text-xs uppercase tracking-[0.2em] font-bold">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {idea.comparisonTable.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-4 px-6 text-white font-bold">{row.budget}</td>
                      <td className="py-4 px-6 text-white/70">{row.bestIdea}</td>
                      <td className="py-4 px-6 text-white/50">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* TIPS */}
      {idea.tips && idea.tips.length > 0 && <DateIdeaTips tips={idea.tips} />}

      {/* RICH CONTENT */}
      {idea.richContent && idea.richContent.length > 0 && (
        <DateIdeaRichContent sections={idea.richContent} idea={idea} />
      )}

      {/* PEOPLE ALSO ASK */}
      {idea.peopleAlsoAsk && idea.peopleAlsoAsk.length > 0 && (
        <section
          className="relative py-12 sm:py-16 lg:py-24 overflow-hidden"
          aria-labelledby="paa-heading"
        >
          <div className="absolute inset-0 bg-[#F6EEE7]" />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="text-center mb-10 sm:mb-14">
              <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black">
                People Also Ask
              </span>
              <h2
                id="paa-heading"
                className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]"
              >
                People Also Ask About {idea.title}
              </h2>
            </div>
            <div className="space-y-4 max-w-4xl mx-auto">
              {idea.peopleAlsoAsk.map((paa, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-[rgba(23,23,23,0.06)] shadow-sm"
                >
                  <h3 className="text-[#171717] text-base sm:text-lg font-bold mb-3">
                    {paa.question}
                  </h3>
                  <p className="text-[#5A5552] text-sm sm:text-base leading-relaxed">
                    {paa.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {idea.faqs && idea.faqs.length > 0 && <DateIdeaFAQ faqs={idea.faqs} />}

      {/* EEAT NOTE */}
      {idea.eeatNote && (
        <section className="relative py-8 sm:py-10 overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="max-w-4xl mx-auto p-4 sm:p-6 bg-[#F6EEE7] rounded-2xl border border-[rgba(183,110,121,0.15)]">
              <p className="text-[#5A5552] text-xs sm:text-sm leading-relaxed text-center italic">
                {idea.eeatNote}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* QUOTE */}
      {idea.quote && <DateIdeaQuote quote={idea.quote} />}

      {/* AUTHOR SECTION */}
      <section
        className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20"
        aria-labelledby="author-section-title"
      >
        <div className="max-w-[1000px] mx-auto">
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            About the Author
          </span>

          <div className="mt-10 border-t border-[rgba(23,23,23,0.08)] pt-10">
            {/* AUTHOR INFO */}
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-12">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#B76E79]/10 flex items-center justify-center">
                  <span className="text-[#B76E79] text-[24px] sm:text-[28px] font-black font-[Playfair Display]">
                    LV
                  </span>
                </div>
              </div>

              <div className="flex-1">
                <h2
                  id="author-section-title"
                  className="text-[#171717] text-[22px] sm:text-[26px] font-black tracking-[-0.01em]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  LoveVerse Editorial Team
                </h2>

                <p className="text-[#5A5552] text-[15px] sm:text-[16px] leading-[1.8] font-[Poppins] font-light mt-4">
                  The LoveVerse Editorial Team carefully curates and reviews every date idea
                  published on our platform. Each guide is crafted to help couples create
                  meaningful, memorable experiences together. Our team is committed to
                  celebrating romance and connection in all its beautiful forms.
                </p>

                <a
                  href="/authors/loveverse-editorial-team"
                  className="inline-block mt-6 text-[#B76E79] text-[11px] font-bold tracking-[0.15em] uppercase font-[Poppins] hover:opacity-70 transition-opacity duration-300"
                >
                  Meet Our Team →
                </a>
              </div>
            </div>

            {/* METADATA GRID */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 mt-14 border-t border-[rgba(23,23,23,0.08)] pt-10">
              <div>
                <p className="text-[#5A5552] text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins] mb-2">
                  Written By
                </p>
                <p className="text-[#171717] text-[15px] sm:text-[16px] font-semibold font-[Poppins]">
                  LoveVerse Editorial Team
                </p>
              </div>
              <div>
                <p className="text-[#5A5552] text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins] mb-2">
                  Reviewed By
                </p>
                <p className="text-[#171717] text-[15px] sm:text-[16px] font-semibold font-[Poppins]">
                  LoveVerse Editorial Team
                </p>
              </div>
              <div>
                <p className="text-[#5A5552] text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins] mb-2">
                  Last Updated
                </p>
                <p className="text-[#171717] text-[15px] sm:text-[16px] font-semibold font-[Poppins]">
                  {new Date().toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-[#5A5552] text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins] mb-2">
                  Reading Time
                </p>
                <p className="text-[#171717] text-[15px] sm:text-[16px] font-semibold font-[Poppins]">
                  {(() => {
                    // Calculate from ALL content for a more accurate reading time
                    const allContent = [
                      idea.storyIntro,
                      ...(idea.richContent?.map((s) => s.content) || []),
                      idea.lastingMemories || "",
                      idea.howToPlan || "",
                      ...(idea.faqs?.map((f) => `${f.question} ${f.answer}`) || []),
                      ...(idea.tips?.join(" ") || ""),
                      idea.quote || "",
                    ].filter(Boolean).join(" ");
                    const wordCount = allContent.split(/\s+/).filter(Boolean).length;
                    return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
                  })()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL STANDARDS SECTION */}
      <section
        className="bg-[#F6EEE7] py-16 sm:py-20 px-6 sm:px-12 lg:px-20"
        aria-labelledby="editorial-standards-title"
      >
        <div className="max-w-[1000px] mx-auto">
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            Editorial Standards
          </span>

          <h2
            id="editorial-standards-title"
            className="text-[#171717] text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.05] tracking-[-0.02em] font-black mt-4 mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our Commitment To Quality
          </h2>

          <p className="text-[#5A5552] text-[15px] sm:text-[16px] leading-[1.8] font-[Poppins] font-light">
            Every date idea on LoveVerse is researched, written, and reviewed by our editorial
            team to ensure accuracy, relevance, and romantic inspiration. We prioritize
            experiences that foster genuine connection and meaningful memories. Our content is
            regularly updated to reflect seasonal opportunities, new trends, and reader feedback.
            We believe in the power of intentional time together and are dedicated to helping
            couples create moments that matter.
          </p>
        </div>
      </section>

      {/* SHARE SECTION */}
      <ShareSection
        url={url}
        title={idea.title}
        description={idea.seoDescription}
        image={idea.image}
      />

      {/* INTERNAL LINKS */}
      <DateIdeaInternalLinks />

      {/* LUXURY TRAVEL DESTINATIONS */}
      <DateIdeaTravel />

      {/* RELATED DATE IDEAS */}
      <RelatedDateIdeas currentSlug={idea.slug} />

      {/* PREVIOUS / NEXT DATE IDEA NAVIGATION */}
      <nav
        className="bg-[#FFFDF9] py-16 sm:py-20 px-6 sm:px-12 lg:px-20"
        aria-label="Date idea navigation"
      >
        <div className="max-w-[1000px] mx-auto">
          {(() => {
            const currentIndex = dateIdeas.findIndex((d) => d.slug === idea.slug);
            const prev = currentIndex > 0 ? dateIdeas[currentIndex - 1] : null;
            const next = currentIndex < dateIdeas.length - 1 ? dateIdeas[currentIndex + 1] : null;

            if (!prev && !next) return null;

            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                {prev ? (
                  <Link
                    href={`/date-ideas/${prev.slug}`}
                    className="group flex items-start gap-5 p-6 sm:p-8 bg-[#F6EEE7] rounded-2xl hover:bg-[#EFE3DA] transition-colors duration-300"
                  >
                    <ChevronLeft
                      className="w-5 h-5 mt-1 text-[#B76E79] flex-shrink-0 group-hover:-translate-x-1 transition-transform duration-300"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="text-[#B76E79] text-[10px] font-bold tracking-[0.15em] uppercase font-[Poppins]">
                        Previous Date Idea
                      </span>
                      <p
                        className="text-[#171717] text-[16px] sm:text-[18px] font-black mt-2 leading-[1.2] tracking-[-0.01em]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {prev.title}
                      </p>
                    </div>
                  </Link>
                ) : (
                  <div />
                )}

                {next ? (
                  <Link
                    href={`/date-ideas/${next.slug}`}
                    className="group flex items-start gap-5 p-6 sm:p-8 bg-[#F6EEE7] rounded-2xl hover:bg-[#EFE3DA] transition-colors duration-300 text-right sm:text-left"
                  >
                    <div className="flex-1">
                      <span className="text-[#B76E79] text-[10px] font-bold tracking-[0.15em] uppercase font-[Poppins]">
                        Next Date Idea
                      </span>
                      <p
                        className="text-[#171717] text-[16px] sm:text-[18px] font-black mt-2 leading-[1.2] tracking-[-0.01em]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {next.title}
                      </p>
                    </div>
                    <ChevronRight
                      className="w-5 h-5 mt-1 text-[#B76E79] flex-shrink-0 group-hover:translate-x-1 transition-transform duration-300"
                      aria-hidden="true"
                    />
                  </Link>
                ) : (
                  <div />
                )}
              </div>
            );
          })()}
        </div>
      </nav>

      {/* REFERENCES */}
      <ReferencesSection
        story={{
          slug: idea.slug,
          category: "Date Ideas",
          title: idea.title,
          image: idea.image,
          excerpt: idea.excerpt,
          readingTime: "5 min",
          views: "1K",
          featured: false,
          seoTitle: idea.seoTitle,
          seoDescription: idea.seoDescription,
        }}
      />

      {/* CTA */}
      <RomanticCTA />
    </main>
  );
}