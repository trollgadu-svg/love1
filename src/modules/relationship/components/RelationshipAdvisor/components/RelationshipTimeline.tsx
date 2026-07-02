'use client';

/**
 * RelationshipTimeline — Elegant vertical timeline
 *
 * If user shares multiple events, automatically generates:
 *   Today
 *   ↓
 *   Last Week
 *   ↓
 *   Last Month
 *   ↓
 *   Current Challenge
 *
 * Uses elegant vertical timeline with dots and connecting lines.
 */

interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'milestone' | 'challenge' | 'insight' | 'current';
}

interface RelationshipTimelineProps {
  events: TimelineEvent[];
}

const TYPE_COLORS: Record<string, string> = {
  milestone: '#4A7A5A',
  challenge: '#C99550',
  insight: '#B8956E',
  current: '#C98A8A',
};

const TYPE_LABELS: Record<string, string> = {
  milestone: 'Milestone',
  challenge: 'Challenge',
  insight: 'Insight',
  current: 'Current',
};

export function RelationshipTimeline({ events }: RelationshipTimelineProps) {
  if (events.length < 2) return null;

  return (
    <div
      className="rounded-[20px] p-6 backdrop-blur-xl"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.65) 0%, rgba(253,248,243,0.65) 100%)',
        border: '1px solid rgba(232,196,196,0.06)',
      }}
    >
      <div className="flex items-center gap-2 mb-5">
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#C98A8A' }} />
        <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
          Your Timeline
        </span>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div
          className="absolute left-[11px] top-2 bottom-2 w-px"
          style={{ background: 'linear-gradient(180deg, rgba(201,138,138,0.3), rgba(201,138,138,0.05))' }}
        />

        <div className="space-y-5">
          {events.map((event, i) => {
            const color = TYPE_COLORS[event.type] || '#B8956E';
            const label = TYPE_LABELS[event.type] || 'Event';
            return (
              <div key={event.id} className="relative flex items-start gap-4">
                {/* Dot */}
                <div
                  className="relative z-10 w-[23px] h-[23px] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: `${color}22`,
                    border: `2px solid ${color}`,
                  }}
                >
                  <div
                    className="w-[7px] h-[7px] rounded-full"
                    style={{ background: color }}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 pt-0.5">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color }}>
                      {label}
                    </span>
                    <span className="text-[10px] font-light" style={{ color: 'rgba(139,115,85,0.3)' }}>
                      {event.date}
                    </span>
                  </div>
                  <p className="text-sm font-medium leading-snug" style={{ color: '#4A3728' }}>
                    {event.title}
                  </p>
                  {event.description && (
                    <p className="text-xs font-light mt-0.5 leading-relaxed" style={{ color: '#8B7355' }}>
                      {event.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}