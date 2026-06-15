import { BudgetTier } from "@/types/dateIdea";

interface Props {
  budgetGuide: BudgetTier[];
}

export default function DateIdeaBudgetGuide({ budgetGuide }: Props) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
      <div className="text-center mb-10 sm:mb-14">
        <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.35em] text-xs font-black">
          Investment Guide
        </span>

        <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
          Budget Guide
        </h2>

        <p className="mt-4 text-[#5c4e3e] max-w-2xl mx-auto leading-7">
          Choose an experience that fits your comfort zone. Every budget tier can create unforgettable moments.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
        {budgetGuide.map((tier, idx) => (
          <div
            key={idx}
            className="bg-[#fffdf9] border border-[#e7dfd3] rounded-3xl p-7 transition-all duration-300 hover:border-[#ff2f7b]/30 hover:shadow-lg hover:-translate-y-1"
          >
            <div className="text-3xl mb-4">{tier.icon}</div>
            <h3 className="text-xl font-black text-[#09122C] mb-2">{tier.tier}</h3>
            <p className="text-sm font-semibold text-[#ff2f7b] mb-1">{tier.range}</p>
            <p className="text-xs text-[#5c4e3e]/70 mb-3">
              {(() => {
                const range = tier.range;
                // Parse INR range and convert to approximate USD
                const match = range.match(/₹([0-9,]+)\s*-\s*₹([0-9,]+)/);
                if (match) {
                  const inrMin = parseInt(match[1].replace(/,/g, ''));
                  const inrMax = parseInt(match[2].replace(/,/g, ''));
                  const usdMin = Math.round(inrMin / 85);
                  const usdMax = Math.round(inrMax / 85);
                  return `~$${usdMin.toLocaleString()} - $${usdMax.toLocaleString()} USD`;
                }
                return '';
              })()}
            </p>
            <p className="text-sm text-[#5c4e3e] leading-6">{tier.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}