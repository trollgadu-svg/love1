interface PsychologySectionProps {
  title: string;
  paragraphs: string[];
  subsections: { heading: string; text: string }[];
}

export default function PsychologySection({ title, paragraphs, subsections }: PsychologySectionProps) {
  return (
    <section id="psychology">
      <h2 className="text-3xl sm:text-4xl font-black text-white mb-6 text-center sm:text-left">{title}</h2>
      <div className="space-y-4 text-white/70 leading-relaxed mb-8">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {subsections.map((sub) => (
          <div key={sub.heading} className="p-6 rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.08]">
            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              {sub.heading}
            </h3>
            <p className="text-white/60 text-sm leading-relaxed">{sub.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}