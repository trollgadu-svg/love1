import Link from "next/link";

interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  category?: {
    slug: string;
  };
}

interface LatestArticlesProps {
  title?: string;
  articles: Article[];
}

export function LatestArticles({ title = "Latest Articles", articles }: LatestArticlesProps) {
  if (articles.length === 0) return null;

  const hrefFor = (article: Article) =>
    article.category
      ? `/relationship-advice/${article.category.slug}/${article.slug}`
      : `/relationship-advice/${article.slug}`;

  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 sm:p-8 mb-8">
      <h3 className="text-2xl font-bold text-white mb-6">{title}</h3>
      <div className="space-y-4">
        {articles.map((article) => (
          <Link
            key={article.id}
            href={hrefFor(article)}
            className="block group"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h4 className="text-white font-medium group-hover:text-rose-400 transition-colors mb-1">
                  {article.title}
                </h4>
                {article.excerpt && (
                  <p className="text-slate-400 text-sm line-clamp-2">{article.excerpt}</p>
                )}
              </div>
              {article.publishedAt && (
                <span className="text-slate-500 text-sm whitespace-nowrap">
                  {new Date(article.publishedAt).toLocaleDateString()}
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
