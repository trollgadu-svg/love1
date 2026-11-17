import { birthdaySurpriseFaqs } from "./faqs";

export default function FAQ() {
  return <section className="relative px-4 py-24 text-white sm:px-6 sm:py-32" aria-labelledby="birthday-faq-heading">
    <div className="mx-auto max-w-4xl">
      <p className="text-center text-sm font-semibold uppercase tracking-widest text-pink-400">Before you choose</p>
      <h2 id="birthday-faq-heading" className="mt-4 text-center font-playfair text-3xl font-bold sm:text-5xl">Birthday Surprise Questions</h2>
      <div className="mt-12 space-y-4">{birthdaySurpriseFaqs.map((faq, index) => <details key={faq.question} open={index === 0} className="rounded-2xl border border-white/15 bg-white/5 p-6">
        <summary className="cursor-pointer text-lg font-semibold focus-visible:outline-2 focus-visible:outline-pink-400">{faq.question}</summary>
        <p className="mt-4 leading-8 text-white/75">{faq.answer}</p>
      </details>)}</div>
    </div>
  </section>;
}
