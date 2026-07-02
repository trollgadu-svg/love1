import Link from "next/link";

interface FeaturedArticleProps {
  id: string;
  title: string;
  slug: string;
  category?: {
    slug: string;
  };
  excerpt: string;
  image?: string;
  author?: {
    name: string;
  };
  publishedAt?: string;
}

export function FeaturedArticle({ id, title, slug, category, excerpt, image, author, publishedAt }: FeaturedArticleProps) {
  const href = category
    ? `/relationship-advice/${category.slug}/${slug}`
    : `/relationship-advice/${slug}`;

  return (
    <Link
      href={href}
      className="block rounded-xl border border-slate-700/50 bg-slate-800/30 overflow-hidden hover:border-rose-500/30 transition-all group"
    >
      {image && (
        <div className="aspect-video w-full overflow-hidden bg-slate-900">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-rose-400 transition-colors">
          {title}
        </h3>
        <p className="text-slate-300 mb-4 line-clamp-3">{excerpt}</p>
        <div className="flex items-center gap-3 text-sm text-slate-400">
          {author && <span>{author.name}</span>}
          {author && publishedAt && <span>•</span>}
          {publishedAt && <span>{new Date(publishedAt).toLocaleDateString()}</span>}
        </div>
      </div>
    </Link>
  );
}
