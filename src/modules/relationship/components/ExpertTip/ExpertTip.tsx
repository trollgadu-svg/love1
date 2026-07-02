interface ExpertTipProps {
  author?: string;
  authorName?: string;
  content?: string;
  children?: React.ReactNode;
}

export function ExpertTip({ author, authorName, content, children }: ExpertTipProps) {
  const displayAuthor = author || authorName;
  return (
    <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-6 sm:p-8 mb-8">
      <div className="flex items-center gap-2 mb-3">
        <svg className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
        <h3 className="text-lg font-bold text-white">Expert Tip</h3>
        {displayAuthor && <span className="text-slate-400 text-sm">by {displayAuthor}</span>}
      </div>
      <div className="text-slate-200 leading-relaxed">
        {children || content}
      </div>
    </div>
  );
}
