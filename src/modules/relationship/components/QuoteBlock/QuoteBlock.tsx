interface QuoteBlockProps {
  id?: string;
  quote?: string;
  text?: string;
  author?: string;
  source?: string;
}

export function QuoteBlock({ quote, text, author, source }: QuoteBlockProps) {
  const displayQuote = quote || text || "";
  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-8 sm:p-12 mb-8 relative">
      <svg
        className="absolute top-6 left-6 h-12 w-12 text-rose-500/20"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
      </svg>
      <blockquote className="relative z-10">
        <p className="text-xl sm:text-2xl text-white leading-relaxed mb-4 italic">&ldquo;{displayQuote}&rdquo;</p>
        {(author || source) && (
          <footer className="text-slate-400">
            {author && <span>&mdash; {author}</span>}
            {source && <span className="ml-1 text-slate-500">, {source}</span>}
          </footer>
        )}
      </blockquote>
    </div>
  );
}