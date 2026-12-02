import type { Metadata } from "next";
import Link from "next/link";
import { questionGuides } from "@/data/coupleQuestions";

const url = "https://www.myloveverse.com/questions-for-couples";

export const metadata: Metadata = {
  title: "Questions for Couples: 19 Conversation Guides | LoveVerse",
  description: "Browse 19 original conversation guides for couples, including date night, boyfriend and girlfriend, road trip, texting, money and anniversary questions.",
  alternates: { canonical: url },
  openGraph: {
    title: "Questions for Couples: 19 Conversation Guides | LoveVerse",
    description: "Choose a conversation guide for your next date, call or relationship check-in.",
    url,
    type: "website",
    images: ["/og/loveverse-og.jpg"],
  },
};

export default function QuestionsForCouplesPage() {
  return (
    <div className="min-h-screen bg-[#fffaf8] text-[#271c2b]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-20">
        <nav aria-label="Breadcrumb" className="text-sm text-[#6c5b65]">
          <Link href="/" className="underline-offset-4 hover:underline">Home</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span>Questions for couples</span>
        </nav>

        <header className="mt-12 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#a52e62]">Conversation guides</p>
          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-6xl">Questions for couples that lead somewhere</h1>
          <p className="mt-6 text-lg leading-8 text-[#5d4d58]">Choose the conversation you want to have today. These {questionGuides.length} guides offer {questionGuides.reduce((total, guide) => total + guide.sections.reduce((count, section) => count + section.questions.length, 0), 0)} original prompts for laughter, closeness, planning and honest check-ins. Each one starts with an easy way to use the questions together.</p>
          <p className="mt-4 leading-7 text-[#5d4d58]">Take turns answering the same question. You can skip any prompt, and you never need to finish a list in one sitting. The best conversation usually starts after the first answer.</p>
        </header>

        <section aria-labelledby="browse-guides" className="mt-14">
          <h2 id="browse-guides" className="font-serif text-3xl font-bold">Choose a guide</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {questionGuides.map((guide) => (
              <Link key={guide.slug} href={`/questions-for-couples/${guide.slug}`} className="group rounded-3xl border border-[#efdde3] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#d99ab2] hover:shadow-md">
                <h3 className="text-xl font-bold text-[#3d1730] group-hover:text-[#a52e62]">{guide.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#635660]">{guide.description}</p>
                <p className="mt-5 text-sm font-semibold text-[#a52e62]">Explore 16 questions <span aria-hidden="true">→</span></p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-3xl bg-[#321a2e] p-7 text-white sm:p-10" aria-labelledby="how-to-use">
          <h2 id="how-to-use" className="font-serif text-3xl font-bold">A simple way to begin</h2>
          <ol className="mt-6 grid gap-5 text-[#f9eaf0] sm:grid-cols-3">
            <li><strong className="block text-white">1. Pick your mood</strong> Choose playful questions for a light evening or a check-in for a calm, focused talk.</li>
            <li><strong className="block text-white">2. Take turns</strong> Both people answer the same prompt. Ask what made an answer meaningful.</li>
            <li><strong className="block text-white">3. Stop naturally</strong> One question can be enough when it leads to a good story or a useful plan.</li>
          </ol>
        </section>

        <section className="mt-14" aria-labelledby="more-ways">
          <h2 id="more-ways" className="font-serif text-3xl font-bold">More ways to connect</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/would-you-rather-couples" className="rounded-full border border-[#d9b9c8] px-5 py-3 font-semibold text-[#7d2f54] hover:bg-white">Would You Rather for couples</Link>
            <Link href="/love-games/couple-quiz" className="rounded-full border border-[#d9b9c8] px-5 py-3 font-semibold text-[#7d2f54] hover:bg-white">Couple quiz</Link>
            <Link href="/relationship-advice" className="rounded-full border border-[#d9b9c8] px-5 py-3 font-semibold text-[#7d2f54] hover:bg-white">Relationship advice</Link>
            <Link href="/date-ideas" className="rounded-full border border-[#d9b9c8] px-5 py-3 font-semibold text-[#7d2f54] hover:bg-white">Date ideas</Link>
          </div>
        </section>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "CollectionPage", name: "Questions for Couples", url,
        hasPart: questionGuides.map((guide) => ({ "@type": "WebPage", name: guide.title, url: `${url}/${guide.slug}` })),
      }) }} />
    </div>
  );
}
