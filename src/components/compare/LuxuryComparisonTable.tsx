interface TableRow {
  feature: string;
  destA: string;
  destB: string;
}

interface LuxuryComparisonTableProps {
  rows: TableRow[];
  destA: string;
  destB: string;
  title?: string;
}

export default function LuxuryComparisonTable({ rows, destA, destB, title }: LuxuryComparisonTableProps) {
  return (
    <section className="mt-20">
      <div className="mb-8 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Luxury Comparison</p>
        <h2 className="mt-2 text-3xl font-black">{title || `${destA} vs ${destB} Comparison Table`}</h2>
      </div>
      <div className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-separate border-spacing-0 text-left">
            <thead>
              <tr>
                <th className="bg-gradient-to-br from-slate-900 to-slate-800 px-6 py-5 text-sm font-semibold uppercase tracking-[0.16em] text-white">Feature</th>
                <th className="bg-gradient-to-br from-[#D4AF37] to-[#B8942D] px-6 py-5 text-sm font-semibold uppercase tracking-[0.16em] text-white">{destA}</th>
                <th className="bg-gradient-to-br from-[#1a365d] to-[#0f1f3d] px-6 py-5 text-sm font-semibold uppercase tracking-[0.16em] text-white">{destB}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.feature} className={`border-t border-slate-200 transition-colors hover:bg-slate-50 ${i % 2 === 0 ? 'bg-white' : 'bg-[#f8fafc]'}`}>
                  <td className="px-6 py-5 text-sm font-bold text-slate-900">{row.feature}</td>
                  <td className="px-6 py-5 text-sm text-slate-700">{row.destA}</td>
                  <td className="px-6 py-5 text-sm text-slate-700">{row.destB}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}