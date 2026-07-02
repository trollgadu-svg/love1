interface WarningBoxProps {
  title?: string;
  type?: string;
  content?: string;
  children?: React.ReactNode;
}

export function WarningBox({ title = "Warning", type, content, children }: WarningBoxProps) {
  // Support both children (legacy) and content (from spread)
  const displayTitle = type && type !== "warning" ? `${title} - ${type}` : title;
  return (
    <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-6 sm:p-8 mb-8">
      <div className="flex items-center gap-2 mb-3">
        <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        <h3 className="text-lg font-bold text-white">{displayTitle}</h3>
      </div>
      <div className="text-slate-200 leading-relaxed">{children || content}</div>
    </div>
  );
}
