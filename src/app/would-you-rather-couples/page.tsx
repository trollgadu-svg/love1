import { Metadata } from "next";
import { createSEOMetadata } from "@/lib/seo-utils";
import WYRGameClient from "@/components/would-you-rather/WYRGameClient";
import CategoryHero from "@/components/would-you-rather/CategoryHero";
import CategoryLinks from "@/components/would-you-rather/CategoryLinks";
import QuestionList from "@/components/would-you-rather/QuestionList";
import RelatedGames from "@/components/would-you-rather/RelatedGames";
import FloatingCategoryPills from "@/components/would-you-rather/FloatingCategoryPills";
import BenefitsSection from "@/components/would-you-rather/BenefitsSection";
import PsychologySection from "@/components/would-you-rather/PsychologySection";
import DateNightGuide from "@/components/would-you-rather/DateNightGuide";
import JsonLd from "@/components/schema/JsonLd";
import { faqPageSchema, breadcrumbSchema, webApplicationSchema, articleSchema, gameSchema } from "@/lib/schema-utils";
import { allQuestions } from "@/data/would-you-rather/questions";
import { categoryContent } from "@/data/would-you-rather/category-content";

const count = allQuestions.length;
const content = categoryContent["would-you-rather-couples"];

export const metadata: Metadata = createSEOMetadata({
  title: `Would You Rather Questions for Couples (${count}+ Romantic & Fun Questions)`,
  description: `Play the ultimate Would You Rather Couples Game with ${count}+ romantic, funny, deep and relationship-building questions. Perfect for date nights, long-distance couples, and strengthening your bond.`,
  path: "would-you-rather-couples",
  keywords: [
    "would you rather questions for couples",
    "couples game",
    "relationship games",
    "date night games",
    "fun questions for couples",
    "romantic games for couples",
    "conversation starters for couples",
    "couples quiz",
    "love game questions",
    "couple bonding activities",
  ],
  ogImage: "/og/would-you-rather-og.jpg",
});

const moreLinks = [
  { name: "Love Calculator", path: "/love-tools/love-calculator" },
  { name: "Soulmate Calculator", path: "/love-tools/soulmate-calculator" },
  { name: "Love Language Test", path: "/love-tools/love-language-quiz" },
  { name: "Attachment Style Test", path: "/attachment-style-test" },
  { name: "Green Flag Test", path: "/love-tools/green-flag-test" },
  { name: "Red Flag Test", path: "/love-tools/red-flag-test" },
  { name: "Toxic Relationship Test", path: "/love-tools/toxic-relationship-test" },
  { name: "Relationship Compatibility", path: "/love-tools/relationship-compatibility-test" },
  { name: "Zodiac Compatibility", path: "/love-tools/zodiac-compatibility-calculator" },
  { name: "Love Bombing Test", path: "/love-tools/love-bombing-test" },
];

export default function WouldYouRatherPage() {
  return (
    <>
      <JsonLd data={faqPageSchema(content.faq)} />
      <JsonLd data={webApplicationSchema({ name: "Would You Rather Couples Edition", description: `Play the ultimate Would You Rather Couples Game with ${count}+ romantic, funny, deep and relationship-building questions.`, url: "https://myloveverse.com/would-you-rather-couples", applicationCategory: "GameApplication" })} />
      <JsonLd data={gameSchema({ name: "Would You Rather Couples Edition", description: `A ${count}+ question game for couples with 12 personality types, across 7 categories.`, url: "/would-you-rather-couples", genre: "Party Game" })} />
      <JsonLd data={articleSchema({ title: "Would You Rather Questions for Couples", description: `The ultimate collection of ${count}+ would you rather questions for couples across 7 categories.`, url: "/would-you-rather-couples" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Love Games", url: "/love-games" }, { name: "Would You Rather Couples", url: "/would-you-rather-couples" }])} />

      <FloatingCategoryPills />

      {/* Category Hero */}
      <CategoryHero
        emoji={content.emoji}
        title={content.title}
        subtitle={content.subtitle}
        questionCount={count}
        features={content.features}
      />

      {/* Game Area */}
      <WYRGameClient />

      {/* SEO Content Hub */}
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-20 space-y-20">
          {/* Question Library - Massive SEO win */}
          <QuestionList questions={allQuestions} title={content.questionListTitle} />

          {/* Benefits Section */}
          <BenefitsSection title="Benefits of Playing Would You Rather for Couples" benefits={content.benefits} />

          {/* Relationship Psychology */}
          <PsychologySection
            title={content.psychology.title}
            paragraphs={content.psychology.paragraphs}
            subsections={content.psychology.subsections}
          />

          {/* Date Night Guide */}
          <DateNightGuide
            title={content.dateNightGuide.title}
            intro={content.dateNightGuide.intro}
            scenarios={content.dateNightGuide.scenarios}
          />

          {/* Related Categories */}
          <CategoryLinks title="Explore Would You Rather Categories" />

          {/* Related Tools - 10+ internal links */}
          <section>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">More Relationship Tools & Resources</h2>
            <div className="flex flex-wrap gap-3">
              {moreLinks.map((link) => (
                <a key={link.name} href={link.path} className="px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all duration-300">
                  {link.name}
                </a>
              ))}
            </div>
          </section>

          {/* Related Love Games */}
          <RelatedGames />

          {/* FAQ - 20 questions */}
          <section id="faq">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-8">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {content.faq.map((faq, i) => (
                <details key={i} className="group rounded-2xl bg-white/[0.03] border border-white/[0.08] overflow-hidden">
                  <summary className="p-5 cursor-pointer text-white font-semibold flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                    {faq.question}
                    <span className="text-white/30 group-open:rotate-180 transition-transform duration-300 text-xl">▼</span>
                  </summary>
                  <div className="px-5 pb-5 text-white/50 leading-relaxed text-sm">{faq.answer}</div>
                </details>
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}