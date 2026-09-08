import Link from "next/link";
import LoveStoriesHero from "./LoveStoriesHero";
import LoveStoriesGrid from "./LoveStoriesGrid";
import SubmitStoryCTA from "./SubmitStoryCTA";
import DestinationFAQ from "@/components/travel/DestinationFAQ";
import SectionDivider from "../common/SectionDivider";

interface QuickFact {
  label: string;
  value: string;
}

interface SeoSection {
  heading: string;
  paragraphs: string[];
}

interface RelatedLink {
  label: string;
  href: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

export default function LoveStoryCategoryPage({
  title,
  description,
  stories,
  heroBadge,
  heroHeadline,
  heroAccentHeadline,
  heroDescription,
  quickFacts,
  quickFactsTitle,
  quickFactsSubheading,
  seoSections,
  popularThemes,
  popularThemesTitle,
  popularThemesSubheading,
  faqs,
  relatedLinks,
  relatedLinksTitle,
  relatedLinksSubtitle,
  finalSeoHeading,
  finalSeoParagraphs,
}: {
  title: string;
  description: string;
  stories: any[];
  heroBadge?: string;
  heroHeadline?: string;
  heroAccentHeadline?: string;
  heroDescription?: string;
  quickFacts?: QuickFact[];
  quickFactsTitle?: string;
  quickFactsSubheading?: string;
  seoSections?: SeoSection[];
  popularThemes?: string[];
  popularThemesTitle?: string;
  popularThemesSubheading?: string;
  faqs?: FAQItem[];
  relatedLinks?: RelatedLink[];
  relatedLinksTitle?: string;
  relatedLinksSubtitle?: string;
  finalSeoHeading?: string;
  finalSeoParagraphs?: string[];
}) {
  const quickFactsHeading = quickFactsTitle ?? "Quick Facts";
  const quickFactsSubheadingText = quickFactsSubheading ?? `The Heart of ${title.replace(/ Love Stories$/, " Romance").replace(/ Stories$/, "")}`;
  const popularThemesHeadingText = popularThemesTitle ?? `Popular ${title.replace(/ Love Stories$/, " Romance").replace(/ Stories$/, "")} Themes`;
  const popularThemesSubheadingText = popularThemesSubheading ?? `${title.replace(/ Love Stories$/, " Romance").replace(/ Stories$/, "")} Themes Couples Love`;
  const relatedLinksHeadingText = relatedLinksTitle ?? "Continue Exploring LoveVerse";
  const relatedLinksSubheadingText = relatedLinksSubtitle ?? "Related Story Categories";

  return (
    <main className="bg-[#fff8fb] min-h-screen">

      <LoveStoriesHero />
      <SectionDivider/>

      {quickFacts && quickFacts.length > 0 ? (
        <section className="px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-pink-500 font-bold">
                {quickFactsHeading}
              </p>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black text-[#09122C]">
                {quickFactsSubheadingText}
              </h2>
            </div>
        <SectionDivider/>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {quickFacts.map((fact, index) => (
                <div
                  key={index}
                  className="rounded-[32px] border border-pink-100 bg-white/90 p-6 shadow-[0_16px_55px_rgba(242,176,218,0.16)]"
                >
                  <p className="text-sm uppercase tracking-[0.28em] text-pink-500 font-bold mb-3">
                    {fact.label}
                  </p>
                  <p className="text-xl sm:text-2xl font-extrabold text-[#111827] leading-tight">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
     <SectionDivider/>

       <LoveStoriesGrid stories={stories} />

      {seoSections && seoSections.length > 0 ? (
        <section className="px-4 sm:px-6 lg:px-10 pb-12 sm:pb-16 lg:pb-20">
          <div className="max-w-6xl mx-auto space-y-16">
            {seoSections.map((section, index) => (
              <div key={index}>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#09122C] leading-tight mb-6">
                  {section.heading}
                </h2>
                <div className="space-y-6 text-[#5d6475] text-base sm:text-lg leading-relaxed">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

     

      {popularThemes && popularThemes.length > 0 ? (
        <section className="px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-pink-500 font-bold">
                {popularThemesHeadingText}
              </p>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black text-[#09122C]">
                {popularThemesSubheadingText}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {popularThemes.map((theme, index) => (
                <div
                  key={index}
                  className="rounded-[32px] border border-pink-100 bg-white/90 p-6 shadow-[0_16px_55px_rgba(242,176,218,0.16)]"
                >
                  <p className="text-xl sm:text-2xl font-bold text-[#111827]">
                    {theme}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {faqs && faqs.length > 0 ? <DestinationFAQ faqs={faqs} /> : null}

      {relatedLinks && relatedLinks.length > 0 ? (
        <section className="px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-pink-500 font-bold">
                {relatedLinksHeadingText}
              </p>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black text-[#09122C]">
                {relatedLinksSubheadingText}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {relatedLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="group rounded-[28px] border border-pink-100 bg-[#fff6fb] p-6 transition hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(255,192,203,0.16)]"
                >
                  <p className="text-base sm:text-lg font-semibold text-[#311731] group-hover:text-pink-600">
                    {link.label}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {finalSeoHeading && finalSeoParagraphs && finalSeoParagraphs.length > 0 ? (
        <section className="px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#09122C] leading-tight mb-8">
              {finalSeoHeading}
            </h2>
            <div className="space-y-6 text-[#5d6475] text-base sm:text-lg leading-relaxed">
              {finalSeoParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <SubmitStoryCTA />
    </main>
  );
}
