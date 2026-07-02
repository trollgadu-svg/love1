import Link from "next/link";

interface Article {
  id: string;
  title: string;
  slug: string;
  category?: {
    slug: string;
  };
}

interface NextPreviousProps {
  previous?: Article;
  next?: Article;
}

export function NextPrevious({ previous, next }: NextPreviousProps) {
  if (!previous && !next) return null;

  const hrefFor = (article: Article) =>
    article.category
      ? `/relationship-advice/${article.category.slug}/${article.slug}`
      : `/relationship-advice/${article.slug}`;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
      {previous ? (
        <Link
          href={hrefFor(previous)}
          className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 hover:border-rose-500/30 transition-colors group"
        >
          <span className="text-slate-400 text-sm mb-2 block">Previous</span>
          <h4 className="text-white font-medium group-hover:text-rose-400 transition-colors">
            {previous.title}
          </h4>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={hrefFor(next)}
          className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 hover:border-rose-500/30 transition-colors group text-right"
        >
          <span className="text-slate-400 text-sm mb-2 block">Next</span>
          <h4 className="text-white font-medium group-hover:text-rose-400 transition-colors">
            {next.title}
          </h4>
        </Link>
      ) : (
        <div />
      )}
    </div>
  );
}
