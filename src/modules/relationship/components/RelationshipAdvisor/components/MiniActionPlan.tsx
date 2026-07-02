'use client';

/**
 * MiniActionPlan — Small achievable tasks after advice
 *
 * After advice generates:
 *   Today's Action
 *   This Week
 *   Next Conversation
 *   Reflection Question
 */

interface ActionPlanItem {
  label: string;
  action: string;
  icon: 'today' | 'week' | 'conversation' | 'reflection';
}

interface MiniActionPlanProps {
  items: ActionPlanItem[];
}

const ICONS: Record<string, React.ReactNode> = {
  today: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="12" cy="12" r="10" />
      <path strokeLinecap="round" d="M12 6v6l4 2" />
    </svg>
  ),
  week: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path strokeLinecap="round" d="M3 10h18M8 2v4M16 2v4" />
    </svg>
  ),
  conversation: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  reflection: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
};

const LABEL_STYLES: Record<string, { color: string; bg: string }> = {
  today: { color: '#C98A8A', bg: 'rgba(201,138,138,0.08)' },
  week: { color: '#B8956E', bg: 'rgba(184,149,110,0.08)' },
  conversation: { color: '#D4A854', bg: 'rgba(212,168,84,0.08)' },
  reflection: { color: '#8B7355', bg: 'rgba(139,115,85,0.08)' },
};

export function MiniActionPlan({ items }: MiniActionPlanProps) {
  if (items.length === 0) return null;

  return (
    <div
      className="rounded-[20px] p-6 backdrop-blur-xl"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(253,248,243,0.7) 100%)',
        border: '1px solid rgba(232,196,196,0.06)',
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#C98A8A' }} />
        <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
          Small steps forward
        </span>
      </div>

      <div className="space-y-3">
        {items.map((item, i) => {
          const style = LABEL_STYLES[item.icon] || LABEL_STYLES.today;
          return (
            <div
              key={i}
              className="flex items-start gap-3 p-3 rounded-[12px] transition-all duration-200 hover:scale-[1.01]"
              style={{ background: style.bg }}
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ color: style.color, background: 'rgba(255,255,255,0.5)' }}
              >
                {ICONS[item.icon] || ICONS.today}
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: style.color }}>
                  {item.label}
                </span>
                <p className="text-sm font-light mt-0.5 leading-relaxed" style={{ color: '#4A3728' }}>
                  {item.action}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}