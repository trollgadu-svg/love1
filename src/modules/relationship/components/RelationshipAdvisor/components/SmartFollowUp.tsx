'use client';

import { useMemo } from 'react';

/**
 * SmartFollowUp — Context-generated questions (max 3)
 *
 * Never uses static follow-up. Generates questions from context.
 * Examples:
 *   - How did your partner respond?
 *   - Has this happened before?
 *   - What outcome are you hoping for?
 *   - How long has this been happening?
 */

interface SmartFollowUpProps {
  query: string;
  themes: string[];
  onSelect: (question: string) => void;
}

const QUESTION_TEMPLATES: Record<string, string[]> = {
  trust: [
    'How did your partner respond when you brought this up?',
    'Has this happened before, or is this the first time?',
    'What would need to happen for trust to begin rebuilding?',
  ],
  communication: [
    'When you try to talk about this, how does your partner usually respond?',
    'What would a good conversation look like to you?',
    'Have you found a way to express this that felt heard?',
  ],
  overthinking: [
    'What thoughts tend to循环 when you start overthinking?',
    'Is there a specific trigger that usually starts this pattern?',
    'What helps you feel more grounded when this happens?',
  ],
  emotional_intimacy: [
    'When did you first notice the distance between you?',
    'What does connection look like to you?',
    'Is there a small moment recently where you felt close?',
  ],
  conflict: [
    'How do these arguments usually start?',
    'What would a resolution look like to you?',
    'Is there a pattern you\'ve noticed in how you both react?',
  ],
  breakup: [
    'How long has it been since the breakup?',
    'What part of this feels hardest right now?',
    'Is there something you feel you didn\'t get to say?',
  ],
  general: [
    'How long has this been weighing on you?',
    'What outcome are you hoping for?',
    'Is there something specific that prompted you to reach out today?',
  ],
};

export function SmartFollowUp({ query, themes, onSelect }: SmartFollowUpProps) {
  const questions = useMemo(() => {
    const matched: string[] = [];
    const usedTemplates = new Set<string>();

    // Match questions based on themes
    for (const theme of themes) {
      const lowerTheme = theme.toLowerCase();
      for (const [key, templates] of Object.entries(QUESTION_TEMPLATES)) {
        if (lowerTheme.includes(key) || key.includes(lowerTheme)) {
          for (const t of templates) {
            if (!usedTemplates.has(t) && matched.length < 3) {
              matched.push(t);
              usedTemplates.add(t);
            }
          }
        }
      }
    }

    // Fallback to general questions
    if (matched.length === 0) {
      const general = QUESTION_TEMPLATES.general;
      for (const q of general) {
        if (matched.length < 3) matched.push(q);
      }
    }

    return matched.slice(0, 3);
  }, [themes]);

  if (questions.length === 0) return null;

  return (
    <div
      className="rounded-[18px] p-5 backdrop-blur-xl"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.65) 0%, rgba(253,248,243,0.65) 100%)',
        border: '1px solid rgba(232,196,196,0.06)',
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#D4A854' }} />
        <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
          A few questions
        </span>
      </div>

      <div className="space-y-2">
        {questions.map((q, i) => (
          <button
            key={i}
            onClick={() => onSelect(q)}
            className="w-full text-left p-3 rounded-[12px] text-xs font-light leading-relaxed transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
            style={{
              color: '#4A3728',
              background: 'rgba(255,255,255,0.35)',
              border: '1px solid rgba(232,196,196,0.06)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.6)';
              e.currentTarget.style.borderColor = 'rgba(201,138,138,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.35)';
              e.currentTarget.style.borderColor = 'rgba(232,196,196,0.06)';
            }}
          >
            {q}
          </button>
        ))}
      </div>

      <p className="text-[10px] mt-3 font-light" style={{ color: 'rgba(139,115,85,0.3)' }}>
        Answering helps me offer more relevant guidance
      </p>
    </div>
  );
}