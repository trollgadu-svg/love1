"use client";

interface SectionSeparatorProps {
  icon?: string;
  title: string;
  subtitle?: string;
}

export function SectionSeparator({ icon = "❤️", title, subtitle }: SectionSeparatorProps) {
  return (
    <div className="relative my-12 first:mt-0 last:mb-0">
      {/* Decorative line */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-slate-800/60" />

      {/* Content */}
      <div className="relative flex items-center justify-center">
        <div className="bg-gradient-to-b from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f] px-6 py-3 rounded-2xl border border-slate-800/60 shadow-lg shadow-rose-500/5">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{icon}</span>
            <div>
              <h2 className="text-lg font-bold text-white">{title}</h2>
              {subtitle && (
                <p className="text-xs text-slate-400">{subtitle}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}