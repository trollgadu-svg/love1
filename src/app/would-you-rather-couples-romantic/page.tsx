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

const questions = getQuestionsByCategory("Romantic");
const count = questions.length;
const content = categoryContent["would-you-rather-couples-romantic"];

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = createSEOMetadata({
  title: `Romantic Would You Rather Questions for Couples (${count}+ Sweet Questions)`,
  description: `Discover ${count}+ romantic would you rather questions for couples. Sweet, love-filled questions perfect for date night, anniversary celebrations, and deepening your romantic connection.`,
  path: "would-you-rather-couples-romantic",
  keywords: ["romantic would you rather questions for couples", "romantic couple questions", "love questions for couples", "romantic date night questions", "sweet questions for couples"],
  ogImage: "/og/would-you-rather-romantic.jpg",
  });

export default function RomanticPage() {
  return (
    <>
      <JsonLd data={faqPageSchema(content.faq)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Would You Rather", url: "/would-you-rather-couples" }, { name: "Romantic Would You Rather", url: "/would-you-rather-couples-romantic" }])} />
      <JsonLd data={gameSchema({ name: "Romantic Would You Rather for Couples", description: `${count}+ romantic questions to deepen your love.`, url: "/would-you-rather-couples-romantic", genre: "Romance Game" })} />
      <JsonLd data={articleSchema({ title: optimizedTitle || "50+ Romantic Would You Rather Fun Questions for Couples | LoveVerse", description: `${count}+ romantic questions designed to bring couples closer.`, url: "/would-you-rather-couples-romantic", image: "/og/would-you-rather-romantic.jpg" })} />
      <JsonLd data={itemListSchema({ name: "Romantic Would You Rather Questions", description: `${count} romantic questions`, url: "/would-you-rather-couples-romantic", numberOfItems: count })} />
      <FloatingCategoryPills />
      <CategoryHero emoji={content.emoji} title={content.title} subtitle={content.subtitle} questionCount={count} features={content.features} />
      <WYRGameClient categorySlug="would-you-rather-couples-romantic" />
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-20 space-y-20">
          <QuestionList questions={questions} title={content.questionListTitle} />
          <BenefitsSection title="Romantic Questions Benefits" benefits={content.benefits} />
          <PsychologySection title={content.psychology.title} paragraphs={content.psychology.paragraphs} subsections={content.psychology.subsections} />
          <DateNightGuide title={content.dateNightGuide.title} intro={content.dateNightGuide.intro} scenarios={content.dateNightGuide.scenarios} />
          <CategoryLinks current="/would-you-rather-couples-romantic" />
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