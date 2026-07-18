import { Metadata } from "next"
import { getSEOTitle } from '@/lib/seo-utils';;
import { createSEOMetadata } from "@/lib/seo-utils";
import WYRGameClient from "@/components/would-you-rather/WYRGameClient";
import CategoryHero from "@/components/would-you-rather/CategoryHero";
import CategoryLinks from "@/components/would-you-rather/CategoryLinks";
import QuestionList from "@/components/would-you-rather/QuestionList";
import BenefitsSection from "@/components/would-you-rather/BenefitsSection";
import PsychologySection from "@/components/would-you-rather/PsychologySection";
import DateNightGuide from "@/components/would-you-rather/DateNightGuide";
import RelatedGames from "@/components/would-you-rather/RelatedGames";
import FloatingCategoryPills from "@/components/would-you-rather/FloatingCategoryPills";
import JsonLd from "@/components/schema/JsonLd";
import { faqPageSchema, breadcrumbSchema, gameSchema, articleSchema, itemListSchema } from "@/lib/schema-utils";
import { getQuestionsByCategory } from "@/data/would-you-rather/questions";
import { categoryContent } from "@/data/would-you-rather/category-content";

const questions = getQuestionsByCategory("New Couples");
const count = questions.length;
const content = categoryContent["would-you-rather-new-couples"];

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = createSEOMetadata({
  title: `Would You Rather Questions for New Couples (${count}+ Fun & Getting-to-Know-You Questions)`,
  description: `Get to know each other with ${count}+ would you rather questions for new couples. Fun, lighthearted, and meaningful questions perfect for the early stages of dating and building a connection.`,
  path: "would-you-rather-new-couples",
  keywords: [
    "would you rather questions for new couples",
    "questions for new couples",
    "getting to know you questions for couples",
    "early dating questions",
    "first date questions",
    "new relationship games",
    "fun questions for new relationships",
    "couple bonding questions early dating",
  ],
  ogImage: "/og/would-you-rather-new-couples.jpg",
  });

export default function NewCouplesPage() {
  return (
    <>
      <JsonLd data={faqPageSchema(content.faq)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Would You Rather", url: "/would-you-rather-couples" }, { name: "New Couples Would You Rather", url: "/would-you-rather-new-couples" }])} />
      <JsonLd data={gameSchema({ name: "New Couples Would You Rather", description: `${count}+ questions for new couples to get to know each other.`, url: "/would-you-rather-new-couples", genre: "Getting to Know You" })} />
      <JsonLd data={articleSchema({ title: optimizedTitle || "50+ Would You Rather Fun Questions for New Couples | LoveVerse", description: `${count}+ fun and meaningful questions designed for new couples building their connection.`, url: "/would-you-rather-new-couples", image: "/og/would-you-rather-new-couples.jpg" })} />
      <JsonLd data={itemListSchema({ name: "New Couples Would You Rather Questions", description: `${count} questions for new couples`, url: "/would-you-rather-new-couples", numberOfItems: count })} />
      <FloatingCategoryPills />
      <CategoryHero emoji={content.emoji} title={content.title} subtitle={content.subtitle} questionCount={count} features={content.features} />
      <WYRGameClient categorySlug="would-you-rather-new-couples" />
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-20 space-y-20">
          <QuestionList questions={questions} title={content.questionListTitle} />
          <BenefitsSection title="New Couples Questions Benefits" benefits={content.benefits} />
          <PsychologySection title={content.psychology.title} paragraphs={content.psychology.paragraphs} subsections={content.psychology.subsections} />
          <DateNightGuide title={content.dateNightGuide.title} intro={content.dateNightGuide.intro} scenarios={content.dateNightGuide.scenarios} />
          <CategoryLinks current="/would-you-rather-new-couples" />
          <RelatedGames />
          <section id="faq">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-8">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {content.faq.map((faq, i) => (
                <details key={i} className="group rounded-2xl bg-white/[0.03] border border-white/[0.08] overflow-hidden">
                  <summary className="p-5 cursor-pointer text-white font-semibold flex items-center justify-between hover:bg-white/[0.02] transition-colors">{faq.question}<span className="text-white/30 group-open:rotate-180 transition-transform duration-300 text-xl">▼</span></summary>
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