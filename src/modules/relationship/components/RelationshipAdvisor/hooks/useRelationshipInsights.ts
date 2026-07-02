'use client';

/**
 * useRelationshipInsights — Pattern analysis for strengths, risks, communication style
 *
 * Analyzes user text to detect relationship patterns and generate
 * elegant insight cards. Never overstates certainty.
 */

import { useMemo } from 'react';

export interface RelationshipInsight {
  id: string;
  category: 'strength' | 'risk' | 'communication' | 'emotional' | 'conflict' | 'trust' | 'attachment';
  label: string;
  description: string;
  confidence: 'high' | 'medium' | 'low';
  evidence: string[];
}

const STRENGTH_PATTERNS = [
  { pattern: /communicat(?:e|ing|ion)/i, label: 'Open Communication', desc: 'You value honest dialogue' },
  { pattern: /listen(?:ed|ing)?/i, label: 'Active Listening', desc: 'You make space for their voice' },
  { pattern: /effort/i, label: 'Willingness to Try', desc: 'You invest in the relationship' },
  { pattern: /compromis(?:e|ing)/i, label: 'Flexibility', desc: 'You seek middle ground' },
  { pattern: /understand(?:ing)?/i, label: 'Empathy', desc: 'You try to see their perspective' },
  { pattern: /forgiv(?:e|ing|ness)/i, label: 'Capacity to Forgive', desc: 'You leave room for repair' },
  { pattern: /patien(?:t|ce)/i, label: 'Patience', desc: 'You give things time' },
  { pattern: /respect/i, label: 'Mutual Respect', desc: 'You value each other' },
];

const RISK_PATTERNS = [
  { pattern: /avoid(?:ing|ance)?/i, label: 'Avoidance Pattern', desc: 'Difficult topics may go unaddressed' },
  { pattern: /stonewall/i, label: 'Stonewalling', desc: 'Emotional withdrawal during conflict' },
  { pattern: /critici(?:sm|ze)/i, label: 'Criticism Pattern', desc: 'Frequent fault-finding' },
  { pattern: /defensiv(?:e|eness)/i, label: 'Defensiveness', desc: 'Difficulty receiving feedback' },
  { pattern: /contempt/i, label: 'Contempt Risk', desc: 'Signs of disrespect or superiority' },
  { pattern: /silent treatment/i, label: 'Silent Treatment', desc: 'Withdrawal as punishment' },
  { pattern: /blame/i, label: 'Blame Dynamic', desc: 'Focus on who is wrong rather than resolution' },
];

const COMMUNICATION_PATTERNS = [
  { pattern: /i feel/i, label: 'Uses "I feel" Statements', desc: 'Owns emotions rather than accusing' },
  { pattern: /you always/i, label: 'Absolute Language', desc: 'May escalate conflict' },
  { pattern: /you never/i, label: 'Absolute Language', desc: 'May escalate conflict' },
  { pattern: /need to talk/i, label: 'Seeks Dialogue', desc: 'Initiates important conversations' },
  { pattern: /shout(?:ing)?|yell(?:ing)?/i, label: 'Raised Voices', desc: 'Conflict may be intense' },
  { pattern: /walk(?:ing)? away/i, label: 'Needs Space', desc: 'May benefit from cooling off' },
];

const CONFLICT_PATTERNS = [
  { pattern: /same (?:fight|argument|issue)/i, label: 'Recurring Conflict', desc: 'Same issue keeps resurfacing' },
  { pattern: /never resolv(?:e|ed|ing)/i, label: 'Unresolved Pattern', desc: 'Arguments lack closure' },
  { pattern: /escalat(?:e|es|ing)/i, label: 'Escalation Risk', desc: 'Disagreements intensify quickly' },
  { pattern: /calm(?:ly|er| down)?/i, label: 'De-escalation Attempt', desc: 'Tries to lower tension' },
];

const TRUST_PATTERNS = [
  { pattern: /trust/i, label: 'Trust Awareness', desc: 'Trust is a current concern' },
  { pattern: /betray(?:al|ed)?/i, label: 'Betrayal Impact', desc: 'Past breach affecting present' },
  { pattern: /rebuild/i, label: 'Rebuilding Effort', desc: 'Actively working on trust' },
  { pattern: /honest(?:y)?/i, label: 'Values Honesty', desc: 'Transparency is important' },
  { pattern: /secret(?:s)?/i, label: 'Secrecy Concern', desc: 'Hidden information causing distance' },
];

const ATTACHMENT_PATTERNS = [
  { pattern: /need space/i, label: 'Space-Seeking', desc: 'May lean avoidant' },
  { pattern: /need reassurance/i, label: 'Reassurance-Seeking', desc: 'May lean anxious' },
  { pattern: /fear of (?:losing|abandonment)/i, label: 'Abandonment Fear', desc: 'Anxious attachment clue' },
  { pattern: /push (?:away|them)/i, label: 'Pulling Away', desc: 'Avoidant attachment clue' },
  { pattern: /cling(?:y|ing)?/i, label: 'Clinginess', desc: 'Anxious attachment clue' },
  { pattern: /distance/i, label: 'Emotional Distance', desc: 'May indicate attachment style' },
];

export function useRelationshipInsights() {
  const analyze = (text: string): RelationshipInsight[] => {
    if (!text.trim()) return [];

    const insights: RelationshipInsight[] = [];
    let id = 0;

    const checkPatterns = (
      patterns: { pattern: RegExp; label: string; desc: string }[],
      category: RelationshipInsight['category']
    ) => {
      for (const p of patterns) {
        if (p.pattern.test(text)) {
          const matchCount = (text.match(p.pattern) || []).length;
          const confidence: 'high' | 'medium' | 'low' =
            matchCount > 2 ? 'high' : matchCount > 1 ? 'medium' : 'low';

          insights.push({
            id: `insight-${++id}`,
            category,
            label: p.label,
            description: p.desc,
            confidence,
            evidence: [p.pattern.source],
          });
        }
      }
    };

    checkPatterns(STRENGTH_PATTERNS, 'strength');
    checkPatterns(RISK_PATTERNS, 'risk');
    checkPatterns(COMMUNICATION_PATTERNS, 'communication');
    checkPatterns(CONFLICT_PATTERNS, 'conflict');
    checkPatterns(TRUST_PATTERNS, 'trust');
    checkPatterns(ATTACHMENT_PATTERNS, 'attachment');

    return insights;
  };

  const getSummary = (insights: RelationshipInsight[]): string => {
    if (insights.length === 0) return '';

    const strengths = insights.filter((i) => i.category === 'strength');
    const risks = insights.filter((i) => i.category === 'risk');
    const trust = insights.filter((i) => i.category === 'trust');

    const parts: string[] = [];
    if (strengths.length > 0) {
      parts.push(`${strengths.length} relationship strength${strengths.length > 1 ? 's' : ''} identified`);
    }
    if (risks.length > 0) {
      parts.push(`${risks.length} area${risks.length > 1 ? 's' : ''} to be mindful of`);
    }
    if (trust.length > 0) {
      parts.push('trust patterns detected');
    }

    return parts.length > 0 ? parts.join(' · ') : '';
  };

  return { analyze, getSummary };
}