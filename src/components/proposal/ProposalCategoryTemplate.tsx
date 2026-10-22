import ProposalReadiness from "./ProposalReadiness";
import Link from "next/link";
import { proposalIdeas } from "@/data/proposalIdeas";
import ProposalCard from "@/components/proposal/ProposalCard";
import { ArrowLeft, ArrowRight, CheckCircle, MapPin, Calendar, DollarSign, AlertTriangle, Lightbulb, Star, ChevronRight, Home } from "lucide-react";
import type { ProposalCategoryConfig, ProposalCategoryId } from "@/data/proposalCategories";
import { proposalCategories as allCategories, getRelatedCategories } from "@/data/proposalCategories";

interface ProposalCategoryTemplateProps {
  category: ProposalCategoryConfig;
}

function BreadcrumbJsonLd({ items }: { items: Array<{ name: string; href: string }> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: item.href,
          })),
        }),
      }}
    />
  );
}

function CollectionPageJsonLd({ category }: { category: ProposalCategoryConfig }) {
  const filtered = proposalIdeas.filter((p) => category.filterFn(p.category));
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: category.metadata.title,
          description: category.metadata.description,
          url: category.metadata.canonical,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: filtered.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: `https://www.myloveverse.com/proposal-ideas/${item.slug}`,
            })),
          },
        }),
      }}
    />
  );
}

function FaqJsonLd({ faqs }: { faqs: Array<{ question: string; answer: string }> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }),
      }}
    />
  );
}

function BreadcrumbNav({ category }: { category: ProposalCategoryConfig }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#655560]/70">
        <li>
          <Link href="/" className="inline-flex items-center gap-1 hover:text-[#8c2548] transition-colors">
            <Home size={14} />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        <li className="flex items-center gap-1.5">
          <ChevronRight size={12} className="text-[#655560]/40" />
          <Link href="/proposal-ideas" className="hover:text-[#8c2548] transition-colors">
            Proposal Ideas
          </Link>
        </li>
        <li className="flex items-center gap-1.5">
          <ChevronRight size={12} className="text-[#655560]/40" />
          <span className="text-[#8c2548] font-medium" aria-current="page">
            {category.heading}
          </span>
        </li>
      </ol>
    </nav>
  );
}

function SectionHeader({ id, title, icon: Icon }: { id: string; title: string; icon?: React.ComponentType<{ className?: string }> }) {
  return (
    <h2
      id={id}
      className="flex items-center gap-3 font-['Playfair_Display'] text-[28px] sm:text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-[#09122C] mb-8"
    >
      {Icon && <Icon className="text-[#B76E79]" />}
      {title}
    </h2>
  );
}

function QuickFactsSection({ facts }: { facts: Array<{ label: string; value: string }> }) {
  return (
    <section aria-labelledby="quick-facts-heading" className="mb-16">
      <SectionHeader id="quick-facts-heading" title="Quick Facts" icon={Star} />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="rounded-xl border border-[#171717]/8 bg-white/90 p-5 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]/70 mb-2">
              {fact.label}
            </p>
            <p className="text-[15px] font-medium text-[#09122C] leading-snug">
              {fact.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PlanningTipsSection({ tips, icon: Icon }: { tips: string[]; icon?: React.ComponentType<{ className?: string }> }) {
  return (
    <section aria-labelledby="planning-tips-heading" className="mb-16">
      <SectionHeader id="planning-tips-heading" title="Planning Tips" icon={Icon || Lightbulb} />
      <div className="grid gap-4 sm:grid-cols-2">
        {tips.map((tip, i) => (
          <div key={i} className="flex gap-3 rounded-xl border border-[#171717]/8 bg-white/90 p-5">
            <CheckCircle size={18} className="mt-0.5 shrink-0 text-[#B76E79]" />
            <p className="text-[15px] leading-[1.7] text-[#655560]">{tip}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function BestLocationsSection({ locations, icon: Icon }: { locations: string[]; icon?: React.ComponentType<{ className?: string }> }) {
  return (
    <section aria-labelledby="best-locations-heading" className="mb-16">
      <SectionHeader id="best-locations-heading" title="Best Locations" icon={Icon || MapPin} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((loc, i) => (
          <div
            key={i}
            className="rounded-xl border border-[#171717]/8 bg-white/90 p-5 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#B76E79]/10 text-[13px] font-bold text-[#B76E79] mb-3">
              {i + 1}
            </span>
            <p className="text-[14px] leading-[1.7] text-[#655560]">{loc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function BudgetSection({ ranges, icon: Icon }: { ranges: string[]; icon?: React.ComponentType<{ className?: string }> }) {
  return (
    <section aria-labelledby="budget-heading" className="mb-16">
      <SectionHeader id="budget-heading" title="Budget Guide" icon={Icon || DollarSign} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ranges.map((range, i) => (
          <div
            key={i}
            className="rounded-xl border border-[#171717]/8 bg-white/90 p-5 shadow-sm"
          >
            <p className="text-[14px] leading-[1.7] text-[#655560]">{range}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function BestSeasonsSection({ seasons, icon: Icon }: { seasons: string[]; icon?: React.ComponentType<{ className?: string }> }) {
  return (
    <section aria-labelledby="best-seasons-heading" className="mb-16">
      <SectionHeader id="best-seasons-heading" title="Best Seasons" icon={Icon || Calendar} />
      <div className="grid gap-4 sm:grid-cols-3">
        {seasons.map((season, i) => (
          <div
            key={i}
            className="rounded-xl border border-[#171717]/8 bg-white/90 p-5 shadow-sm"
          >
            <p className="text-[14px] leading-[1.7] text-[#655560]">{season}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function MistakesSection({ mistakes, icon: Icon }: { mistakes: string[]; icon?: React.ComponentType<{ className?: string }> }) {
  return (
    <section aria-labelledby="mistakes-heading" className="mb-16">
      <SectionHeader id="mistakes-heading" title="Mistakes to Avoid" icon={Icon || AlertTriangle} />
      <div className="grid gap-4 sm:grid-cols-2">
        {mistakes.map((mistake, i) => (
          <div key={i} className="flex gap-3 rounded-xl border border-[#171717]/8 bg-white/90 p-5">
            <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#c4841d]" />
            <p className="text-[15px] leading-[1.7] text-[#655560]">{mistake}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FaqSection({ faqs }: { faqs: Array<{ question: string; answer: string }> }) {
  return (
    <section aria-labelledby="faq-heading" className="mb-16">
      <SectionHeader id="faq-heading" title="Frequently Asked Questions" />
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <details
            key={i}
            className="group rounded-xl border border-[#171717]/10 bg-white p-6 cursor-pointer"
          >
            <summary className="flex items-center justify-between text-[16px] font-semibold text-[#09122C] list-none">
              <span>{faq.question}</span>
              <span className="text-[#B76E79] transition-transform duration-300 group-open:rotate-45 shrink-0 ml-4">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 0V16M0 8H16" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
            </summary>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#655560]">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function RelatedCategoriesSection({ currentId }: { currentId: ProposalCategoryId }) {
  const related = getRelatedCategories(currentId).slice(0, 4);
  return (
    <section aria-labelledby="related-categories-heading" className="mb-16 border-t border-[#171717]/10 pt-16">
      <SectionHeader id="related-categories-heading" title="Related Proposal Categories" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {related.map((cat) => (
          <Link
            key={cat.id}
            href={`/proposal-ideas/${cat.slug}`}
            className="group flex flex-col items-center justify-center p-6 bg-white rounded-xl border border-[#171717]/5 shadow-sm hover:shadow-md hover:border-[#B76E79]/30 transition-all duration-300 text-center"
          >
            <cat.icon className="text-[#B76E79] mb-3" size={28} />
            <span className="text-[13px] font-semibold text-[#171717]/80 group-hover:text-[#B76E79] transition-colors duration-300">
              {cat.title}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function InternalLinksSection() {
  const links = [
    { label: "Proposal Quotes", href: "/quotes/love-proposal-quotes" },
    { label: "Proposal Gifts", href: "/gifts/proposal-gifts" },
    { label: "Love Calculator", href: "/love-games/love-calculator" },
    { label: "Marriage Quotes", href: "/quotes/marriage-quotes" },
    { label: "Date Ideas", href: "/date-ideas" },
    { label: "Proposal Letters", href: "/love-letters" },
    { label: "All Proposal Ideas", href: "/proposal-ideas" },
    { label: "Love Stories", href: "/love-stories" },
  ];

  return (
    <section aria-labelledby="internal-links-heading" className="mb-16 border-t border-[#171717]/10 pt-16">
      <SectionHeader id="internal-links-heading" title="Explore More LoveVerse" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group flex items-center justify-center p-4 bg-white rounded-xl border border-[#171717]/5 shadow-sm hover:shadow-md hover:border-[#B76E79]/30 transition-all duration-300 text-center"
          >
            <span className="text-[13px] font-semibold text-[#171717]/80 group-hover:text-[#B76E79] transition-colors duration-300">
              {link.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function ProposalCategoryTemplate({ category }: ProposalCategoryTemplateProps) {
  const filtered = proposalIdeas.filter((p) => category.filterFn(p.category));
  const IconComponent = category.icon;

  return (
    <>
      {/* JSON-LD Structured Data */}
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "https://www.myloveverse.com" },
          { name: "Proposal Ideas", href: "https://www.myloveverse.com/proposal-ideas" },
          { name: category.heading, href: category.metadata.canonical },
        ]}
      />
      <CollectionPageJsonLd category={category} />
      <FaqJsonLd faqs={category.faqs} />

      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#faf7f5_0%,#fcfbfa_30%,#f7f6fb_60%,#ffffff_100%)] pt-[140px] pb-32 min-h-screen">
        {/* Decorative blobs */}
        <div className="absolute left-[-120px] top-[-120px] h-[420px] w-[420px] rounded-full bg-[#ead8df]/30 blur-[140px]" aria-hidden="true" />
        <div className="absolute bottom-[-120px] right-[-120px] h-[420px] w-[420px] rounded-full bg-[#ddd8e7]/30 blur-[140px]" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-14">
          {/* Breadcrumb */}
          <BreadcrumbNav category={category} />

          {/* Back link */}
          <Link
            href="/proposal-ideas"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#9b5c72] hover:text-[#8c2548] transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to all proposal ideas
          </Link>

          {/* Header */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ff2f7b]/20 bg-white/80 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#ff2f7b] backdrop-blur-sm mb-6">
              <IconComponent size={14} />
              {category.badgeLabel}
            </div>
            <h1 className="text-[38px] sm:text-[48px] lg:text-[56px] font-black tracking-[-0.06em] text-[#09122C] leading-[1.05]">
              {category.heading}
            </h1>
            <p className="mt-5 max-w-[680px] text-[17px] leading-[1.9] text-[#655560]">
              {category.subheading}
            </p>
          </div>

          {/* Introduction */}
          <section aria-labelledby="intro-heading" className="mb-16">
            <h2 id="intro-heading" className="sr-only">
              Introduction to {category.shortTitle} Proposals
            </h2>
            <div className="rounded-2xl border border-[#171717]/5 bg-white/80 p-8 shadow-sm">
              <div className="flex items-start gap-4 mb-4">
                <IconComponent size={28} className="text-[#B76E79] mt-1 shrink-0" />
                <p className="text-[16px] leading-[1.9] text-[#655560]">{category.introText}</p>
              </div>
            </div>
          </section>

          {/* Quick Facts */}
          <QuickFactsSection facts={category.quickFacts} />

          {/* Proposal Cards Grid */}
          <section aria-labelledby="proposals-heading" className="mb-16">
            <h2
              id="proposals-heading"
              className="font-['Playfair_Display'] text-[28px] sm:text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-[#09122C] mb-8"
            >
              {category.shortTitle} Proposal Ideas
            </h2>

            {filtered.length > 0 ? (
              <div className="grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                {filtered.map((item) => (
                  <ProposalCard key={item.slug} item={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 rounded-xl border border-[#171717]/5 bg-white/80">
                <IconComponent size={40} className="mx-auto text-[#B76E79]/50 mb-4" />
                <p className="text-lg text-[#655560] mb-2">
                  No {category.shortTitle.toLowerCase()} proposal ideas found.
                </p>
                <p className="text-[14px] text-[#655560]/70 mb-6">
                  Explore other categories or browse all proposal ideas for inspiration.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link
                    href="/proposal-ideas"
                    className="inline-flex items-center gap-2 rounded-full border border-[#B76E79]/30 bg-white px-5 py-2.5 text-[13px] font-semibold text-[#B76E79] hover:bg-[#B76E79] hover:text-white transition-all duration-300"
                  >
                    All Proposal Ideas
                    <ArrowRight size={14} />
                  </Link>
                  {category.relatedCategories.slice(0, 3).map((rc) => (
                    <Link
                      key={rc.id}
                      href={`/proposal-ideas/${rc.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#171717]/10 bg-white px-5 py-2.5 text-[13px] font-medium text-[#655560] hover:border-[#B76E79]/30 hover:text-[#B76E79] transition-all duration-300"
                    >
                      {rc.label}
                      <ArrowRight size={14} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>

          <ProposalReadiness category={category.id} />

          {/* Planning Tips */}
          <PlanningTipsSection tips={category.planningTips} icon={Lightbulb} />

          {/* Best Locations */}
          <BestLocationsSection locations={category.bestLocations} icon={MapPin} />

          {/* Budget Guide */}
          <BudgetSection ranges={category.budgetRanges} icon={DollarSign} />

          {/* Best Seasons */}
          <BestSeasonsSection seasons={category.bestSeasons} icon={Calendar} />

          {/* Mistakes to Avoid */}
          <MistakesSection mistakes={category.mistakesToAvoid} icon={AlertTriangle} />

          {/* FAQ */}
          <FaqSection faqs={category.faqs} />

          {/* Related Categories */}
          <RelatedCategoriesSection currentId={category.id} />

          {/* Internal Links */}
          <InternalLinksSection />
        </div>
      </section>
    </>
  );
}