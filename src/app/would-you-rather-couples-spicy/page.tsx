import { Metadata } from "next";
import { createSEOMetadata } from "@/lib/seo-utils";
import WYRGameClient from "@/components/would-you-rather/WYRGameClient";
import JsonLd from "@/components/schema/JsonLd";
import { faqPageSchema, breadcrumbSchema } from "@/lib/schema-utils";
import { getQuestionsByCategory } from "@/data/would-you-rather/questions";

const qs = getQuestionsByCategory("Spicy");
const count = qs.length;

export const metadata: Metadata = createSEOMetadata({
  title: `Spicy Would You Rather Questions for Couples (${count}+ Exciting Questions)`,
  description: `Add some heat to your relationship with ${count}+ spicy would you rather questions for couples. Exciting, flirty, and adventurous questions to ignite the spark.`,
  path: "would-you-rather-couples-spicy",
  keywords: ["spicy would you rather questions", "flirty questions for couples", "romantic games for couples", "date night questions"],
  ogImage: "/og/would-you-rather-spicy.jpg",
});

const faqQuestions = [
  { question: "What are spicy would you rather questions?", answer: "Spicy questions add a dash of excitement to your relationship. They explore romance, attraction, and adventure in a fun, playful way that keeps things interesting between partners." },
  { question: "Are spicy questions appropriate for all couples?", answer: "Our spicy questions are designed to be fun and exciting while remaining tasteful and platform-safe. They're perfect for couples who want to add some spark to their date night." },
  { question: "How many spicy questions do you have?", answer: `We have ${count} spicy questions that are perfect for couples looking to add excitement to their relationship. Each question is crafted to be fun, flirty, and relationship-building.` },
];

const cats = [
  ["/would-you-rather-couples", "All"], ["/would-you-rather-couples-funny", "Funny"], ["/would-you-rather-couples-romantic", "Romantic"],
  ["/would-you-rather-couples-deep", "Deep"], ["/would-you-rather-couples-long-distance", "Long Distance"],
  ["/would-you-rather-couples-married", "Married"], ["/would-you-rather-new-couples", "New Couples"],
];

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageSchema(faqQuestions)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Love Games", url: "/love-games" }, { name: "Spicy Would You Rather", url: "/would-you-rather-couples-spicy" }])} />
      <WYRGameClient categorySlug="would-you-rather-couples-spicy" />
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">Spicy Would You Rather Questions for Couples</h2>
            <p className="text-white/60 leading-relaxed">Ready to turn up the heat? Our {count} spicy would you rather questions are designed to add excitement and passion to your relationship. From playful scenarios to adventurous choices, these questions will spark conversations and bring you closer together.</p>
          </div>
          <div className="mb-16">
            <h2 className="text-2xl font-black text-white mb-4">Explore Other Categories</h2>
            <div className="flex flex-wrap gap-3">{cats.map(([p, l]) => <a key={p} href={p} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all">{l}</a>)}</div>
          </div>
          <div><h2 className="text-3xl sm:text-4xl font-black text-white mb-8">FAQs</h2>
            <div className="space-y-4">{faqQuestions.map((f, i) => <details key={i} className="group rounded-2xl bg-white/[0.03] border border-white/[0.08] overflow-hidden"><summary className="p-5 cursor-pointer text-white font-semibold flex items-center justify-between hover:bg-white/[0.02] transition-colors">{f.question}<span className="text-white/30 group-open:rotate-180 transition-transform duration-300 text-xl">▼</span></summary><div className="px-5 pb-5 text-white/50 leading-relaxed text-sm">{f.answer}</div></details>)}</div>
          </div>
        </div>
      </section>
    </>
  );
}