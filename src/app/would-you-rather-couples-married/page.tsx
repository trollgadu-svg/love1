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

const questions = getQuestionsByCategory("Married");
const count = questions.length;
const content = categoryContent["would-you-rather-couples-married"];

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = createSEOMetadata({
  title: `Married Would You Rather Questions (${count}+ Fun Questions for Married Couples)`,
  description: `Strengthen your marriage with ${count}+ would you rather questions for married couples. Fun, romantic, and thought-provoking questions designed to keep the spark alive.`,
  path: "would-you-rather-couples-married",
  keywords: [
    "married would you rather questions",
    "marriage questions for couples",
    "questions for married couples",
    "marriage game night ideas",
    "fun questions for husbands and wives",
    "marriage bonding activities",
    "date night questions for married couples",
    "husband and wife games",
  ],
  ogImage: "/og/would-you-rather-married.jpg",
  });

export default function MarriedPage() {
  return (
    <>
      <JsonLd data={faqPageSchema(content.faq)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Would You Rather", url: "/would-you-rather-couples" }, { name: "Married Would You Rather", url: "/would-you-rather-couples-married" }])} />
      <JsonLd data={gameSchema({ name: "Married Would You Rather for Couples", description: `${count}+ questions designed for married couples to strengthen their bond.`, url: "/would-you-rather-couples-married", genre: "Relationship Game" })} />
      <JsonLd data={articleSchema({ title: optimizedTitle || "50+ Married Couples Fun Questions | Would You Rather | LoveVerse", description: `${count}+ fun and romantic questions for married couples to keep the spark alive.`, url: "/would-you-rather-couples-married", image: "/og/would-you-rather-married.jpg" })} />
      <JsonLd data={itemListSchema({ name: "Married Would You Rather Questions", description: `${count} questions for married couples`, url: "/would-you-rather-couples-married", numberOfItems: count })} />
      <FloatingCategoryPills />
      <CategoryHero emoji={content.emoji} title={content.title} subtitle={content.subtitle} questionCount={count} features={content.features} />
      <WYRGameClient categorySlug="would-you-rather-couples-married" />
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-20 space-y-20">
          <QuestionList questions={questions} title={content.questionListTitle} />
          <BenefitsSection title="Marriage Questions Benefits" benefits={content.benefits} />
          <PsychologySection title={content.psychology.title} paragraphs={content.psychology.paragraphs} subsections={content.psychology.subsections} />
          <DateNightGuide title={content.dateNightGuide.title} intro={content.dateNightGuide.intro} scenarios={content.dateNightGuide.scenarios} />
          <CategoryLinks current="/would-you-rather-couples-married" />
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