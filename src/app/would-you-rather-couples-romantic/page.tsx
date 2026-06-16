import { Metadata } from "next";
import { createSEOMetadata } from "@/lib/seo-utils";
import WYRGameClient from "@/components/would-you-rather/WYRGameClient";
import JsonLd from "@/components/schema/JsonLd";
import { faqPageSchema, breadcrumbSchema } from "@/lib/schema-utils";
import { getQuestionsByCategory } from "@/data/would-you-rather/questions";

const questions = getQuestionsByCategory("Romantic");
const count = questions.length;

export const metadata: Metadata = createSEOMetadata({
  title: `Romantic Would You Rather Questions for Couples (${count}+ Love Questions)`,
  description: `Discover ${count}+ romantic would you rather questions for couples. Sweet, heartfelt, and romantic questions perfect for date night and deepening your connection.`,
  path: "would-you-rather-couples-romantic",
  keywords: ["romantic would you rather questions", "romantic couples game", "love questions for couples", "romantic date night questions"],
  ogImage: "/og/would-you-rather-romantic.jpg",
});

const faqQuestions = [
  { question: "What are romantic would you rather questions?", answer: "Romantic would you rather questions ask couples to choose between two love-themed scenarios, like 'Travel the world together or build a dream home?' They're designed to spark conversations about romance, dreams, and emotional connection." },
  { question: "How many romantic questions do you have?", answer: `We have ${count} romantic questions specifically crafted for couples. Each question is designed to strengthen your emotional bond and reveal your partner's romantic side.` },
  { question: "Are romantic questions good for date night?", answer: "Absolutely! Romantic would you rather questions make date nights more meaningful. They help you discover each other's love language, dream scenarios, and romantic preferences in a fun, engaging way." },
];

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageSchema(faqQuestions)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Love Games", url: "/love-games" }, { name: "Romantic Would You Rather", url: "/would-you-rather-couples-romantic" }])} />
      <WYRGameClient categorySlug="would-you-rather-couples-romantic" />
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">Romantic Would You Rather Questions for Couples</h2>
            <div className="space-y-4 text-white/60 leading-relaxed">
              <p>Our romantic would you rather questions are designed to bring you closer together. From dream vacations to intimate gestures, each question reveals what matters most to your partner in love and romance.</p>
              <p>With {count} romantic questions to explore, you'll discover new dimensions of your partner's romantic side — from how they'd like to be proposed to, to their ideal date night. These questions are perfect for couples looking to deepen their emotional connection.</p>
            </div>
          </div>
          <div className="mb-16">
            <h2 className="text-2xl font-black text-white mb-4">Explore Other Categories</h2>
            <div className="flex flex-wrap gap-3">
              {[
                ["/would-you-rather-couples", "All"],
                ["/would-you-rather-couples-funny", "Funny"],
                ["/would-you-rather-couples-deep", "Deep"],
                ["/would-you-rather-couples-spicy", "Spicy"],
                ["/would-you-rather-couples-long-distance", "Long Distance"],
                ["/would-you-rather-couples-married", "Married"],
                ["/would-you-rather-new-couples", "New Couples"],
              ].map(([path, label]) => (
                <a key={path} href={path} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all">{label}</a>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-8">FAQs</h2>
            <div className="space-y-4">
              {faqQuestions.map((faq, i) => (
                <details key={i} className="group rounded-2xl bg-white/[0.03] border border-white/[0.08] overflow-hidden">
                  <summary className="p-5 cursor-pointer text-white font-semibold flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                    {faq.question}
                    <span className="text-white/30 group-open:rotate-180 transition-transform duration-300 text-xl">▼</span>
                  </summary>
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