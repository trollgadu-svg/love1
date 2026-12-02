import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuestionGuide, questionGuides } from "@/data/coupleQuestions";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return questionGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getQuestionGuide(slug);
  if (!guide) return {};
  const url = `https://www.myloveverse.com/questions-for-couples/${guide.slug}`;
  const title = `${guide.title}: 16 Prompts | LoveVerse`;
  return {
    title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: { title, description: guide.description, url, type: "article", images: ["/og/loveverse-og.jpg"] },
  };
}

export default async function QuestionGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getQuestionGuide(slug);
  if (!guide) notFound();

  const url = `https://www.myloveverse.com/questions-for-couples/${guide.slug}`;
  const otherGuides = questionGuides.filter((item) => item.slug !== guide.slug).slice(0, 4);

  return (
    <article className="min-h-screen bg-[#fffaf8] text-[#271c2b]">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:py-20">
        <nav aria-label="Breadcrumb" className="text-sm text-[#6c5b65]">
          <Link href="/" className="underline-offset-4 hover:underline">Home</Link><span aria-hidden="true" className="mx-2">/</span>
          <Link href="/questions-for-couples" className="underline-offset-4 hover:underline">Questions for couples</Link><span aria-hidden="true" className="mx-2">/</span>
          <span>{guide.title}</span>
        </nav>

        <header className="mt-12 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#a52e62]">16 conversation prompts</p>
          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-6xl">{guide.title}</h1>
          <p className="mt-6 text-lg leading-8 text-[#5d4d58]">{guide.intro}</p>
          <p className="mt-4 font-semibold text-[#7d2f54]">{guide.audience}</p>
        </header>

        <section className="mt-10 rounded-3xl border border-[#e7cbd7] bg-white p-6 sm:p-8" aria-labelledby="use-this-guide">
          <h2 id="use-this-guide" className="font-serif text-2xl font-bold">How to use these questions</h2>
          <p className="mt-3 leading-7 text-[#5d4d58]">{guide.approach}</p>
        </section>

        <div className="mt-12 space-y-14">
          {guide.sections.map((section, index) => (
            <section key={section.heading} aria-labelledby={`section-${index}`}>
              <h2 id={`section-${index}`} className="font-serif text-3xl font-bold">{section.heading}</h2>
              <p className="mt-2 text-[#5d4d58]">{section.lead}</p>
              <ol start={index * 8 + 1} className="mt-6 grid list-none gap-3">
                {section.questions.map((question, questionIndex) => (
                  <li key={question} className="flex items-start gap-4 rounded-2xl border border-[#efdde3] bg-white p-5 leading-7 shadow-sm">
                    <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f9e7ef] text-sm font-bold text-[#9b315f]">{index * 8 + questionIndex + 1}</span>
                    <span>{question}</span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <section className="mt-14 rounded-3xl bg-[#321a2e] p-7 text-white sm:p-9" aria-labelledby="conversation-tips">
          <h2 id="conversation-tips" className="font-serif text-2xl font-bold">Make the conversation count</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-[#f9eaf0]">
            {guide.tips.map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
        </section>

        <section className="mt-14" aria-labelledby="faq">
          <h2 id="faq" className="font-serif text-3xl font-bold">Common questions</h2>
          <div className="mt-5 space-y-4">
            {guide.faq.map(({ question, answer }) => <div key={question} className="rounded-2xl border border-[#efdde3] bg-white p-6">
              <h3 className="font-bold">{question}</h3><p className="mt-2 leading-7 text-[#5d4d58]">{answer}</p>
            </div>)}
          </div>
        </section>

        <section className="mt-14" aria-labelledby="keep-exploring">
          <h2 id="keep-exploring" className="font-serif text-3xl font-bold">Keep exploring</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {otherGuides.map((item) => <Link key={item.slug} href={`/questions-for-couples/${item.slug}`} className="rounded-2xl border border-[#efdde3] bg-white p-5 font-semibold text-[#7d2f54] hover:border-[#d99ab2]">{item.title} <span aria-hidden="true">→</span></Link>)}
            {guide.related.map((item) => <Link key={item.href} href={item.href} className="rounded-2xl border border-[#efdde3] bg-white p-5 font-semibold text-[#7d2f54] hover:border-[#d99ab2]">{item.label} <span aria-hidden="true">→</span></Link>)}
          </div>
          <p className="mt-6"><Link href="/questions-for-couples" className="font-semibold text-[#a52e62] underline underline-offset-4">Browse all questions for couples</Link></p>
        </section>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
          { "@type": "ListItem", position: 2, name: "Questions for Couples", item: "https://www.myloveverse.com/questions-for-couples" },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      }) }} />
    </article>
  );
}
