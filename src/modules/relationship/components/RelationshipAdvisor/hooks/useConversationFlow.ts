'use client';

/**
 * useConversationFlow — Dynamic bubble ordering
 *
 * Instead of always following Reflection → Validation → Observation → Advice,
 * this hook allows dynamic ordering based on detected context.
 * Sometimes start with empathy. Sometimes ask a question.
 * Sometimes summarize first. Never feel templated.
 */

import { useCallback, useMemo } from 'react';
import type { EmotionData } from './useEmotionAnalysis';

export type BubbleType =
  | 'reflection'
  | 'validation'
  | 'observation'
  | 'empathy'
  | 'question'
  | 'summary'
  | 'advice'
  | 'research'
  | 'article'
  | 'encouragement'
  | 'separator'
  | 'insight'
  | 'action'
  | 'followUp';

export interface ConversationBubble {
  id: string;
  type: BubbleType;
  content: string;
  subContent?: string;
  items?: { label: string; value: string }[];
  delay: number;
  metadata?: Record<string, unknown>;
}

export interface FlowContext {
  isFirstExchange: boolean;
  hasMultipleEvents: boolean;
  primaryEmotion: EmotionData | null;
  emotions: EmotionData[];
  queryLength: number;
  hasThemes: boolean;
  themeCount: number;
  confidenceLevel: 'high' | 'medium' | 'low';
}

export function useConversationFlow() {
  const determineFlowOrder = useCallback(
    (context: FlowContext, bubbles: ConversationBubble[]): ConversationBubble[] => {
      const ordered: ConversationBubble[] = [];
      let delay = 600;

      const pushBubble = (bubble: Omit<ConversationBubble, 'delay'>) => {
        ordered.push({ ...bubble, delay });
        delay += 1400 + Math.floor(Math.random() * 400);
      };

      // Dynamic first bubble based on context
      if (context.isFirstExchange) {
        if (context.primaryEmotion?.intensity && context.primaryEmotion.intensity > 60) {
          // Start with empathy for strong emotions
          const empathicBubble = bubbles.find((b) => b.type === 'empathy' || b.type === 'reflection');
          if (empathicBubble) pushBubble(empathicBubble);
        } else if (context.themeCount > 2) {
          // Start with summary for complex situations
          const summaryBubble = bubbles.find((b) => b.type === 'summary' || b.type === 'observation');
          if (summaryBubble) pushBubble(summaryBubble);
        } else {
          // Start with reflection for straightforward cases
          const reflectionBubble = bubbles.find((b) => b.type === 'reflection');
          if (reflectionBubble) pushBubble(reflectionBubble);
        }
      } else {
        // Subsequent exchanges: reference memory first
        const summaryBubble = bubbles.find((b) => b.type === 'summary');
        if (summaryBubble) pushBubble(summaryBubble);
      }

      // Add remaining bubbles in dynamic order
      const remainingTypes = bubbles
        .filter((b) => !ordered.find((o) => o.id === b.id))
        .sort((a, b) => {
          // Priority sorting based on context
          const priority = [
            'validation',
            'empathy',
            'question',
            'observation',
            'summary',
            'insight',
            'advice',
            'action',
            'research',
            'article',
            'encouragement',
            'followUp',
            'separator',
          ];

          // Move questions earlier if there's high uncertainty
          if (context.confidenceLevel === 'low' && a.type === 'question') return -1;

          // Move advice later if emotions are strong
          if (context.primaryEmotion && context.primaryEmotion.intensity > 70) {
            if (a.type === 'advice') return 1;
            if (b.type === 'advice') return -1;
          }

          return priority.indexOf(a.type) - priority.indexOf(b.type);
        });

      for (const bubble of remainingTypes) {
        pushBubble(bubble);
      }

      return ordered;
    },
    []
  );

  const generateBubbleId = useCallback(() => {
    return `bubble-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }, []);

  return { determineFlowOrder, generateBubbleId };
}