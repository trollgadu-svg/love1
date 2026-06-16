import { Metadata } from "next";
import { createSEOMetadata } from "@/lib/seo-utils";
import WYRGameClient from "@/components/would-you-rather/WYRGameClient";
import JsonLd from "@/components/schema/JsonLd";
import { faqPageSchema, breadcrumbSchema } from "@/lib/schema-utils";
import { getQuestionsByCategory } from "@/data/would-you-rather/questions";

const questions = getQuestionsByCategory("Deep");
const count = questions.length;

export const metadata: Metadata = createSEOMetadata({
  title: `Deep Would You Rather Questions for Couples (${count}+ Thought-Provoking Questions)`,
  description: `Connect on a deeper level with ${count}+ deep would you rather questions for couples. Thought-provoking questions about love, trust, dreams, and emotional intimacy.`,
  path: "would-you-rather-couples-deep",
  keywords: ["deep would you rather questions", "deep couples questions", "thoughtful questions for couples", "emotional intimacy questions"],
  ogImage: "/og/would-you-rather-deep.jpg",
});

const faqQuestions = [
  { question: "What are deep would you rather questions?", answer: "Deep would you rather questions explore profound topics like love, trust, destiny, and emotional connection. They encourage couples to think deeply about their values, fears, and dreams, leading to meaningful conversations." },
  { question: "How many deep questions do you have?", answer: `We have ${count} deep questions that explore the depths of your relationship. These questions cover trust, vulnerability, forever, and the meaning of love itself.` },
  { question: "Are deep questions good for new relationships?", answer: "Yes, but pace yourselves. Deep questions can accelerate emotional intimacy, which is wonderful but can feel intense early on. Start with a few at a time and let the conversation flow naturally." },
];

const categories = [
  ["/would-you-rather-couples", "All"],
  ["/would-you-rather-couples-funny", "Funny"],
  ["/would-you-rather-couples-romantic", "Romantic"],
  ["/would-you-rather-couples-spicy", "Spicy"],
  ["/would-you-rather-couples-long-distance", "Long Distance"],
  ["/would-you-rather-couples-married", "Married"],
  ["/would-you-rather-new-couples", "New Couples"],
];

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageSchema(faqQuestions)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Love Games", url: "/love-games" }, { name: "Deep Would You Rather", url: "/would-you-rather-couples-deep" }])} />
      <WYRGameClient categorySlug="would-you-rather-couples-deep" />
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">Deep Would You Rather Questions for Couples</h2>
            <div className="space-y-4 text-white/60 leading-relaxed">
              <p>Deep questions are the key to unlocking true emotional intimacy. Our collection of {count} deep would you rather questions helps couples explore profound topics — from the nature of forever to the meaning of true love.</p>
              <p>These questions go beyond surface-level preferences. They challenge you to think about what really matters in your relationship and in life. Perfect for couples who want to build a stronger emotional foundation.</p>
            </div>
          </div>
          <div className="mb-16">
            <h2 className="text-2xl font-black text-white mb-4">Explore Other Categories</h2>
            <div className="flex flex-wrap gap-3">
              {categories.map(([path, label]) => (
                <a key={path} href={path} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all">{label}</a>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-8">FAQs</h2>
            <div className="space-y-4">
              {faqQuestions.map((faq, i) => (
                <details key={i} className="group rounded-2xl bg-white/[0.03] border border-white/[0.08] overflow-hidden">
                  <summary className="p-5 cursor-pointer text-white font-semibold flex items-center justify-between hover:bg-white/[0.02] transition-colors">{faq.question}<span className="text-white/30 group-open:rotate-180 transition-transform duration-300 text-xl">▼</span></summary>
                  <div className="px-5 pb-5 text-white/50 leading-relaxed text-sm">{faq.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}