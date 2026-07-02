'use client';

/**
 * useEmotionAnalysis — Deep emotion detection with intensity rings
 *
 * Detects emotions from text with intensity levels (0-100).
 * Returns data for EmotionIntensityRings visualization.
 */

import { useMemo } from 'react';

export interface EmotionData {
  id: string;
  label: string;
  intensity: number; // 0-100
  color: string;
  keywords: string[];
}

export interface EmotionAnalysisResult {
  primaryEmotion: EmotionData | null;
  emotions: EmotionData[];
  summary: string;
}

const EMOTION_PATTERNS: { id: string; label: string; color: string; patterns: RegExp[]; weight: number }[] = [
  {
    id: 'stress',
    label: 'Stress',
    color: '#D4A0A0',
    weight: 1,
    patterns: [
      /stress(?:ed|ful)?/i, /overwhelm(?:ed|ing)?/i, /pressure/i, /burnout/i,
      /exhaust(?:ed|ing|ion)?/i, /drain(?:ed|ing)?/i, /too much/i, /can't handle/i,
      /struggl(?:e|ing)/i, /difficult/i, /hard/i, /tir(?:ed|ing)/i,
    ],
  },
  {
    id: 'trust',
    label: 'Trust',
    color: '#B8956E',
    weight: 1,
    patterns: [
      /trust/i, /distrust/i, /betray(?:al|ed)?/i, /faithful/i, /loyal(?:ty)?/i,
      /honest(?:y)?/i, /dishonest/i, /lied/i, /lying/i, /suspicious/i,
      /jealous(?:y)?/i, /secret(?:s|ive)?/i, /deceiv(?:e|ed|ing)/i,
    ],
  },
  {
    id: 'hope',
    label: 'Hope',
    color: '#D4A854',
    weight: 1,
    patterns: [
      /hope(?:ful)?/i, /optimistic/i, /better/i, /improve/i, /grow(?:th|ing)?/i,
      /change/i, /future/i, /possibilit(?:y|ies)/i, /believe/i, /wish/i,
      /repair/i, /heal(?:ing|th)?/i, /recover/i, /rebuild/i,
    ],
  },
  {
    id: 'connection',
    label: 'Connection',
    color: '#C98A8A',
    weight: 1,
    patterns: [
      /connect(?:ion|ed|ing)?/i, /close(?:ness)?/i, /intimat(?:e|cy)/i,
      /bond/i, /attach(?:ed|ment)?/i, /love/i, /care(?:d|ing)?/i,
      /understand(?:ing)?/i, /listen(?:ed|ing)?/i, /support(?:ive|ed|ing)?/i,
      /present/i, /together/i, /companion/i,
    ],
  },
  {
    id: 'anxiety',
    label: 'Anxiety',
    color: '#D4A0A0',
    weight: 1,
    patterns: [
      /anxi(?:ous|ety)/i, /worr(?:y|ied|ying)/i, /nervous/i, /panic/i,
      /overthink(?:ing)?/i, /ruminat(?:e|ing|ion)/i, /spiral/i, /what if/i,
      /uncertain(?:ty)?/i, /doubt/i, /scared/i, /fear(?:ful)?/i,
    ],
  },
  {
    id: 'sadness',
    label: 'Sadness',
    color: '#8B7355',
    weight: 1,
    patterns: [
      /sad(?:ness)?/i, /heartbroken/i, /hurt(?:ing)?/i, /pain(?:ful)?/i,
      /cry(?:ing)?/i, /tears/i, /grief/i, /loss/i, /miss(?:ing)?/i,
      /lonel(?:y|iness)/i, /alone/i, /empty/i, /numb/i,
    ],
  },
  {
    id: 'anger',
    label: 'Frustration',
    color: '#C99550',
    weight: 1,
    patterns: [
      /angr(?:y|ier)/i, /frustrat(?:ed|ing|ion)/i, /annoy(?:ed|ing)?/i,
      /furious/i, /resent(?:ful|ment)?/i, /bitter/i, /irritat(?:ed|ing)/i,
      /mad/i, /upset/i, /disappoint(?:ed|ing|ment)?/i,
    ],
  },
  {
    id: 'confusion',
    label: 'Confusion',
    color: '#A08070',
    weight: 1,
    patterns: [
      /confus(?:ed|ing|ion)/i, /unsure/i, /uncertain/i, /don't know/i,
      /unclear/i, /ambiguous/i, /conflict(?:ing)?/i, /contradict/i,
      /mixed signals/i, /confus/i, /puzzl(?:ed|ing)/i,
    ],
  },
];

export function useEmotionAnalysis() {
  const analyze = (text: string): EmotionAnalysisResult => {
    if (!text.trim()) {
      return { primaryEmotion: null, emotions: [], summary: '' };
    }

    const emotions: EmotionData[] = EMOTION_PATTERNS.map((pattern) => {
      let matchCount = 0;
      for (const regex of pattern.patterns) {
        const matches = text.match(regex);
        if (matches) matchCount += matches.length;
      }

      // Calculate intensity based on match density
      const words = text.split(/\s+/).length;
      const density = words > 0 ? matchCount / words : 0;
      const intensity = Math.min(100, Math.round(density * 500 + matchCount * 15));

      return {
        id: pattern.id,
        label: pattern.label,
        intensity,
        color: pattern.color,
        keywords: pattern.patterns
          .filter((r) => r.test(text))
          .map((r) => {
            const match = text.match(r);
            return match ? match[0].toLowerCase() : '';
          })
          .filter(Boolean),
      };
    });

    // Filter to emotions with meaningful intensity
    const activeEmotions = emotions
      .filter((e) => e.intensity > 5)
      .sort((a, b) => b.intensity - a.intensity);

    const primaryEmotion = activeEmotions[0] ?? null;

    // Generate summary
    let summary = '';
    if (primaryEmotion) {
      const top = activeEmotions.slice(0, 3);
      summary = `I'm sensing ${top.map((e) => e.label.toLowerCase()).join(', ')}.`;
      if (primaryEmotion.intensity > 70) {
        summary += ` ${primaryEmotion.label} is particularly strong in what you've shared.`;
      }
    }

    return { primaryEmotion, emotions: activeEmotions, summary };
  };

  return { analyze };
}