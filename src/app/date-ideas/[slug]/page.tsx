import { notFound } from "next/navigation";
import { Metadata } from "next";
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

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return dateIdeas.map((idea) => ({
    slug: idea.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const idea = dateIdeas.find((item) => item.slug === slug);

  if (!idea) return {};

  const keywords = [
    idea.title,
    `${idea.title} for couples`,
    `romantic ${idea.title}`,
    "date ideas for couples",
    "romantic date ideas",
    "luxury date ideas",
    "anniversary date ideas",
    "romantic experiences",
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: idea.seoTitle,
    description: idea.seoDescription,
    image: idea.image,
    datePublished: new Date().toISOString(),
    dateModified: new Date().toISOString(),
    author: {
      "@type": "Organization",
      name: "LoveVerse",
    },
    publisher: {
      "@type": "Organization",
      name: "LoveVerse",
      logo: {
        "@type": "ImageObject",
        url: "https://myloveverse.com/LoveVerse.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://myloveverse.com/date-ideas/${idea.slug}`,
    },
  };

  const faqSchema = idea.faqs?.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: idea.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://myloveverse.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Date Ideas",
        item: "https://myloveverse.com/date-ideas",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: idea.title,
        item: `https://myloveverse.com/date-ideas/${idea.slug}`,
      },
    ],
  };

  const schemas: Record<string, unknown>[] = [articleSchema, breadcrumbSchema];
  if (faqSchema) schemas.push(faqSchema);

  return {
    title: idea.seoTitle,
    description: idea.seoDescription,
    keywords: keywords.join(", "),
    openGraph: {
      title: idea.seoTitle,
      description: idea.seoDescription,
      images: [
        {
          url: idea.image,
          width: 1200,
          height: 630,
          alt: idea.title,
        },
      ],
      url: `https://myloveverse.com/date-ideas/${idea.slug}`,
      type: "article",
      siteName: "LoveVerse",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: idea.seoTitle,
      description: idea.seoDescription,
      images: [idea.image],
    },
    alternates: {
      canonical: `https://myloveverse.com/date-ideas/${idea.slug}`,
    },
    other: {
      "application/ld+json": schemas.map((s) => JSON.stringify(s)),
    },
  };
}

export default async function DateIdeaPage({ params }: PageProps) {
  const { slug } = await params;
  const idea = dateIdeas.find((item) => item.slug === slug);

  if (!idea) {
    notFound();
  }

  return (
    <main className="bg-[#fffdf9] overflow-hidden">
      {/* HERO */}
      <DateIdeaDetailHero idea={idea} />

      {/* TRUST INDICATORS */}
      <DateIdeaTrustIndicators />

      {/* OVERVIEW */}
      <DateIdeaOverview idea={idea} />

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
      <section className="overflow-hidden">
        <DateIdeaGallery images={idea.gallery} />
      </section>

      {/* HIGHLIGHTS */}
      <DateIdeaHighlights highlights={idea.highlights} />

      {/* HOW TO PLAN THIS DATE */}
      {idea.howToPlan && <DateIdeaHowToPlan content={idea.howToPlan} />}

      {/* TIMELINE */}
      <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-rose-50/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black">
              Plan Your Day
            </span>

            <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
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

      {/* TIPS */}
      {idea.tips && idea.tips.length > 0 && <DateIdeaTips tips={idea.tips} />}

      {/* RICH CONTENT */}
      {idea.richContent && idea.richContent.length > 0 && (
        <DateIdeaRichContent sections={idea.richContent} idea={idea} />
      )}

      {/* FAQ */}
      {idea.faqs && idea.faqs.length > 0 && <DateIdeaFAQ faqs={idea.faqs} />}

      {/* QUOTE */}
      {idea.quote && <DateIdeaQuote quote={idea.quote} />}

      {/* INTERNAL LINKS */}
      <DateIdeaInternalLinks />

      {/* LUXURY TRAVEL DESTINATIONS */}
      <DateIdeaTravel />

      {/* RELATED DATE IDEAS */}
      <RelatedDateIdeas currentSlug={idea.slug} />

      {/* CTA */}
      <RomanticCTA />
    </main>
  );
}