'use client';

import { useMemo } from 'react';

/**
 * RelationshipInsightCards — Elegant insight cards
 *
 * Generates:
 *   Relationship Strengths
 *   Potential Risks
 *   Communication Style
 *   Emotional Needs
 *   Conflict Pattern
 *   Trust Level
 *   Attachment Clues
 *
 * Displayed as elegant cards. Never overstates certainty.
 */

interface InsightCard {
  id: string;
  emoji: string;
  label: string;
  description: string;
  confidence: 'high' | 'medium' | 'low';
}

interface RelationshipInsightCardsProps {
  insights: InsightCard[];
}

const CONFIDENCE_LABELS = {
  high: { text: 'Clear pattern', color: '#4A7A5A' },
  medium: { text: 'Possible pattern', color: '#B8956E' },
  low: { text: 'Subtle clue', color: '#C99550' },
};

const CARD_CONFIG: Record<string, { emoji: string; bg: string }> = {
  strength: { emoji: '✦', bg: 'rgba(74,122,90,0.06)' },
  risk: { emoji: '○', bg: 'rgba(201,149,80,0.06)' },
  communication: { emoji: '◈', bg: 'rgba(184,149,110,0.06)' },
  emotional: { emoji: '♥', bg: 'rgba(201,138,138,0.06)' },
  conflict: { emoji: '△', bg: 'rgba(201,149,80,0.06)' },
  trust: { emoji: '◇', bg: 'rgba(74,122,90,0.06)' },
  attachment: { emoji: '○', bg: 'rgba(184,149,110,0.06)' },
};

export function RelationshipInsightCards({ insights }: RelationshipInsightCardsProps) {
  if (insights.length === 0) return null;

  return (
    <div className="space-y-2">
      {insights.map((insight) => {
        const config = CARD_CONFIG[insight.id.split('-')[1]] || CARD_CONFIG.strength;
        const confidenceInfo = CONFIDENCE_LABELS[insight.confidence];

        return (
          <div
            key={insight.id}
            className="group rounded-[14px] p-4 transition-all duration-200 hover:scale-[1.01] cursor-default"
            style={{ background: config.bg }}
          >
            <div className="flex items-start gap-3">
              <span className="text-base mt-0.5" style={{ color: confidenceInfo.color }}>
                {config.emoji}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium" style={{ color: '#4A3728' }}>
                    {insight.label}
                  </span>
                  <span
                    className="text-[9px] font-medium px-1.5 py-0.5 rounded-full flex-shrink-0"
                    style={{
                      color: confidenceInfo.color,
                      background: `${confidenceInfo.color}11`,
                    }}
                  >
                    {confidenceInfo.text}
                  </span>
                </div>
                <p className="text-xs font-light mt-0.5 leading-relaxed" style={{ color: '#8B7355' }}>
                  {insight.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}