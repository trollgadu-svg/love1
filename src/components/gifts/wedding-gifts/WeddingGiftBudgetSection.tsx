type BudgetGuidanceItem = {
  title: string;
  summary: string;
  range: string;
  note: string;
};

export function WeddingGiftBudgetSection({ budgetGuidance }: { budgetGuidance: BudgetGuidanceItem[] }) {
  return (
    <section className="border-y border-[#d8c8b4] bg-[#29251f] px-5 py-20 text-[#fffaf4] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-(--font-playfair) text-4xl sm:text-5xl">Wedding Gifts by Budget</h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-5">
          {budgetGuidance.map((item) => (
            <div key={item.title} className="rounded-[1.25rem] border border-white/10 bg-white/5 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#e8cda8]">{item.title}</h3>
              <p className="mt-3 text-sm font-medium text-[#f8f4ee]">{item.summary}</p>
              <p className="mt-3 text-sm leading-6 text-[#e8ded2]">{item.range}</p>
              <p className="mt-3 text-xs leading-6 text-[#d8c8b4]">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
