import { Metadata } from "next";
import { createSEOMetadata } from "@/lib/seo-utils";
import WYRGameClient from "@/components/would-you-rather/WYRGameClient";
import JsonLd from "@/components/schema/JsonLd";
import { faqPageSchema, breadcrumbSchema } from "@/lib/schema-utils";
import { getQuestionsByCategory } from "@/data/would-you-rather/questions";

const qs = getQuestionsByCategory("Long Distance");
const count = qs.length;

export const metadata: Metadata = createSEOMetadata({
  title: `Long Distance Would You Rather Questions for Couples (${count}+ Questions)`,
  description: `Stay connected with ${count}+ long distance would you rather questions for couples. Perfect for video calls, texting, and keeping the spark alive across the miles.`,
  path: "would-you-rather-couples-long-distance",
  keywords: ["long distance would you rather questions", "LDR games", "long distance couple games", "virtual date night ideas"],
  ogImage: "/og/would-you-rather-long-distance.jpg",
});

const faqQuestions = [
  { question: "Are these questions good for long-distance couples?", answer: "Absolutely! These questions are specifically designed for couples separated by distance. They work great over video calls, text messages, or during phone calls." },
  { question: "How many long distance questions do you have?", answer: `We have ${count} questions covering everything from virtual date ideas to communication preferences, all tailored for long-distance couples.` },
  { question: "Can these questions help LDR couples?", answer: "Yes! These questions help bridge the physical gap by encouraging meaningful conversations, sharing preferences, and creating shared experiences even when apart." },
];

const cats = [
  ["/would-you-rather-couples", "All"], ["/would-you-rather-couples-funny", "Funny"], ["/would-you-rather-couples-romantic", "Romantic"],
  ["/would-you-rather-couples-deep", "Deep"], ["/would-you-rather-couples-spicy", "Spicy"],
  ["/would-you-rather-couples-married", "Married"], ["/would-you-rather-new-couples", "New Couples"],
];

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageSchema(faqQuestions)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Love Games", url: "/love-games" }, { name: "Long Distance Would You Rather", url: "/would-you-rather-couples-long-distance" }])} />
      <WYRGameClient categorySlug="would-you-rather-couples-long-distance" />
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">Long Distance Would You Rather Questions for Couples</h2>
            <p className="text-white/60 leading-relaxed">Distance doesn't have to mean disconnection. Our {count} long distance would you rather questions are designed to help couples stay close even when they're far apart. From virtual date ideas to communication styles, these questions keep the conversation flowing and the connection strong.</p>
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