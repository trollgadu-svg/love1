import { Metadata } from "next";
import { createSEOMetadata } from "@/lib/seo-utils";
import WYRGameClient from "@/components/would-you-rather/WYRGameClient";
import JsonLd from "@/components/schema/JsonLd";
import { faqPageSchema, breadcrumbSchema } from "@/lib/schema-utils";
import { getQuestionsByCategory } from "@/data/would-you-rather/questions";

const questions = getQuestionsByCategory("Funny");

export const metadata: Metadata = createSEOMetadata({
  title: "Funny Would You Rather Questions for Couples (200+ Hilarious Questions)",
  description:
    "Laugh together with 200+ funny would you rather questions for couples. Hilarious, silly, and entertaining questions perfect for game night and relationship bonding.",
  path: "would-you-rather-couples-funny",
  keywords: [
    "funny would you rather questions for couples",
    "hilarious couple questions",
    "funny couples game",
    "silly questions for couples",
    "laugh together couples game",
  ],
  ogImage: "/og/would-you-rather-funny.jpg",
});

const faqQuestions = [
  {
    question: "What are funny would you rather questions for couples?",
    answer:
      "Funny would you rather questions for couples are lighthearted, humorous dilemmas designed to make partners laugh together. They range from silly scenarios like 'share a toothbrush or share a pillow?' to absurd hypotheticals that reveal your partner's silly side.",
  },
  {
    question: "Can funny questions improve a relationship?",
    answer:
      "Absolutely! Laughter is a powerful bonding tool. Funny questions help couples relax together, create inside jokes, and build a foundation of shared joy. Couples who laugh together report higher relationship satisfaction.",
  },
  {
    question: "How many funny questions do you have?",
    answer:
      `We have ${questions.length} funny would you rather questions specifically designed for couples. Each one is crafted to spark laughter and unexpected answers.`,
  },
];

export default function WouldYouRatherFunnyPage() {
  return (
    <>
      <JsonLd data={faqPageSchema(faqQuestions)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Love Games", url: "/love-games" },
          { name: "Funny Would You Rather", url: "/would-you-rather-couples-funny" },
        ])}
      />
      <WYRGameClient categorySlug="would-you-rather-couples-funny" />

      {/* SEO Content */}
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
              Funny Would You Rather Questions for Couples
            </h2>
            <div className="space-y-4 text-white/60 leading-relaxed">
              <p>
                Looking for a way to get the giggles going? Our collection of funny would you rather questions for couples is
                designed to bring out the playful side of your relationship. These questions cover everything from ridiculous
                scenarios like fighting a duck-sized horse to everyday absurdities like wearing matching outfits forever.
              </p>
              <p>
                With {questions.length} hilarious questions, you'll never run out of material for laughter-filled date nights.
                The best part? You'll discover your partner's sense of humor in ways you never expected.
              </p>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-black text-white mb-4">More Ways to Have Fun Together</h2>
            <div className="flex flex-wrap gap-3">
              <a href="/would-you-rather-couples" className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all">All Questions</a>
              <a href="/would-you-rather-couples-romantic" className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all">Romantic</a>
              <a href="/would-you-rather-couples-deep" className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all">Deep</a>
              <a href="/would-you-rather-couples-spicy" className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all">Spicy</a>
              <a href="/would-you-rather-couples-long-distance" className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all">Long Distance</a>
              <a href="/would-you-rather-couples-married" className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all">Married</a>
              <a href="/would-you-rather-new-couples" className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all">New Couples</a>
            </div>
          </div>

          {/* FAQ */}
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