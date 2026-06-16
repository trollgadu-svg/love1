import { Metadata } from "next";
import { createSEOMetadata } from "@/lib/seo-utils";
import WYRGameClient from "@/components/would-you-rather/WYRGameClient";
import JsonLd from "@/components/schema/JsonLd";
import { faqPageSchema, breadcrumbSchema } from "@/lib/schema-utils";
import { getQuestionsByCategory } from "@/data/would-you-rather/questions";

const qs = getQuestionsByCategory("Married");
const count = qs.length;

export const metadata: Metadata = createSEOMetadata({
  title: `Would You Rather Questions for Married Couples (${count}+ Questions)`,
  description: `Strengthen your marriage with ${count}+ would you rather questions for married couples. Perfect for date nights, marriage retreats, and keeping the spark alive.`,
  path: "would-you-rather-couples-married",
  keywords: ["would you rather for married couples", "marriage games", "husband and wife questions", "married couple date night"],
  ogImage: "/og/would-you-rather-married.jpg",
});

const faqQuestions = [
  { question: "Are these questions good for married couples?", answer: "Absolutely! Our married couples questions explore topics like family planning, retirement dreams, household dynamics, and keeping romance alive after years together." },
  { question: "How many questions for married couples?", answer: `We have ${count} questions specifically designed for married couples. These questions cover everything from date night preferences to life goals.` },
  { question: "Can these questions help strengthen a marriage?", answer: "Yes! Regular communication through fun questions can help married couples stay connected, discover new things about each other, and keep their relationship fresh and exciting." },
];

const cats = [
  ["/would-you-rather-couples", "All"], ["/would-you-rather-couples-funny", "Funny"], ["/would-you-rather-couples-romantic", "Romantic"],
  ["/would-you-rather-couples-deep", "Deep"], ["/would-you-rather-couples-spicy", "Spicy"],
  ["/would-you-rather-couples-long-distance", "Long Distance"], ["/would-you-rather-new-couples", "New Couples"],
];

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageSchema(faqQuestions)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Love Games", url: "/love-games" }, { name: "Married Couples Questions", url: "/would-you-rather-couples-married" }])} />
      <WYRGameClient categorySlug="would-you-rather-couples-married" />
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">Would You Rather Questions for Married Couples</h2>
            <p className="text-white/60 leading-relaxed">Keep your marriage exciting with {count} would you rather questions designed specifically for married couples. From date night preferences to retirement dreams, these questions will spark conversations and keep your connection strong.</p>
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