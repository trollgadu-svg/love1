import type { ComparisonRow } from '@/data/experience-gifts/comparison';

interface Props {
  data: ComparisonRow[];
}

export function ComparisonTable({ data }: Props) {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">Comparison</span>
          <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
            Experience Gifts{' '}
            <span className="font-serif italic text-[#C9A96E]">Compared</span>
          </h2>
          <p className="mx-auto mt-4 max-w-6xl text-[#111111]/60">
            Compare experiences side by side to find the perfect match for any couple.
          </p>
        </div>

        <div className="overflow-x-auto rounded-[24px] border border-[#111111]/10 shadow-sm">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="bg-[#F8F5EF] border-b border-[#111111]/10">
                <th className="px-5 py-4 text-xs font-medium uppercase tracking-wider text-[#111111]/60">Experience</th>
                <th className="px-5 py-4 text-xs font-medium uppercase tracking-wider text-[#111111]/60">Budget</th>
                <th className="px-5 py-4 text-xs font-medium uppercase tracking-wider text-[#111111]/60">Romance</th>
                <th className="px-5 py-4 text-xs font-medium uppercase tracking-wider text-[#111111]/60">Adventure</th>
                <th className="px-5 py-4 text-xs font-medium uppercase tracking-wider text-[#111111]/60">Planning</th>
                <th className="px-5 py-4 text-xs font-medium uppercase tracking-wider text-[#111111]/60">Best For</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr
                  key={row.experience}
                  className={`border-b border-[#111111]/5 transition-colors hover:bg-[#F8F5EF]/50 ${i % 2 === 0 ? 'bg-white' : 'bg-[#F8F5EF]/20'}`}
                >
                  <td className="px-5 py-4 text-sm font-medium text-[#111111] whitespace-nowrap">{row.experience}</td>
                  <td className="px-5 py-4 text-sm text-[#C9A96E]">{row.budget}</td>
                  <td className="px-5 py-4 text-sm text-[#C9A96E]">{row.romance}</td>
                  <td className="px-5 py-4 text-sm text-[#C9A96E]">{row.adventure}</td>
                  <td className="px-5 py-4 text-sm text-[#111111]/60">{row.planning}</td>
                  <td className="px-5 py-4 text-sm text-[#111111]/60">{row.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-[#111111]/40 text-center">
          Ratings: ★★★★★ = Excellent | ★★★★☆ = Great | ★★★☆☆ = Good | ★★☆☆☆ = Fair | ★☆☆☆☆ = Low
        </p>
      </div>
    </section>
  );
}