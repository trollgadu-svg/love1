import { BudgetTier } from "@/types/dateIdea";

interface Props {
  budgetGuide: BudgetTier[];
}

export default function DateIdeaBudgetGuide({ budgetGuide }: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-amber-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
              Investment Guide
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
            <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
              Budget Guide
            </span>
          </h2>

          <p className="mt-3 md:mt-4 text-xs md:text-base leading-6 md:leading-7 text-white/40 max-w-2xl mx-auto">
            These are indicative estimates, not live quotes. Check the total for two people, including transport, food, entry fees, taxes and any equipment. Prices and currency conversions can change.
          </p>
        </div>

        <div className="grid gap-4 md:gap-6 md:grid-cols-3 max-w-5xl mx-auto">
          {budgetGuide.map((tier, idx) => (
            <div
              key={idx}
              className="group rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-6 md:p-8 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1"
            >
              <div className="text-3xl md:text-4xl mb-4">{tier.icon}</div>
              <h3 className="text-xl md:text-2xl font-bold text-white/80 group-hover:text-white transition-colors mb-2">{tier.tier}</h3>
              <p className="text-sm font-bold text-amber-400 mb-1">{tier.range}</p>
              <p className="text-[10px] md:text-xs text-white/30 mb-3">
                {(() => {
                  const range = tier.range;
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
              <p className="text-xs md:text-sm text-white/50 leading-6 group-hover:text-white/60 transition-colors">{tier.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}