interface RelationshipHeroProps {
  title: string;
  excerpt: string;
  category: {
    name: string;
    slug: string;
  };
  updatedAt: string;
  readingTime: number;
  author: {
    name: string;
    role?: string;
  };
}

export function RelationshipHero({
  title,
  excerpt,
  category,
  updatedAt,
  readingTime,
  author,
}: RelationshipHeroProps) {
  return (
    <div className="rounded-xl border border-slate-700/50 bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-8 sm:p-12 mb-8">
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 text-sm font-medium">
          {category.name}
        </span>
        <span className="text-sm text-slate-500">Updated {updatedAt}</span>
        <span className="text-sm text-slate-500">•</span>
        <span className="text-sm text-slate-500">{readingTime} min read</span>
      </div>

      <h1 className="text-[1.65rem] font-bold text-white mb-4 leading-snug sm:text-4xl md:text-5xl lg:text-6xl">
        {title}
      </h1>

      <p className="text-lg sm:text-xl text-slate-300 mb-8 leading-relaxed">
        {excerpt}
      </p>

      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-rose-400 to-purple-400 flex items-center justify-center text-white font-bold">
          {author.name.charAt(0)}
        </div>
        <div>
          <p className="text-white font-semibold">{author.name}</p>
          {author.role && <p className="text-sm text-slate-400">{author.role}</p>}
        </div>
      </div>
    </div>
  );
}