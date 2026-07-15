interface DateNightGuideProps {
  title: string;
  intro: string;
  scenarios: { title: string; description: string }[];
}

export default function DateNightGuide({ title, intro, scenarios }: DateNightGuideProps) {
  return (
    <section id="date-night-guide">
      <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 text-center sm:text-left">{title}</h2>
      <p className="text-white/60 mb-8 max-w-2xl leading-relaxed text-center sm:text-left">{intro}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {scenarios.map((s) => (
          <div key={s.title} className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.05] transition-all duration-300">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              <h3 className="text-white font-bold">{s.title}</h3>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}