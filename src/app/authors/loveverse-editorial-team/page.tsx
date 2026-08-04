import type { Metadata } from "next";
import Link from "next/link";
import { proposalIdeas } from "@/data/proposalIdeas"
import { getSEOTitle } from '@/lib/seo-utils';
import { memo } from "react";

// ─── Static Data ────────────────────────────────────────────────────────────

const SITE_URL = "https://www.myloveverse.com";
const PAGE_URL = `${SITE_URL}/authors/loveverse-editorial-team`;
const LOGO_URL = `${SITE_URL}/logo.png`;
const SITE_NAME = "LoveVerse";

const optimizedTitle = getSEOTitle(__filename);

const expertise = [
  {
    title: optimizedTitle || "LoveVerse Editorial Team | Relationship & Wedding Experts | LoveVerse",
    desc: "200+ detailed proposal guides covering every style, budget, and destination.",
  },
  {
    title: "Relationship Advice",
    desc: "Expert-backed guidance on communication, commitment, and building lasting partnerships.",
  },
  {
    title: "Wedding Planning",
    desc: "Comprehensive resources for engagement announcements, wedding planning, and celebrations.",
  },
  {
    title: "Romantic Travel",
    desc: "Curated destination guides for proposals, honeymoons, and romantic getaways worldwide.",
  },
] as const;

const trustIndicators = [
  "✓ Expert Reviewed",
  "✓ Updated Regularly",
  "✓ Relationship Specialists",
  "✓ Wedding Planning Experts",
] as const;

const stats = [
  { value: "200+", label: "Proposal Guides" },
  { value: "500+", label: "Relationship Articles" },
  { value: "1000+", label: "Romantic Quotes" },
  { value: "Weekly", label: "Updated Content" },
] as const;

const editorialProcess = [
  {
    title: "Research",
    desc: "Every guide begins with thorough research across industry sources, expert interviews, and real-couple experiences.",
  },
  {
    title: "Fact Checking",
    desc: "All statistics, claims, and recommendations are verified against authoritative sources before publication.",
  },
  {
    title: "Expert Review",
    desc: "Content is reviewed by wedding planners, relationship counselors, or industry professionals.",
  },
  {
    title: "Regular Updates",
    desc: "Guides are reviewed and updated regularly to reflect the latest trends, pricing, and best practices.",
  },
  {
    title: "Source Verification",
    desc: "We cite and link to reputable sources including WeddingWire, The Knot, Brides, and academic research.",
  },
  {
    title: "Editorial Independence",
    desc: "Our content is independently researched and written. We do not accept payment for positive coverage.",
  },
] as const;

const trustedSources = [
  { name: "WeddingWire", url: "https://www.weddingwire.com" },
  { name: "The Knot", url: "https://www.theknot.com" },
  { name: "Brides", url: "https://www.brides.com" },
  { name: "Psychology Today", url: "https://www.psychologytoday.com" },
  { name: "American Psychological Association", url: "https://www.apa.org" },
  {
    name: "Journal of Marriage and Family",
    url: "https://onlinelibrary.wiley.com/journal/17413737",
  },
] as const;

const contentStandards = [
  "Researched using authoritative sources",
  "Reviewed by industry professionals",
  "Updated regularly to maintain accuracy",
  "Fact-checked before publication",
  "Written for readers first, not search engines",
] as const;

const trustReasons = [
  {
    title: "Editorial Standards",
    desc: "Every piece of content follows a strict editorial framework: research, outline, expert review, and publication.",
  },
  {
    title: "Independent Research",
    desc: "Our team conducts independent research, consulting real couples, wedding planners, and relationship experts.",
  },
  {
    title: "Regular Updates",
    desc: "We continuously review and refresh our content to ensure it remains accurate, relevant, and helpful.",
  },
  {
    title: "Expert Review",
    desc: "Content is reviewed by qualified professionals before publication to ensure accuracy and reliability.",
  },
  {
    title: "Reader Focus",
    desc: "Every guide is written to genuinely help readers plan meaningful moments, not to manipulate search rankings.",
  },
] as const;

const faqItems = [
  {
    question: "Who writes LoveVerse articles?",
    answer:
      "LoveVerse articles are written by our editorial team — a group of relationship enthusiasts, wedding industry professionals, and content specialists with backgrounds in event planning, relationship counseling, journalism, and digital media.",
  },
  {
    question: "How often are articles updated?",
    answer:
      "We review and update our articles on a regular basis to ensure accuracy and relevance. High-traffic guides are reviewed quarterly, while all content receives an annual review at minimum.",
  },
  {
    question: "How do you verify proposal advice?",
    answer:
      "Our proposal advice is verified through multiple channels: consultation with professional wedding planners, research of industry standards, feedback from real couples, and cross-referencing with authoritative sources like The Knot and WeddingWire.",
  },
  {
    question: "Can readers trust LoveVerse?",
    answer:
      "Yes. LoveVerse is committed to editorial independence, expert review, and transparent sourcing. We do not accept payment for positive coverage, and every guide is written with the reader's best interest as the top priority.",
  },
  {
    question: "How can readers contact LoveVerse?",
    answer:
      "Readers can reach us through our Contact page or learn more about our mission on the About page. We welcome feedback, suggestions, and questions from our community.",
  },
] as const;

const internalLinks = [
  { href: "/proposal-ideas", label: "Proposal Ideas" },
  { href: "/quotes/love-proposal-quotes", label: "Proposal Quotes" },
  { href: "/love-stories", label: "Love Stories" },
  { href: "/relationship-advice", label: "Relationship Advice" },
  { href: "/love-games/love-calculator", label: "Love Calculator" },
  { href: "/quotes/marriage-quotes", label: "Marriage Quotes" },
  { href: "/date-ideas", label: "Date Ideas" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
] as const;

// ─── Metadata ───────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    optimizedTitle || "LoveVerse Editorial Team | Relationship Experts & Wedding Planning Specialists",
  description:
    "Meet the LoveVerse Editorial Team — relationship experts, wedding planners, and proposal specialists dedicated to helping you create the perfect engagement moment with expert-backed, independently researched guides.",
  applicationName: SITE_NAME,
  authors: [{ name: "LoveVerse Editorial Team", url: PAGE_URL }],
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  category: "Relationships",
  keywords: [
    "LoveVerse editorial team",
    "relationship experts",
    "wedding planners",
    "proposal specialists",
    "engagement planning",
    "relationship advice",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "LoveVerse Editorial Team | Relationship Experts & Wedding Planning Specialists",
    description:
      "Meet the LoveVerse Editorial Team — relationship experts, wedding planners, and proposal specialists dedicated to helping you create the perfect engagement moment.",
    url: PAGE_URL,
    siteName: SITE_NAME,
    type: "profile",
    locale: "en_US",
    images: [
      {
        url: LOGO_URL,
        width: 512,
        height: 512,
        alt: "LoveVerse Editorial Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LoveVerse Editorial Team | Relationship Experts & Wedding Planning Specialists",
    description:
      "Meet the LoveVerse Editorial Team — relationship experts, wedding planners, and proposal specialists.",
    images: [LOGO_URL],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-video-preview": -1,
    "max-snippet": -1,
  },
  other: {
    "theme-color": "#B76E79",
  },
};

// ─── Schema ─────────────────────────────────────────────────────────────────

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LoveVerse Editorial Team",
  url: SITE_URL,
  logo: LOGO_URL,
  description:
    "The LoveVerse Editorial Team is a group of relationship experts, wedding planners, and proposal specialists dedicated to helping couples create unforgettable engagement moments.",
  foundingDate: "2023",
  sameAs: [
    `${SITE_URL}/about`,
    SITE_URL,
  ],
  knowsAbout: [
    "Marriage Proposals",
    "Relationship Advice",
    "Wedding Planning",
    "Romantic Getaways",
    "Engagement Planning",
  ],
};

const webpageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "LoveVerse Editorial Team | Relationship Experts & Wedding Planning Specialists",
  url: PAGE_URL,
  description:
    "Meet the LoveVerse Editorial Team — relationship experts, wedding planners, and proposal specialists dedicated to helping you create the perfect engagement moment.",
  inLanguage: "en-US",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: LOGO_URL,
  },
  publisher: {
    "@type": "Organization",
    name: "LoveVerse Editorial Team",
    logo: {
      "@type": "ImageObject",
      url: LOGO_URL,
    },
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "LoveVerse Editorial Team",
      item: PAGE_URL,
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const combinedSchema = {
  "@context": "https://schema.org",
  "@graph": [organizationSchema, webpageSchema, breadcrumbSchema, faqSchema],
};

// ─── Components ─────────────────────────────────────────────────────────────

const TrustIndicators = memo(function TrustIndicators() {
  return (
    <div className="mt-6 flex flex-wrap justify-center gap-3">
      {trustIndicators.map((indicator) => (
        <span
          key={indicator}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#B76E79]/5 px-4 py-1.5 text-[12px] font-medium text-[#B76E79] tracking-wide"
        >
          {indicator}
        </span>
      ))}
    </div>
  );
});

const StatsSection = memo(function StatsSection() {
  return (
    <section aria-labelledby="stats-heading">
      <div className="mt-16 border-t border-[#171717]/10 pt-12">
        <h2
          id="stats-heading"
          className="font-['Playfair_Display'] text-[28px] font-bold text-[#171717]"
        >
          LoveVerse by the Numbers
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 text-center"
            >
              <div className="font-['Playfair_Display'] text-[32px] font-bold text-[#B76E79]">
                {stat.value}
              </div>
              <div className="mt-1 text-[13px] font-medium text-[#4a4a4a] uppercase tracking-[0.1em]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

const EditorialProcessSection = memo(function EditorialProcessSection() {
  return (
    <section aria-labelledby="process-heading">
      <div className="mt-12 border-t border-[#171717]/10 pt-12">
        <h2
          id="process-heading"
          className="font-['Playfair_Display'] text-[28px] font-bold text-[#171717]"
        >
          Our Editorial Process
        </h2>
        <p className="mt-4 text-[16px] leading-[1.9] text-[#4a4a4a]">
          Every guide on LoveVerse follows a rigorous editorial process designed
          to ensure accuracy, usefulness, and trustworthiness. Here is how we
          create content you can rely on.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {editorialProcess.map((step) => (
            <div
              key={step.title}
              className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5"
            >
              <h3 className="font-['Playfair_Display'] text-[16px] font-bold text-[#171717]">
                {step.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#4a4a4a]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

const SourcesSection = memo(function SourcesSection() {
  return (
    <section aria-labelledby="sources-heading">
      <div className="mt-12 border-t border-[#171717]/10 pt-12">
        <h2
          id="sources-heading"
          className="font-['Playfair_Display'] text-[28px] font-bold text-[#171717]"
        >
          Sources We Trust
        </h2>
        <p className="mt-4 text-[16px] leading-[1.9] text-[#4a4a4a]">
          We rely on authoritative sources to ensure our content is accurate,
          current, and trustworthy. Below are some of the organizations and
          publications we reference.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {trustedSources.map((source) => (
            <li key={source.name}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#B76E79]/10 bg-[#FFF9F5] px-4 py-3 text-[14px] font-medium text-[#4a4a4a] transition-colors duration-200 hover:border-[#B76E79]/30 hover:text-[#B76E79]"
              >
                <svg
                  className="h-3.5 w-3.5 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                {source.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});

const ContentStandardsSection = memo(function ContentStandardsSection() {
  return (
    <section aria-labelledby="standards-heading">
      <div className="mt-12 border-t border-[#171717]/10 pt-12">
        <h2
          id="standards-heading"
          className="font-['Playfair_Display'] text-[28px] font-bold text-[#171717]"
        >
          Our Content Standards
        </h2>
        <p className="mt-4 text-[16px] leading-[1.9] text-[#4a4a4a]">
          Every article on LoveVerse meets the following standards before it
          reaches our readers.
        </p>
        <ul className="mt-6 space-y-3">
          {contentStandards.map((standard) => (
            <li
              key={standard}
              className="flex items-start gap-3 text-[15px] leading-[1.7] text-[#4a4a4a]"
            >
              <svg
                className="mt-0.5 h-5 w-5 shrink-0 text-[#B76E79]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {standard}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});

const TrustSection = memo(function TrustSection() {
  return (
    <section aria-labelledby="trust-heading">
      <div className="mt-12 border-t border-[#171717]/10 pt-12">
        <h2
          id="trust-heading"
          className="font-['Playfair_Display'] text-[28px] font-bold text-[#171717]"
        >
          Why You Can Trust LoveVerse
        </h2>
        <p className="mt-4 text-[16px] leading-[1.9] text-[#4a4a4a]">
          We take our responsibility to readers seriously. Here is why LoveVerse
          is a source you can rely on for relationship and wedding planning
          advice.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {trustReasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5"
            >
              <h3 className="font-['Playfair_Display'] text-[16px] font-bold text-[#171717]">
                {reason.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#4a4a4a]">
                {reason.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

const FaqSection = memo(function FaqSection() {
  return (
    <section aria-labelledby="faq-heading">
      <div className="mt-12 border-t border-[#171717]/10 pt-12">
        <h2
          id="faq-heading"
          className="font-['Playfair_Display'] text-[28px] font-bold text-[#171717]"
        >
          Frequently Asked Questions
        </h2>
        <div className="mt-8 space-y-4">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] transition-colors duration-200 hover:border-[#B76E79]/20"
            >
              <summary className="flex cursor-pointer items-center justify-between px-6 py-4 text-[15px] font-semibold text-[#171717] transition-colors duration-200 hover:text-[#B76E79]">
                <span>{item.question}</span>
                <svg
                  className="h-4 w-4 shrink-0 text-[#B76E79] transition-transform duration-200 group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </summary>
              <div className="border-t border-[#B76E79]/10 px-6 py-4 text-[14px] leading-[1.8] text-[#4a4a4a]">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
});

const InternalLinksSection = memo(function InternalLinksSection() {
  return (
    <section aria-labelledby="explore-heading">
      <div className="mt-12 border-t border-[#171717]/10 pt-12">
        <h2
          id="explore-heading"
          className="font-['Playfair_Display'] text-[28px] font-bold text-[#171717]"
        >
          Explore More on LoveVerse
        </h2>
        <p className="mt-4 text-[16px] leading-[1.9] text-[#4a4a4a]">
          Discover more resources to help you plan the perfect proposal and build
          a lasting relationship.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {internalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#B76E79]/20 px-4 py-2 text-[13px] font-medium text-[#4a4a4a] transition-colors duration-200 hover:border-[#B76E79]/40 hover:text-[#B76E79]"
            >
              {link.label}
              <svg
                className="h-3 w-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
});

const ContactSection = memo(function ContactSection() {
  return (
    <section aria-labelledby="contact-heading">
      <div className="mt-12 border-t border-[#171717]/10 pt-12">
        <h2
          id="contact-heading"
          className="font-['Playfair_Display'] text-[28px] font-bold text-[#171717]"
        >
          Get in Touch
        </h2>
        <p className="mt-4 text-[16px] leading-[1.9] text-[#4a4a4a]">
          Have a question, suggestion, or feedback? We would love to hear from
          you. Reach out through our Contact page or learn more about our mission.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#B76E79] text-white px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 hover:bg-[#a05e69]"
          >
            Contact Us
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full border border-[#B76E79]/30 text-[#B76E79] px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 hover:bg-[#B76E79]/5"
          >
            About LoveVerse
          </Link>
        </div>
      </div>
    </section>
  );
});

// ─── Page Component ─────────────────────────────────────────────────────────

export default function AuthorPage() {
  const totalProposals = proposalIdeas.length;

  const expertiseWithCount = expertise.map((area) => ({
    ...area,
    desc:
      area.title === "Proposal Planning"
        ? `${totalProposals}+ detailed proposal guides covering every style, budget, and destination.`
        : area.desc,
  }));

  return (
    <main className="bg-[#FFFDF9] pt-[140px] pb-32">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedSchema) }}
      />

      <div className="mx-auto max-w-[800px] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-[12px] text-[#4a4a4a]/50">
            <li>
              <Link
                href="/"
                className="transition-colors duration-200 hover:text-[#B76E79]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#4a4a4a]/30">
              /
            </li>
            <li className="font-medium text-[#B76E79]" aria-current="page">
              LoveVerse Editorial Team
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="text-center">
          <div className="mb-6 inline-flex h-24 w-24 items-center justify-center rounded-full bg-[#B76E79]/10">
            <span className="text-3xl font-bold text-[#B76E79]" aria-hidden="true">
              LV
            </span>
          </div>
          <h1 className="font-['Playfair_Display'] text-[36px] font-bold leading-[1.05] text-[#171717] sm:text-[48px]">
            LoveVerse Editorial Team
          </h1>
          <p className="mx-auto mt-4 max-w-[600px] text-[16px] leading-[1.8] text-[#4a4a4a]">
            Relationship experts, wedding planners, and proposal specialists
            dedicated to helping you create the perfect engagement moment.
          </p>
          <TrustIndicators />
        </header>

        {/* Stats */}
        <StatsSection />

        {/* About Us */}
        <section aria-labelledby="about-heading">
          <div className="mt-12 border-t border-[#171717]/10 pt-12">
            <h2
              id="about-heading"
              className="font-['Playfair_Display'] text-[28px] font-bold text-[#171717]"
            >
              About Us
            </h2>
            <p className="mt-4 text-[16px] leading-[1.9] text-[#4a4a4a]">
              The LoveVerse Editorial Team is a dedicated group of relationship
              enthusiasts, wedding industry professionals, and content
              specialists who believe every love story deserves the perfect
              beginning. With backgrounds in event planning, relationship
              counseling, journalism, and digital media, we bring decades of
              combined experience to every guide we publish.
            </p>
            <p className="mt-4 text-[16px] leading-[1.9] text-[#4a4a4a]">
              Our team has helped thousands of couples plan their proposals
              through carefully researched, actionable advice. We work directly
              with wedding planners, photographers, and real couples to ensure
              our content reflects the latest trends, practical realities, and
              timeless romantic principles.
            </p>
          </div>
        </section>

        {/* Expertise */}
        <section aria-labelledby="expertise-heading">
          <div className="mt-12 border-t border-[#171717]/10 pt-12">
            <h2
              id="expertise-heading"
              className="font-['Playfair_Display'] text-[28px] font-bold text-[#171717]"
            >
              Our Expertise
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {expertiseWithCount.map((area) => (
                <div
                  key={area.title}
                  className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6"
                >
                  <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-[#4a4a4a]">
                    {area.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Editorial Process */}
        <EditorialProcessSection />

        {/* Content Standards */}
        <ContentStandardsSection />

        {/* Sources We Trust */}
        <SourcesSection />

        {/* Why Trust Us */}
        <TrustSection />

        {/* FAQ */}
        <FaqSection />

        {/* Internal Links */}
        <InternalLinksSection />

        {/* Contact */}
        <ContactSection />

        {/* Content CTA */}
        <div className="mt-12 border-t border-[#171717]/10 pt-12">
          <h2 className="font-['Playfair_Display'] text-[28px] font-bold text-[#171717]">
            Our Content
          </h2>
          <p className="mt-4 text-[16px] leading-[1.9] text-[#4a4a4a]">
            Every guide on LoveVerse follows a rigorous editorial process:
            research, outline, writing, expert review, and regular updates. We
            cite industry sources including WeddingWire, The Knot, and Brides,
            and we consult real wedding planners to ensure accuracy.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/proposal-ideas"
              className="inline-flex items-center gap-2 rounded-full bg-[#B76E79] px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.15em] text-white transition-colors duration-200 hover:bg-[#a05e69]"
            >
              Browse Proposal Ideas
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[#B76E79]/30 px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.15em] text-[#B76E79] transition-colors duration-200 hover:bg-[#B76E79]/5"
            >
              About LoveVerse
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}