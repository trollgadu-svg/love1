interface Author {
  name: string;
  bio?: string;
  image?: string;
  credentials?: string;
}

interface AuthorCardProps {
  author: Author;
}

export function AuthorCard({ author }: AuthorCardProps) {
  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 sm:p-8 mb-8">
      <div className="flex items-start gap-4">
        {author.image && (
          <img
            src={author.image}
            alt={author.name}
            className="w-16 h-16 rounded-full object-cover flex-shrink-0"
          />
        )}
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-1">{author.name}</h3>
          {author.credentials && (
            <p className="text-sm text-rose-400 mb-2">{author.credentials}</p>
          )}
          {author.bio && <p className="text-slate-300 text-sm leading-relaxed">{author.bio}</p>}
        </div>
      </div>
    </div>
  );
}