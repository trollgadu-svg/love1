import { ReactNode } from "react";

export default function StatsCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: ReactNode;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-sm transition hover:-translate-y-1">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{title}</p>
        </div>
        <div className="text-pink-500">{icon}</div>
      </div>

      <h3 className="text-4xl font-black text-slate-900">{value}</h3>
    </div>
  );
}
