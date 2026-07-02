interface ChecklistItem {
  id: string;
  text: string;
}

interface ChecklistProps {
  title?: string;
  items: ChecklistItem[];
}

export function Checklist({ title = "Checklist", items }: ChecklistProps) {
  if (items.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 sm:p-8 mb-8">
      <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-3">
            <div className="w-5 h-5 rounded border-2 border-slate-600 flex-shrink-0 mt-0.5" />
            <span className="text-slate-200 leading-relaxed">{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}