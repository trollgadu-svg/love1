interface KeyTakeaway {
  id: string;
  text: string;
}

type TakeawayItem = string | KeyTakeaway;

interface KeyTakeawaysProps {
  title?: string;
  takeaways?: KeyTakeaway[];
  items?: string[];
}

export function KeyTakeaways({ title = "Key Takeaways", takeaways, items }: KeyTakeawaysProps) {
  // Support both object arrays (takeaways) and string arrays (items)
  const list = takeaways && takeaways.length > 0
    ? takeaways
    : items && items.length > 0
      ? items.map((text, i) => ({ id: `kt-${i}`, text }))
      : [];

  if (list.length === 0) return null;

  return (
    <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-6 sm:p-8 mb-8">
      <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
      <ul className="space-y-3">
        {list.map((takeaway) => (
          <li key={takeaway.id} className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-slate-200 leading-relaxed">{takeaway.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
