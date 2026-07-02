'use client';

import { useMemo } from 'react';

/**
 * PremiumFeaturesPanel — Placeholder UI for future premium features
 *
 * Design placeholder UI for:
 *   Relationship Score
 *   Attachment Style
 *   Communication Pattern
 *   Conflict Analysis
 *   Love Language
 *   Emotional Compatibility
 *
 * Do NOT fake results. Only show when enough information exists.
 */

interface PremiumFeature {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  status: 'available' | 'coming_soon' | 'insufficient_data';
  readiness: number; // 0-100, how much data exists
}

interface PremiumFeaturesPanelProps {
  conversationCount: number;
  messageCount: number;
  hasEmotionData: boolean;
  hasThemeData: boolean;
}

function LockIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M3 3v18h18" />
      <path d="M7 16l4-8 4 4 4-6" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  );
}

function BrainIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M12 2a4 4 0 014 4c0 2-1 3-2 4h-4c-1-1-2-2-2-4a4 4 0 014-4z" />
      <path d="M8 14h8" />
      <path d="M8 18h4" />
      <path d="M10 22h4" />
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="12" cy="12" r="10" />
      <path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
    </svg>
  );
}

export function PremiumFeaturesPanel({
  conversationCount,
  messageCount,
  hasEmotionData,
  hasThemeData,
}: PremiumFeaturesPanelProps) {
  const features = useMemo<PremiumFeature[]>(() => {
    const dataRichness = (hasEmotionData ? 20 : 0) + (hasThemeData ? 20 : 0) + Math.min(messageCount * 10, 60);

    return [
      {
        id: 'relationship-score',
        label: 'Relationship Score',
        description: 'Overall relationship health assessment based on your conversations',
        icon: <ChartIcon />,
        status: dataRichness > 60 ? 'available' : dataRichness > 30 ? 'insufficient_data' : 'coming_soon',
        readiness: dataRichness,
      },
      {
        id: 'attachment-style',
        label: 'Attachment Style',
        description: 'Understand your attachment patterns and how they affect your relationships',
        icon: <BrainIcon />,
        status: dataRichness > 70 ? 'available' : dataRichness > 40 ? 'insufficient_data' : 'coming_soon',
        readiness: dataRichness,
      },
      {
        id: 'communication-pattern',
        label: 'Communication Pattern',
        description: 'Discover your natural communication style and growth areas',
        icon: <MessageIcon />,
        status: dataRichness > 50 ? 'available' : dataRichness > 25 ? 'insufficient_data' : 'coming_soon',
        readiness: dataRichness,
      },
      {
        id: 'conflict-analysis',
        label: 'Conflict Analysis',
        description: 'Identify recurring conflict patterns and resolution strategies',
        icon: <CompassIcon />,
        status: dataRichness > 50 ? 'available' : dataRichness > 25 ? 'insufficient_data' : 'coming_soon',
        readiness: dataRichness,
      },
      {
        id: 'love-language',
        label: 'Love Language',
        description: 'Discover how you express and receive love most naturally',
        icon: <HeartIcon />,
        status: dataRichness > 60 ? 'available' : dataRichness > 30 ? 'insufficient_data' : 'coming_soon',
        readiness: dataRichness,
      },
      {
        id: 'emotional-compatibility',
        label: 'Emotional Compatibility',
        description: 'Understand emotional alignment and areas for deeper connection',
        icon: <LockIcon />,
        status: dataRichness > 80 ? 'available' : dataRichness > 50 ? 'insufficient_data' : 'coming_soon',
        readiness: dataRichness,
      },
    ];
  }, [conversationCount, messageCount, hasEmotionData, hasThemeData]);

  return (
    <div
      className="rounded-[20px] p-6 backdrop-blur-xl"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(253,248,243,0.55) 100%)',
        border: '1px solid rgba(232,196,196,0.06)',
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#C98A8A' }} />
        <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
          Premium Insights
        </span>
      </div>

      <p className="text-xs font-light mb-4 leading-relaxed" style={{ color: '#8B7355' }}>
        As you share more, LoveVerse unlocks deeper relationship insights. Continue your conversations to reveal these.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {features.map((feature) => {
          const isAvailable = feature.status === 'available';
          const isInsufficient = feature.status === 'insufficient_data';

          return (
            <div
              key={feature.id}
              className={`rounded-[14px] p-3.5 transition-all duration-200 ${
                isAvailable ? 'hover:scale-[1.02] cursor-pointer' : ''
              }`}
              style={{
                background: isAvailable
                  ? 'rgba(201,138,138,0.06)'
                  : isInsufficient
                  ? 'rgba(184,149,110,0.04)'
                  : 'rgba(139,115,85,0.03)',
                border: `1px solid ${
                  isAvailable
                    ? 'rgba(201,138,138,0.1)'
                    : 'rgba(232,196,196,0.04)'
                }`,
                opacity: isAvailable ? 1 : 0.7,
              }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{
                    background: isAvailable
                      ? 'rgba(201,138,138,0.1)'
                      : 'rgba(139,115,85,0.06)',
                    color: isAvailable ? '#C98A8A' : 'rgba(139,115,85,0.3)',
                  }}
                >
                  {feature.icon}
                </span>
                <span
                  className="text-xs font-medium"
                  style={{ color: isAvailable ? '#4A3728' : 'rgba(74,55,40,0.4)' }}
                >
                  {feature.label}
                </span>
              </div>

              <p
                className="text-[10px] font-light leading-relaxed"
                style={{ color: isAvailable ? '#8B7355' : 'rgba(139,115,85,0.3)' }}
              >
                {feature.description}
              </p>

              {/* Readiness bar */}
              <div className="mt-2 flex items-center gap-2">
                <div
                  className="flex-1 h-1 rounded-full overflow-hidden"
                  style={{ background: 'rgba(232,196,196,0.1)' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${feature.readiness}%`,
                      background: isAvailable
                        ? 'linear-gradient(90deg, #E8C4C4, #C98A8A)'
                        : 'rgba(139,115,85,0.15)',
                    }}
                  />
                </div>
                <span
                  className="text-[8px] font-medium flex-shrink-0"
                  style={{ color: 'rgba(139,115,85,0.3)' }}
                >
                  {isAvailable ? 'Ready' : isInsufficient ? `${feature.readiness}%` : 'Locked'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}