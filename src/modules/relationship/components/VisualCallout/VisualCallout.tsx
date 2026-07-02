"use client";

const CALLOUT_STYLES = {
  insight: {
    icon: "💡",
    border: "border-amber-500/20",
    bg: "bg-amber-500/5",
    accent: "text-amber-400",
    label: "Expert Insight",
  },
  tip: {
    icon: "❤️",
    border: "border-rose-500/20",
    bg: "bg-rose-500/5",
    accent: "text-rose-400",
    label: "LoveVerse Tip",
  },
  warning: {
    icon: "⚠️",
    border: "border-red-500/20",
    bg: "bg-red-500/5",
    accent: "text-red-400",
    label: "Common Mistake",
  },
  remember: {
    icon: "📌",
    border: "border-sky-500/20",
    bg: "bg-sky-500/5",
    accent: "text-sky-400",
    label: "Remember",
  },
  psychology: {
    icon: "🧠",
    border: "border-purple-500/20",
    bg: "bg-purple-500/5",
    accent: "text-purple-400",
    label: "Psychology",
  },
  example: {
    icon: "✨",
    border: "border-emerald-500/20",
    bg: "bg-emerald-500/5",
    accent: "text-emerald-400",
    label: "Example",
  },
};

type CalloutVariant = keyof typeof CALLOUT_STYLES;

interface VisualCalloutProps {
  variant?: CalloutVariant;
  title?: string;
  children: React.ReactNode;
}

export function VisualCallout({
  variant = "tip",
  title,
  children,
}: VisualCalloutProps) {
  const style = CALLOUT_STYLES[variant];

  return (
    <div className={`relative my-8 rounded-xl border ${style.border} ${style.bg} p-6`}>
      {/* Decorative top bar */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 rounded-t-xl ${style.border.replace("border-", "bg-").replace("/20", "/30")}`} />

      <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg ${style.bg}`}>
          {style.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-xs font-semibold uppercase tracking-wider ${style.accent}`}>
              {title || style.label}
            </span>
          </div>
          <div className="text-sm text-slate-300 leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}