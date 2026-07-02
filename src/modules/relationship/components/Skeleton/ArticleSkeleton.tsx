export function ArticleSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 sm:p-8 mb-8">
        <div className="h-8 bg-slate-700/50 rounded w-3/4 mb-4" />
        <div className="h-4 bg-slate-700/50 rounded w-1/2 mb-8" />
        <div className="space-y-3">
          <div className="h-4 bg-slate-700/50 rounded" />
          <div className="h-4 bg-slate-700/50 rounded w-5/6" />
          <div className="h-4 bg-slate-700/50 rounded w-4/6" />
        </div>
      </div>
      <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 sm:p-8 mb-8">
        <div className="h-6 bg-slate-700/50 rounded w-1/3 mb-4" />
        <div className="space-y-3">
          <div className="h-4 bg-slate-700/50 rounded" />
          <div className="h-4 bg-slate-700/50 rounded w-5/6" />
        </div>
      </div>
    </div>
  );
}