'use client';

import { useMemo } from 'react';
import type { EmotionData } from '../hooks/useEmotionAnalysis';

/**
 * EmotionIntensityRings — Soft animated emotion visualization
 *
 * Instead of plain labels, displays emotion intensity rings.
 * Examples:
 *   Stress    ██████░░
 *   Trust     ████░░░░
 *   Hope      ███████░
 *   Connection███░░░░░
 *
 * Soft animated bars with gradient fills.
 */

interface EmotionIntensityRingsProps {
  emotions: EmotionData[];
  maxEmotions?: number;
  compact?: boolean;
}

function EmotionBar({ emotion, index, compact }: { emotion: EmotionData; index: number; compact: boolean }) {
  const fillPercent = Math.min(100, emotion.intensity);
  const delay = index * 150;

  return (
    <div
      className={`group ${compact ? 'mb-2' : 'mb-3'}`}
      role="meter"
      aria-valuenow={emotion.intensity}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`${emotion.label}: ${emotion.intensity}%`}
    >
      <div className="flex items-center justify-between mb-1">
        <span
          className={`font-medium tracking-wide ${compact ? 'text-[11px]' : 'text-xs'}`}
          style={{ color: '#6B5B4E' }}
        >
          {emotion.label}
        </span>
        <span
          className={`font-light transition-opacity duration-300 opacity-0 group-hover:opacity-100 ${compact ? 'text-[10px]' : 'text-xs'}`}
          style={{ color: 'rgba(107,91,78,0.4)' }}
        >
          {emotion.intensity}%
        </span>
      </div>
      <div
        className="relative w-full overflow-hidden rounded-full"
        style={{
          height: compact ? '6px' : '8px',
          background: 'rgba(232,196,196,0.12)',
        }}
      >
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${fillPercent}%`,
            background: `linear-gradient(90deg, ${emotion.color}66, ${emotion.color})`,
            boxShadow: fillPercent > 50 ? `0 0 8px ${emotion.color}44` : 'none',
            transitionDelay: `${delay}ms`,
            animation: `barFill 1s ease-out ${delay}ms both`,
          }}
        />
      </div>
    </div>
  );
}

export function EmotionIntensityRings({ emotions, maxEmotions = 6, compact = false }: EmotionIntensityRingsProps) {
  const displayEmotions = useMemo(
    () => emotions.slice(0, maxEmotions),
    [emotions, maxEmotions]
  );

  if (displayEmotions.length === 0) return null;

  return (
    <div className="w-full" role="region" aria-label="Emotion analysis">
      <style jsx>{`
        @keyframes barFill {
          from { width: 0%; opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
      {displayEmotions.map((emotion, i) => (
        <EmotionBar key={emotion.id} emotion={emotion} index={i} compact={compact} />
      ))}
    </div>
  );
}