import { Metadata } from "next";
import { createSEOMetadata } from "@/lib/seo-utils";
import WYRGameClient from "@/components/would-you-rather/WYRGameClient";
import JsonLd from "@/components/schema/JsonLd";
import { faqPageSchema, breadcrumbSchema } from "@/lib/schema-utils";
import { getQuestionsByCategory } from "@/data/would-you-rather/questions";

const qs = getQuestionsByCategory("New Couples");
const count = qs.length;

export const metadata: Metadata = createSEOMetadata({
  title: `Would You Rather Questions for New Couples (${count}+ Getting-to-Know-You Questions)`,
  description: `Perfect for new relationships! ${count}+ would you rather questions for new couples. Fun, lighthearted questions to break the ice and build connection.`,
  path: "would-you-rather-new-couples",
  keywords: ["would you rather for new couples", "getting to know you questions", "new relationship questions", "early dating questions"],
  ogImage: "/og/would-you-rather-new-couples.jpg",
});

const faqQuestions = [
  { question: "Are these questions good for new couples?", answer: "Absolutely! These questions are perfect for new relationships. They help break the ice, reveal personality traits, and create fun conversations without being too intense." },
  { question: "How many questions for new couples?", answer: `We have ${count} questions specifically designed for couples who are still getting to know each other. They cover dating preferences, communication styles, and fun hypotheticals.` },
  { question: "Can new couples play this game?", answer: "Yes! This is actually one of the best games for new couples. It's low-pressure, fun, and helps you discover your partner's personality in an engaging way." },
];

const cats = [
  ["/would-you-rather-couples", "All"], ["/would-you-rather-couples-funny", "Funny"], ["/would-you-rather-couples-romantic", "Romantic"],
  ["/would-you-rather-couples-deep", "Deep"], ["/would-you-rather-couples-spicy", "Spicy"],
  ["/would-you-rather-couples-long-distance", "Long Distance"], ["/would-you-rather-couples-married", "Married"],
];

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageSchema(faqQuestions)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Love Games", url: "/love-games" }, { name: "New Couples Questions", url: "/would-you-rather-new-couples" }])} />
      <WYRGameClient categorySlug="would-you-rather-new-couples" />
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">Would You Rather Questions for New Couples</h2>
            <p className="text-white/60 leading-relaxed">Just started dating? Our {count} would you rather questions for new couples are the perfect way to break the ice, discover each other's personalities, and build a foundation of fun and laughter. From first date scenarios to communication styles, these questions will help you connect naturally.</p>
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