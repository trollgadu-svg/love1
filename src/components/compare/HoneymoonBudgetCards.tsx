interface BudgetCard {
  budget: string;
  winner: string;
  detail?: string;
}

interface HoneymoonBudgetCardsProps {
  cards: BudgetCard[];
  destA: string;
  destB: string;
}

export default function HoneymoonBudgetCards({ cards, destA, destB }: HoneymoonBudgetCardsProps) {
  return (
    <section className="mt-20">
      <div className="mb-8 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Budget Guide</p>
        <h2 className="mt-2 text-3xl font-black">Honeymoon Budget Comparison</h2>
        <p className="mt-2 text-slate-500">See which destination wins at your budget level</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.budget}
            className="group relative overflow-hidden rounded-4xl border border-slate-200 bg-white p-8 shadow-lg transition-all hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-transparent" />
            <div className="relative">
              <p className="text-sm uppercase tracking-[0.2em] text-[#D4AF37]">Budget</p>
              <p className="mt-2 text-3xl font-black text-slate-900">{card.budget}</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="text-2xl">🏆</span>
                <div>
                  <p className="text-sm uppercase tracking-[0.1em] text-slate-400">Winner</p>
                  <p className="text-xl font-bold text-slate-900">{card.winner}</p>
                </div>
              </div>
              {card.detail && (
                <p className="mt-4 text-sm text-slate-500">{card.detail}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-3xl border border-slate-200 bg-[#f8fafc] p-4 text-center text-sm text-slate-500">
        * Budget estimates based on average honeymoon packages and real traveler data
      </div>
    </section>
  );
}