interface CalloutProps {
  title?: string;
  type?: string;
  content?: string;
  children?: React.ReactNode;
}

export function Callout({ title, type, content, children }: CalloutProps) {
  return (
    <div className="rounded-xl border border-sky-500/30 bg-sky-500/5 p-6 sm:p-8 mb-8">
      {title && <h3 className="text-lg font-bold text-white mb-3">{title}</h3>}
      <div className="text-slate-200 leading-relaxed">{children || content}</div>
    </div>
  );
}
