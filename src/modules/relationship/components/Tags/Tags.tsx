interface Tag {
  id: string;
  name: string;
  slug: string;
}

type TagInput = string | Tag;

interface TagsProps {
  tags: TagInput[];
}

export function Tags({ tags }: TagsProps) {
  if (tags.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 sm:p-8 mb-8">
      <h3 className="text-lg font-bold text-white mb-4">Tags</h3>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, index) => {
          const displayName = typeof tag === "string" ? tag : tag.name;
          const key = typeof tag === "string" ? `tag-${index}` : tag.id;
          return (
            <span
              key={key}
              className="px-3 py-1 rounded-full bg-slate-900/50 border border-slate-700/50 text-slate-300 text-sm"
            >
              {displayName}
            </span>
          );
        })}
      </div>
    </div>
  );
}
