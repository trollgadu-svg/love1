'use client';

import { useState } from 'react';

/**
 * ResearchPanel — Premium expandable research panel
 *
 * Shows:
 *   Articles searched
 *   Topics matched
 *   Expert recommendations
 *   Relationship themes detected
 *
 * Displayed inside premium expandable panel.
 */

interface ResearchPanelProps {
  articleCount: number;
  themes: { name: string; score: number }[];
  expertRecommendationCount: number;
  articleTitles: string[];
}

export function ResearchPanel({
  articleCount,
  themes,
  expertRecommendationCount,
  articleTitles,
}: ResearchPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="rounded-[18px] overflow-hidden backdrop-blur-xl transition-all duration-300"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(253,248,243,0.55) 100%)',
        border: '1px solid rgba(232,196,196,0.06)',
      }}
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-5 text-left"
        aria-expanded={isExpanded}
      >
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#B8956E' }} />
          <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
            Research
          </span>
        </div>
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
          style={{ color: '#C98A8A' }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isExpanded && (
        <div className="px-5 pb-5 animate-fade-slide-up">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div
              className="rounded-[12px] p-3"
              style={{ background: 'rgba(255,255,255,0.4)' }}
            >
              <span className="text-lg font-medium" style={{ color: '#4A3728' }}>{articleCount}</span>
              <p className="text-[10px] font-light mt-0.5" style={{ color: '#8B7355' }}>Articles searched</p>
            </div>
            <div
              className="rounded-[12px] p-3"
              style={{ background: 'rgba(255,255,255,0.4)' }}
            >
              <span className="text-lg font-medium" style={{ color: '#4A3728' }}>{themes.length}</span>
              <p className="text-[10px] font-light mt-0.5" style={{ color: '#8B7355' }}>Topics matched</p>
            </div>
            <div
              className="rounded-[12px] p-3"
              style={{ background: 'rgba(255,255,255,0.4)' }}
            >
              <span className="text-lg font-medium" style={{ color: '#4A3728' }}>{expertRecommendationCount}</span>
              <p className="text-[10px] font-light mt-0.5" style={{ color: '#8B7355' }}>Expert recommendations</p>
            </div>
            <div
              className="rounded-[12px] p-3"
              style={{ background: 'rgba(255,255,255,0.4)' }}
            >
              <span className="text-lg font-medium" style={{ color: '#4A3728' }}>{themes.length}</span>
              <p className="text-[10px] font-light mt-0.5" style={{ color: '#8B7355' }}>Themes detected</p>
            </div>
          </div>

          {themes.length > 0 && (
            <div className="mb-3">
              <p className="text-[10px] font-medium mb-2" style={{ color: 'rgba(139,115,85,0.4)' }}>
                Relationship themes detected
              </p>
              <div className="flex flex-wrap gap-1.5">
                {themes.map((theme) => (
                  <span
                    key={theme.name}
                    className="px-2.5 py-1 rounded-full text-[10px] font-medium"
                    style={{
                      background: 'rgba(201,138,138,0.08)',
                      color: '#8B7355',
                      border: '1px solid rgba(232,196,196,0.1)',
                    }}
                  >
                    {theme.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {articleTitles.length > 0 && (
            <div>
              <p className="text-[10px] font-medium mb-2" style={{ color: 'rgba(139,115,85,0.4)' }}>
                Articles searched
              </p>
              <div className="space-y-1">
                {articleTitles.slice(0, 4).map((title, i) => (
                  <p key={i} className="text-[10px] font-light" style={{ color: '#8B7355' }}>
                    • {title}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}