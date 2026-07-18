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

const questions = getQuestionsByCategory("Funny");
const count = questions.length;
const content = categoryContent["would-you-rather-couples-funny"];

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = createSEOMetadata({
  title: `Funny Would You Rather Questions for Couples (${count}+ Hilarious Questions)`,
  description: `Laugh together with ${count}+ funny would you rather questions for couples. Hilarious, silly, and entertaining questions perfect for game night, date night, and relationship bonding.`,
  path: "would-you-rather-couples-funny",
  keywords: ["funny would you rather questions for couples", "hilarious couple questions", "funny couples game", "silly questions for couples", "laugh together couples game", "funny date night questions", "couples humor questions", "would you rather funny edition"],
  ogImage: "/og/would-you-rather-funny.jpg",
  });

export default function WouldYouRatherFunnyPage() {
  return (
    <>
      <JsonLd data={faqPageSchema(content.faq)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Would You Rather", url: "/would-you-rather-couples" }, { name: "Funny Would You Rather", url: "/would-you-rather-couples-funny" }])} />
      <JsonLd data={gameSchema({ name: "Funny Would You Rather for Couples", description: `A hilarious ${count}+ question game for couples.`, url: "/would-you-rather-couples-funny", genre: "Party Game" })} />
      <JsonLd data={articleSchema({ title: optimizedTitle || "50+ Funny Would You Rather Questions for Couples | LoveVerse", description: `${count}+ hilarious would you rather questions designed to make couples laugh.`, url: "/would-you-rather-couples-funny", image: "/og/would-you-rather-funny.jpg" })} />
      <JsonLd data={itemListSchema({ name: "Funny Would You Rather Questions", description: `${count} funny questions for couples`, url: "/would-you-rather-couples-funny", numberOfItems: count })} />
      <FloatingCategoryPills />
      <CategoryHero emoji={content.emoji} title={content.title} subtitle={content.subtitle} questionCount={count} features={content.features} />
      <WYRGameClient categorySlug="would-you-rather-couples-funny" />

      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-20 space-y-20">
          <QuestionList questions={questions} title={content.questionListTitle} />
          <BenefitsSection title="Funny Questions Benefits" benefits={content.benefits} />
          <PsychologySection title={content.psychology.title} paragraphs={content.psychology.paragraphs} subsections={content.psychology.subsections} />
          <DateNightGuide title={content.dateNightGuide.title} intro={content.dateNightGuide.intro} scenarios={content.dateNightGuide.scenarios} />
          <CategoryLinks current="/would-you-rather-couples-funny" />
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