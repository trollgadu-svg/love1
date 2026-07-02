import Link from "next/link";

interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  category?: {
    slug: string;
  };
}

interface PopularArticlesProps {
  title?: string;
  articles: Article[];
}

export function PopularArticles({ title = "Popular Articles", articles }: PopularArticlesProps) {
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
            <h4 className="text-white font-medium group-hover:text-rose-400 transition-colors mb-1">
              {article.title}
            </h4>
            {article.excerpt && (
              <p className="text-slate-400 text-sm line-clamp-2">{article.excerpt}</p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
