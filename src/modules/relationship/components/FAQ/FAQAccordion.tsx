interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  title?: string;
  items: FAQItem[];
}

export function FAQAccordion({ title = "Frequently Asked Questions", items }: FAQAccordionProps) {
  if (items.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 sm:p-8 mb-8">
      <h3 className="text-2xl font-bold text-white mb-6">{title}</h3>
      <div className="space-y-3">
        {items.map((item) => (
          <details key={item.id} className="group border border-slate-700/50 rounded-lg overflow-hidden">
            <summary
              className="w-full cursor-pointer list-none flex items-center justify-between p-4 text-left hover:bg-slate-800/50 transition-colors"
            >
              <span className="text-white font-medium pr-4">{item.question}</span>
              <svg
                className="w-5 h-5 text-slate-400 flex-shrink-0 transition-transform group-open:rotate-180"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
              <div className="p-4 pt-0 text-slate-300 leading-relaxed border-t border-slate-700/50">
                {item.answer}
              </div>
          </details>
        ))}
      </div>
    </div>
  );
}
