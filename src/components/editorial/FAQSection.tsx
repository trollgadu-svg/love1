import type { FAQItem } from "@/types/loveStories";

interface FAQSectionProps {
  items: FAQItem[];
  title?: string;
  label?: string;
}

export default function FAQSection({
  items,
  title = "Frequently Asked Questions",
  label = "Common Questions",
}: FAQSectionProps) {
  return (
    <section
      className="bg-[#F6EEE7] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20"
      aria-labelledby="faq-title"
    >
      <div className="max-w-[1000px] mx-auto">
        {/* LABEL */}
        <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
          {label}
        </span>

        {/* TITLE */}
        <h2
          id="faq-title"
          className="text-[#171717] text-[36px] sm:text-[48px] lg:text-[56px] leading-[0.95] tracking-[-0.03em] font-black mt-4 mb-12"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h2>

        {/* FAQ ITEMS */}
        <div className="space-y-6">
          {items.map((item, index) => (
            <details
              key={index}
              className="group bg-white/60 backdrop-blur-sm rounded-2xl border border-white/80 overflow-hidden transition-all duration-300"
            >
              <summary className="flex items-center justify-between px-6 sm:px-8 py-5 sm:py-6 cursor-pointer list-none text-[#171717] text-[17px] sm:text-[19px] font-bold font-[Poppins] hover:text-[#B76E79] transition-colors duration-300">
                <span>{item.question}</span>
                <span className="text-[#B76E79] text-[20px] group-open:rotate-45 transition-transform duration-300 flex-shrink-0 ml-4">
                  +
                </span>
              </summary>
              <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                <p className="text-[#5A5552] text-[15px] sm:text-[16px] leading-[1.8] font-[Poppins] font-light">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}