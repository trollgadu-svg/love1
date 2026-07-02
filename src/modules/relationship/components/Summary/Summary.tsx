interface SummaryProps {
  title?: string;
  children?: React.ReactNode;
  content?: string;
}

export function Summary({ title = "Summary", children, content }: SummaryProps) {
  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 sm:p-8 mb-8">
      <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
      <div className="text-slate-200 leading-relaxed">{children || content}</div>
    </div>
  );
}
