'use client';

/**
 * AIConfidenceIndicator — "Very confident / Reasonably confident / Limited information"
 *
 * Instead of High/Medium/Low, shows human-readable confidence with explanation.
 */

interface AIConfidenceIndicatorProps {
  level: 'very_confident' | 'reasonably_confident' | 'limited';
  explanation: string;
  articleCount: number;
  themeCount: number;
}

const CONFIDENCE_CONFIG = {
  very_confident: {
    label: 'Very confident',
    color: '#4A7A5A',
    bg: 'rgba(74,122,90,0.08)',
    dotColor: '#4A7A5A',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  reasonably_confident: {
    label: 'Reasonably confident',
    color: '#B8956E',
    bg: 'rgba(184,149,110,0.08)',
    dotColor: '#B8956E',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  limited: {
    label: 'Limited information',
    color: '#C99550',
    bg: 'rgba(201,149,80,0.08)',
    dotColor: '#C99550',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
      </svg>
    ),
  },
};

export function AIConfidenceIndicator({
  level,
  explanation,
  articleCount,
  themeCount,
}: AIConfidenceIndicatorProps) {
  const config = CONFIDENCE_CONFIG[level];

  return (
    <div
      className="rounded-[14px] p-4 transition-all duration-200 hover:scale-[1.01]"
      style={{ background: config.bg }}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: config.dotColor }} />
        <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: config.color }}>
          Confidence
        </span>
      </div>

      <div className="flex items-center gap-2 mb-1.5">
        <span style={{ color: config.color }}>{config.icon}</span>
        <span className="text-sm font-medium" style={{ color: '#4A3728' }}>
          {config.label}
        </span>
      </div>

      <p className="text-xs font-light leading-relaxed" style={{ color: '#8B7355' }}>
        {explanation}
      </p>

      <div className="flex gap-3 mt-2">
        <span className="text-[10px] font-light" style={{ color: 'rgba(139,115,85,0.4)' }}>
          {articleCount} articles matched
        </span>
        <span className="text-[10px] font-light" style={{ color: 'rgba(139,115,85,0.4)' }}>
          {themeCount} themes
        </span>
      </div>
    </div>
  );
}