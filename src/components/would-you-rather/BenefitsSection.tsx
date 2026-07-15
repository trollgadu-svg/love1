interface BenefitsSectionProps {
  title: string;
  benefits: {
    title: string;
    paragraphs: string[];
  }[];
}

export default function BenefitsSection({ title, benefits }: BenefitsSectionProps) {
  return (
    <section id="benefits">
      <h2 className="text-3xl sm:text-4xl font-black text-white mb-8 text-center sm:text-left">{title}</h2>
      <div className="space-y-6">
        {benefits.map((benefit) => (
          <div key={benefit.title} className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.08] backdrop-blur-sm">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              {benefit.title}
            </h3>
            <div className="space-y-3 text-white/70 leading-relaxed text-sm sm:text-base">
              {benefit.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}