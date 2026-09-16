import { faqItems } from './editorial-data';

export function FAQSection() {
  return <section id="faq" className="scroll-mt-8 bg-white px-4 py-16 sm:px-6 lg:px-8"><div className="mx-auto max-w-4xl"><h2 className="font-playfair text-4xl text-[#292321]">Frequently Asked Questions</h2><div className="mt-8 divide-y divide-[#e8d8d2] border-y border-[#e8d8d2]">{faqItems.map((faq) => <details key={faq.question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-[#292321]"><span>{faq.question}</span><span className="text-2xl font-normal text-[#9b4d58] group-open:hidden">+</span><span className="hidden text-2xl font-normal text-[#9b4d58] group-open:inline">−</span></summary><p className="max-w-3xl pt-4 leading-7 text-[#5d514d]">{faq.answer}</p></details>)}</div></div></section>;
}
