interface RelationshipCTAProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
}

export function RelationshipCTA({
  title = "Need More Relationship Advice?",
  description = "Explore our comprehensive guides to strengthen your relationship.",
  buttonText = "Browse All Articles",
  buttonHref = "/relationship-advice",
}: RelationshipCTAProps) {
  return (
    <div className="rounded-xl border border-rose-500/30 bg-gradient-to-br from-rose-500/10 to-purple-500/10 p-8 sm:p-12 text-center mb-8">
      <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{title}</h2>
      <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">{description}</p>
      <a
        href={buttonHref}
        className="inline-block px-8 py-3 rounded-lg bg-rose-500 text-white font-semibold hover:bg-rose-600 transition-colors"
      >
        {buttonText}
      </a>
    </div>
  );
}