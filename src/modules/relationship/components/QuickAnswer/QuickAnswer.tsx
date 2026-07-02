interface QuickAnswerProps {
  question?: string;
  answer: string;
  detailedAnswer?: string;
}

export function QuickAnswer({ question, answer, detailedAnswer }: QuickAnswerProps) {
  return (
    <div className="rounded-xl border border-rose-500/30 bg-gradient-to-br from-rose-500/10 to-purple-500/10 p-6 sm:p-8 mb-8">
      <div className="flex items-center gap-2 mb-3">
        <svg className="h-5 w-5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
        <h3 className="text-lg font-bold text-white">Quick Answer</h3>
      </div>
      {question && <p className="text-rose-400 text-sm font-medium mb-2">{question}</p>}
      <p className="text-slate-200 leading-relaxed">{answer}</p>
      {detailedAnswer && (
        <details className="group mt-3">
          <summary className="cursor-pointer text-sm text-rose-400 hover:text-rose-300 font-medium transition-colors list-none flex items-center gap-2">
            <svg className="w-4 h-4 transition-transform group-open:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m9 4.5 6.75 6.75L9 18" />
            </svg>
            Read more
          </summary>
          <p className="mt-2 text-slate-300 leading-relaxed">{detailedAnswer}</p>
        </details>
      )}
    </div>
  );
}
