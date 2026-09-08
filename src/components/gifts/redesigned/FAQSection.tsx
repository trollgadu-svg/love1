import FAQAccordion from '../FAQAccordion'

interface FAQSectionProps {
  faqs: Array<{ question: string; answer: string }>
}

export default function FAQSection({ faqs }: FAQSectionProps) {
  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Frequently Asked Questions</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Answers To The Most Asked Gift Questions</h2>
        </div>
        <div className="mx-auto max-w-4xl">
          <FAQAccordion faqs={faqs} />
        </div>
      </div>
    </section>
  )
}