interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({
  title = "No articles found",
  description = "Try adjusting your search or filter to find what you're looking for.",
}: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-12 text-center mb-8">
      <svg
        className="mx-auto h-12 w-12 text-slate-600 mb-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400">{description}</p>
    </div>
  );
}