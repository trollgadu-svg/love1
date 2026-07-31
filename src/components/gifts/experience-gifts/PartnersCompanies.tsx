import type { GiftCompany } from '@/data/experience-gifts/companies';

interface Props {
  companies: GiftCompany[];
}

export function PartnersCompanies({ companies }: Props) {
  return (
    <section className="bg-[#F8F5EF] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">Partners</span>
          <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
            Top Experience Gift{' '}
            <span className="font-serif italic text-[#C9A96E]">Companies</span>
          </h2>
          <p className="mx-auto mt-4 max-w-7xl text-[#111111]/60">
            Trusted companies offering premium experience gifts that are easy to book and beautifully packaged.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {companies.map((company) => (
            <a
              key={company.name}
              href={company.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-[24px] border border-[#111111]/10 bg-white p-6 transition hover:border-[#C9A96E]/50 hover:shadow-lg hover:-translate-y-0.5"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]">Gift Company</p>
              <h3 className="mt-4 text-lg font-light text-[#111111]">{company.name}</h3>
              <p className="mt-2 text-sm text-[#111111]/50">{company.description}</p>
              <p className="mt-4 text-xs font-medium text-[#C9A96E] group-hover:text-[#111111] transition">
                Visit site →
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}