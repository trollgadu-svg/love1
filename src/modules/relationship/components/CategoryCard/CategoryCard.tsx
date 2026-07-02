import Link from "next/link";

interface CategoryCardProps {
  id: string;
  name: string;
  slug: string;
  description?: string;
  articleCount?: number;
}

export function CategoryCard({ id, name, slug, description, articleCount }: CategoryCardProps) {
  return (
    <Link
      href={`/relationship-advice/${slug}`}
      className="block rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 hover:border-rose-500/30 transition-all group"
    >
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-rose-400 transition-colors">
        {name}
      </h3>
      {description && <p className="text-slate-400 text-sm mb-3 line-clamp-2">{description}</p>}
      {articleCount !== undefined && (
        <p className="text-slate-500 text-sm">{articleCount} articles</p>
      )}
    </Link>
  );
}