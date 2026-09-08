'use client';

import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { articles, getAllArticles } from '../../data';

/* ------------------------------------------------------------------ */
/*  Hooks                                                              */
/* ------------------------------------------------------------------ */
import { useConversationMemory } from './hooks/useConversationMemory';
import { useEmotionAnalysis } from './hooks/useEmotionAnalysis';
import { useConversationFlow } from './hooks/useConversationFlow';
import { useRelationshipInsights } from './hooks/useRelationshipInsights';

/* ------------------------------------------------------------------ */
/*  Components                                                         */
/* ------------------------------------------------------------------ */
import { EmotionIntensityRings } from './components/EmotionIntensityRings';
import { AIReflectionCard } from './components/AIReflectionCard';
import { SmartFollowUp } from './components/SmartFollowUp';
import { MiniActionPlan } from './components/MiniActionPlan';
import { AIConfidenceIndicator } from './components/AIConfidenceIndicator';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface MatchedArticle {
  slug: string;
  title: string;
  excerpt: string;
  categorySlug: string;
  categoryName: string;
  relevanceScore: number;
  matchedTerms: string[];
  keyTakeaways: string[];
  readingTime?: number;
}

interface AdviceResult {
  situation: string;
  themes: { name: string; score: number }[];
  guidance: { point: string; explanation: string; sourceTitle?: string; sourceSlug?: string; sourceCategorySlug?: string }[];
  matchedArticles: MatchedArticle[];
  confidence: 'high' | 'medium' | 'low';
  articleCount: number;
  expertRecommendationCount: number;
  emotionalTone: string;
  empathyIntro: string;
}

interface AvatarState {
  state: 'idle' | 'listening' | 'thinking' | 'responding' | 'finished';
}

/* ------------------------------------------------------------------ */
/*  Topic keywords map                                                 */
/* ------------------------------------------------------------------ */

const TOPIC_KEYWORDS: Record<string, string[]> = {
  trust: ['trust', 'distrust', 'betrayal', 'cheating', 'infidelity', 'lied', 'lying', 'honest', 'dishonest', 'suspicious', 'jealous', 'jealousy', 'faithful', 'loyalty'],
  communication: ['communicate', 'communication', 'talk', 'talking', 'conversation', 'argument', 'fight', 'fighting', 'disagreement', 'misunderstanding', 'listen', 'listening', 'express', 'expression', 'sharing', 'feelings'],
  overthinking: ['overthink', 'overthinking', 'anxiety', 'anxious', 'worry', 'worried', 'overanalyze', 'overanalyzing', 'ruminate', 'rumination', 'spiral', 'what if'],
  redflags: ['red flag', 'red flags', 'toxic', 'manipulative', 'gaslighting', 'controlling', 'narcissist', 'abuse', 'abusive', 'warning sign', 'unhealthy'],
  greenflags: ['green flag', 'green flags', 'healthy', 'secure', 'supportive', 'respectful', 'kind', 'caring', 'emotionally available'],
  boundaries: ['boundary', 'boundaries', 'space', 'personal space', 'no', 'saying no', 'limits', 'overstepping'],
  emotional_intimacy: ['intimacy', 'emotional intimacy', 'close', 'closeness', 'vulnerable', 'vulnerability', 'connection', 'disconnected', 'distant', 'love language', 'love languages'],
  breakup: ['breakup', 'break up', 'broken up', 'ex', 'ex-girlfriend', 'ex-boyfriend', 'heartbreak', 'heartbroken', 'moving on', 'get over', 'heal', 'healing'],
  dating: ['dating', 'date', 'first date', 'crush', 'like', 'likes', 'interested', 'text', 'texting', 'flirt', 'flirting', 'ask out', 'relationship'],
  long_distance: ['long distance', 'ldr', 'far away', 'distance', 'remote', 'apart', 'miles away', 'time zone'],
  marriage: ['marriage', 'married', 'husband', 'wife', 'spouse', 'wedding', 'partner', 'commitment'],
  self_love: ['self love', 'self-worth', 'self worth', 'self esteem', 'self-esteem', 'confidence', 'insecurity', 'insecure', 'worth', 'deserve'],
  conflict: ['conflict', 'resolve', 'resolution', 'compromise', 'disagreement', 'argue', 'argument', 'fight fair'],
  apology: ['apologize', 'apology', 'sorry', 'forgive', 'forgiveness', 'make up', 'repair', 'hurt'],
  relationship_health: ['healthy', 'unhealthy', 'checklist', 'assessment', 'evaluate', 'signs', 'improve', 'better'],
};

/* ------------------------------------------------------------------ */
/*  Emotion detection helpers                                          */
/* ------------------------------------------------------------------ */

const EMOTION_KEYWORDS: Record<string, { label: string; intro: string }> = {
  sad: { label: 'sadness', intro: 'This sounds emotionally difficult. It takes courage to acknowledge when things feel heavy.' },
  anxious: { label: 'anxiety', intro: 'I can sense the uncertainty you\'re carrying. Not knowing can be one of the hardest feelings to sit with.' },
  hurt: { label: 'hurt', intro: 'That sounds painful. When someone we care about causes us pain, it can feel deeply unsettling.' },
  confused: { label: 'confusion', intro: 'This feeling of not knowing where you stand — it can be really disorienting.' },
  lonely: { label: 'loneliness', intro: 'Feeling alone even when you\'re with someone — that kind of loneliness has its own weight.' },
  frustrated: { label: 'frustration', intro: 'Frustration often comes from caring deeply about something that isn\'t working the way you hope.' },
  scared: { label: 'fear', intro: 'Fear has a way of making everything feel uncertain. It\'s very human to feel this way when something matters this much.' },
};

function detectEmotion(query: string): { tone: string; intro: string } {
  const q = query.toLowerCase();
  if (/\bsad\b|\bhurt\b|\bcry\b|\bcrying\b|\bheartbroken\b|\bpain\b|\bmisery\b/.test(q))
    return { tone: 'sadness', intro: 'This sounds emotionally difficult. It takes courage to acknowledge when things feel this heavy.' };
  if (/\banxious\b|\banxiety\b|\bworry\b|\bworried\b|\boverthink\b|\boverthinking\b|\bfear\b|\bscared\b/.test(q))
    return { tone: 'anxiety', intro: 'I can sense the uncertainty you\'re carrying. Not knowing where things stand can be one of the hardest feelings to sit with.' };
  if (/\bconfused\b|\bconfusion\b|\bdon\'t know\b|\bunsure\b|\buncertain\b/.test(q))
    return { tone: 'confusion', intro: 'That feeling of not knowing where you stand — it can be really disorienting. Thank you for trusting me with this.' };
  if (/\blonely\b|\bloneliness\b|\balone\b|\bisolated\b/.test(q))
    return { tone: 'loneliness', intro: 'Feeling alone even when you\'re with someone — that kind of loneliness has its own particular weight. I\'m glad you\'re sharing this.' };
  if (/\bangry\b|\bangry\b|\bfrustrated\b|\bfrustration\b|\bannoyed\b|\bfurious\b/.test(q))
    return { tone: 'frustration', intro: 'Frustration often comes from caring deeply about something that isn\'t working the way you hope. That caring matters.' };
  return {
    tone: 'thoughtful',
    intro: 'Thank you for sharing what\'s on your mind. I\'ve read your words carefully, and here\'s what stands out to me.'
  };
}

/* ------------------------------------------------------------------ */
/*  Matching engine                                                    */
/* ------------------------------------------------------------------ */

function generateAdvice(query: string): AdviceResult {
  const q = query.toLowerCase().trim();
  if (!q) {
    return {
      situation: '',
      themes: [],
      guidance: [],
      matchedArticles: [],
      confidence: 'low',
      articleCount: 0,
      expertRecommendationCount: 0,
      emotionalTone: '',
      empathyIntro: '',
    };
  }

  const emotion = detectEmotion(query);
  const allArticles = getAllArticles();

  const scored = allArticles.map((article) => {
    const haystack = [
      article.title,
      article.subtitle ?? '',
      article.excerpt,
      article.category.name,
      ...article.tags,
      ...(article.seo?.keywords ?? []),
      article.content?.summary ?? '',
      ...(article.content?.keyTakeaways ?? []),
    ]
      .join(' ')
      .toLowerCase();

    const matchedTerms: string[] = [];
    let score = 0;

    for (const [, keywords] of Object.entries(TOPIC_KEYWORDS)) {
      for (const kw of keywords) {
        if (haystack.includes(kw) && q.includes(kw)) {
          score += 3;
          matchedTerms.push(kw);
        }
      }
    }

    const queryWords = q.split(/\s+/).filter((w) => w.length > 2);
    for (const word of queryWords) {
      if (article.title.toLowerCase().includes(word)) {
        score += 5;
        matchedTerms.push(word);
      }
      if (article.excerpt.toLowerCase().includes(word)) {
        score += 2;
      }
      if (article.tags.some((t) => t.toLowerCase().includes(word))) {
        score += 3;
      }
    }

    if (article.factChecked) score += 2;

    return { article, score, matchedTerms: [...new Set(matchedTerms)] };
  });

  const relevant = scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score);
  const topArticles = relevant.slice(0, 8);

  const themeScores: Record<string, number> = {};
  for (const match of topArticles) {
    const catName = match.article.category.name;
    themeScores[catName] = (themeScores[catName] || 0) + match.score;
  }
  const themes = Object.entries(themeScores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([name, score]) => ({ name, score }));

  const guidance: { point: string; explanation: string; sourceTitle?: string; sourceSlug?: string; sourceCategorySlug?: string }[] = [];
  const usedTakeaways = new Set<string>();

  for (const match of topArticles) {
    const takeaways = match.article.content?.keyTakeaways ?? [];
    for (const t of takeaways) {
      const key = t.slice(0, 40);
      if (!usedTakeaways.has(key) && guidance.length < 6) {
        usedTakeaways.add(key);
        const point = t.length > 80 ? t.slice(0, t.indexOf('.', 60) + 1) : t;
        const explanation = t.length > 80 ? t : `${t} This insight comes from "${match.article.title}" — one of LoveVerse's expert relationship guides.`;
        guidance.push({
          point: point.length > 100 ? point.slice(0, 100) + '...' : point,
          explanation,
          sourceTitle: match.article.title,
          sourceSlug: match.article.slug,
          sourceCategorySlug: match.article.category.slug,
        });
      }
    }
  }

  if (guidance.length < 3) {
    for (const match of topArticles) {
      if (guidance.length >= 3) break;
      const key = match.article.excerpt.slice(0, 40);
      if (!usedTakeaways.has(key)) {
        usedTakeaways.add(key);
        guidance.push({
          point: match.article.title,
          explanation: match.article.excerpt.length > 200 ? match.article.excerpt.slice(0, 200) + '...' : match.article.excerpt,
          sourceTitle: match.article.title,
          sourceSlug: match.article.slug,
          sourceCategorySlug: match.article.category.slug,
        });
      }
    }
  }

  const matchedArticles: MatchedArticle[] = topArticles.slice(0, 6).map((m) => ({
    slug: m.article.slug,
    title: m.article.title,
    excerpt: m.article.excerpt,
    categorySlug: m.article.category.slug,
    categoryName: m.article.category.name,
    relevanceScore: m.score,
    matchedTerms: m.matchedTerms,
    keyTakeaways: (m.article.content?.keyTakeaways ?? []).slice(0, 3),
    readingTime: m.article.readingTime,
  }));

  const totalScore = relevant.reduce((sum, s) => sum + s.score, 0);
  const confidence: 'high' | 'medium' | 'low' = totalScore > 50 ? 'high' : totalScore > 20 ? 'medium' : 'low';
  const expertRecommendationCount = topArticles.filter((a) => a.article.factChecked).length * 3;

  return {
    situation: query,
    themes,
    guidance,
    matchedArticles,
    confidence,
    articleCount: relevant.length,
    expertRecommendationCount: expertRecommendationCount || topArticles.length * 2,
    emotionalTone: emotion.tone,
    empathyIntro: emotion.intro,
  };
}

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const SUGGESTED_PROMPTS = [
  { label: 'I feel like we\'re growing apart', query: 'I feel like my partner and I are growing apart emotionally and I want to reconnect' },
  { label: 'We keep having the same fight', query: 'We keep arguing about the same things over and over and I don\'t know how to break the cycle' },
  { label: 'I don\'t feel heard', query: 'I don\'t feel like my partner listens to me or understands my feelings' },
  { label: 'Trust was broken', query: 'Trust was broken in my relationship and I don\'t know how to rebuild it' },
  { label: 'I think about them constantly', query: 'I can\'t stop thinking about my ex and I want to move on' },
  { label: 'Something feels off', query: 'Something feels off in my relationship but I can\'t quite name what it is' },
];

const LOADING_MESSAGES = [
  { message: 'Reading...' },
  { message: 'Finding emotional patterns...' },
  { message: 'Comparing expert guidance...' },
  { message: 'Building personalized response...' },
  { message: 'Almost ready...' },
  { message: 'Done.' },
];

const PLACEHOLDER_TEXTS = [
  'Tell me what\'s weighing on your heart...',
  'I\'m listening.',
  'Take your time.',
  'Relationships are complicated.',
  'Write naturally.',
  'You don\'t need perfect words.',
];

const FAQ_ITEMS = [
  { q: 'What is LoveVerse Relationship Advisor?', a: 'LoveVerse Relationship Advisor is a free tool that analyzes your relationship situation and provides personalized guidance based on our library of 120+ expert-written relationship articles.' },
  { q: 'How does it work?', a: 'Simply describe your situation in the text area above. Our matching engine analyzes your words against our relationship library, identifies key themes, and presents you with tailored advice backed by expert content.' },
  { q: 'Can it replace therapy?', a: 'No. LoveVerse Relationship Advisor is an educational tool. It is not a substitute for professional mental health services, therapy, or counseling.' },
  { q: 'Is my data private?', a: 'Yes. Your questions are processed in real-time and are not stored on our servers. No account needed.' },
  { q: 'How many articles does it search?', a: 'The advisor searches across our entire library of 120+ expert relationship guides.' },
  { q: 'How is this different from other advice tools?', a: 'Unlike generic AI chatbots, LoveVerse connects you to real expert-written content from relationship professionals.' },
];

/* ------------------------------------------------------------------ */
/*  Reusable Sub-Components                                            */
/* ------------------------------------------------------------------ */

/* ── Premium AI Avatar — 5 States ── */
const AIAvatar = function AIAvatar({ state, size = 88 }: { state: AvatarState['state']; size?: number }) {
  const isIdle = state === 'idle';
  const isListening = state === 'listening';
  const isThinking = state === 'thinking';
  const isResponding = state === 'responding';
  const isFinished = state === 'finished';

  const animClass = useMemo(() => {
    if (isIdle) return 'avatar-idle';
    if (isListening) return 'avatar-listening';
    if (isThinking) return 'avatar-thinking';
    if (isResponding) return 'avatar-responding';
    if (isFinished) return 'avatar-finished';
    return 'avatar-idle';
  }, [state]);

  const glowStyle = useMemo(() => {
    if (isIdle) return 'radial-gradient(circle, rgba(201,138,138,0.08) 0%, transparent 70%)';
    if (isListening) return 'radial-gradient(circle, rgba(201,138,138,0.15) 0%, transparent 70%)';
    if (isThinking) return 'radial-gradient(circle, rgba(201,138,138,0.2) 0%, transparent 70%)';
    if (isResponding) return 'radial-gradient(circle, rgba(201,138,138,0.25) 0%, transparent 70%)';
    if (isFinished) return 'radial-gradient(circle, rgba(201,138,138,0.12) 0%, transparent 70%)';
    return 'radial-gradient(circle, rgba(201,138,138,0.08) 0%, transparent 70%)';
  }, [state]);

  const shadowStyle = useMemo(() => {
    if (isThinking) return '0 8px 40px rgba(201,138,138,0.25), 0 0 60px rgba(201,138,138,0.1)';
    if (isResponding) return '0 8px 40px rgba(201,138,138,0.2), 0 0 80px rgba(201,138,138,0.12)';
    return '0 8px 40px rgba(201,138,138,0.12), inset 0 1px 0 rgba(255,255,255,0.5)';
  }, [state]);

  return (
    <div
      className={`relative ${animClass}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`LoveVerse Advisor — ${state}`}
      aria-live="polite"
    >
      {/* Outer glow */}
      <div
        className="absolute inset-0 rounded-full transition-all duration-1000 ease-in-out"
        style={{
          background: glowStyle,
          transition: 'all 0.8s ease',
        }}
      />
      {/* Glass reflection overlay */}
      <div
        className="absolute inset-0 rounded-full overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.35) 0%, transparent 50%, rgba(255,255,255,0.08) 100%)',
        }}
      >
        <div className="w-full h-full animate-reflect" />
      </div>
      {/* Avatar body */}
      <div
        className="relative w-full h-full rounded-full flex items-center justify-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #F5E6D3 0%, #E8C4C4 50%, #D4A0A0 100%)',
          boxShadow: shadowStyle,
          transition: 'box-shadow 0.6s ease',
        }}
      >
        <div
          className="absolute inset-2 rounded-full"
          style={{
            background: 'radial-gradient(circle at 38% 32%, rgba(255,255,255,0.6) 0%, transparent 60%)',
          }}
        />
        <svg className="relative z-10" style={{ width: size * 0.4, height: size * 0.4 }} viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="heartGlow" x1="3" y1="3.75" x2="21" y2="20.25" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDF9F3" />
              <stop offset="1" stopColor="#F0D4D4" />
            </linearGradient>
          </defs>
          <path
            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            fill="url(#heartGlow)"
            style={{ filter: 'drop-shadow(0 2px 6px rgba(201,138,138,0.3))' }}
          />
        </svg>
      </div>
    </div>
  );
};

/* ── Trust Indicators ── */
function TrustIndicators() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <div className="flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" style={{ color: '#C98A8A' }}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="currentColor" opacity="0.25" />
          <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-xs font-light" style={{ color: '#B8956E' }}>100% private</span>
      </div>
      <div className="flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" style={{ color: '#C98A8A' }}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="currentColor" opacity="0.25" />
          <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-xs font-light" style={{ color: '#B8956E' }}>Available 24/7</span>
      </div>
      <div className="flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" style={{ color: '#C98A8A' }}>
          <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" opacity="0.25" />
        </svg>
        <span className="text-xs font-light" style={{ color: '#B8956E' }}>Editorially reviewed</span>
      </div>
      <div className="flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" style={{ color: '#C98A8A' }}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="currentColor" opacity="0.25" />
          <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-xs font-light" style={{ color: '#B8956E' }}>Judgment-free</span>
      </div>
    </div>
  );
}

/* ── Floating Particles (memoized positions) ── */
function FloatingParticles() {
  const particles = useMemo(() =>
    Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      size: 2 + (i % 4) * 1.5,
      top: 10 + ((i * 13) % 80),
      left: 10 + ((i * 17) % 80),
      duration: 14 + (i % 5) * 4,
      delay: (i % 6) * 3,
      opacity: 0.06 + (i % 3) * 0.03,
    })),
  []);

  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            top: `${p.top}%`,
            left: `${p.left}%`,
            background: 'rgba(201,138,138,0.1)',
            opacity: p.opacity,
            animation: `particleFloat ${p.duration}s ease-in-out infinite ${p.delay}s`,
            willChange: 'transform, opacity',
          }}
        />
      ))}
    </>
  );
}

/* ── Paper Grain Overlay ── */
function PaperGrain() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-[0.03]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '256px 256px',
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

export function RelationshipAdvisor() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<AdviceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState(0);
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [aiState, setAiState] = useState<AvatarState['state']>('idle');
  const [greeting, setGreeting] = useState('');
  const [showReflection, setShowReflection] = useState(false);
  const [reflectionConfirmed, setReflectionConfirmed] = useState(false);
  const [showActionPlan, setShowActionPlan] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const conversationEndRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useRef(false);

  // Hooks
  const memory = useConversationMemory();
  const { analyze: analyzeEmotions } = useEmotionAnalysis();
  const { determineFlowOrder, generateBubbleId } = useConversationFlow();
  const { analyze: analyzeInsights, getSummary: getInsightSummary } = useRelationshipInsights();

  // Emotion analysis of current query
  const emotionAnalysis = useMemo(() => analyzeEmotions(query), [query, analyzeEmotions]);

  // Relationship insights from current query
  const insights = useMemo(() => analyzeInsights(query), [query, analyzeInsights]);

  // Detect prefers-reduced-motion
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      prefersReducedMotion.current = mq.matches;
    }
  }, []);

  // Set greeting based on time of day
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  // Rotating placeholder every 6 seconds
  useEffect(() => {
    if (hasInteracted || query.length > 0) return;
    const interval = setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % PLACEHOLDER_TEXTS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [hasInteracted, query]);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = Math.min(ta.scrollHeight, 320) + 'px';
    }
  }, [query]);

  // Update AI state based on typing
  useEffect(() => {
    if (loading) return;
    if (query.length > 0) {
      setAiState('listening');
    } else {
      setAiState('idle');
    }
  }, [query, loading]);

  // Loading stage progression
  useEffect(() => {
    if (!loading) {
      setLoadingStage(0);
      return;
    }
    setAiState('thinking');
    const timers: ReturnType<typeof setTimeout>[] = [];
    LOADING_MESSAGES.forEach((_, i) => {
      timers.push(
        setTimeout(() => {
          setLoadingStage(i + 1);
          if (i === 2) setAiState('thinking');
          if (i === 4) setAiState('responding');
          if (i === 5) setAiState('finished');
        }, (i + 1) * 1200)
      );
    });
    return () => timers.forEach(clearTimeout);
  }, [loading]);

  const handleSubmit = useCallback(() => {
    if (!query.trim()) return;
    setHasInteracted(true);
    setLoading(true);
    setResult(null);
    setShowFollowUp(false);
    setShowReflection(false);
    setReflectionConfirmed(false);
    setShowActionPlan(false);

    // Store user query in memory
    const themes = Object.keys(TOPIC_KEYWORDS).filter((key) =>
      TOPIC_KEYWORDS[key].some((kw) => query.toLowerCase().includes(kw))
    );
    memory.addUserQuery(query, themes, emotionAnalysis.primaryEmotion?.label);

    setTimeout(() => {
      const advice = generateAdvice(query);
      setResult(advice);
      setLoading(false);
      setShowReflection(true);

      // Store AI response in memory
      const advicePoints = advice.guidance.slice(0, 3).map((g) => g.point);
      memory.addAIResponse(advice.empathyIntro, advicePoints, themes);

      // Show action plan after a delay
      setTimeout(() => setShowActionPlan(true), 2000);
      // Show follow-up after a delay
      setTimeout(() => setShowFollowUp(true), 3500);
    }, 3600);
  }, [query, memory, emotionAnalysis]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        handleSubmit();
      }
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  const handlePromptClick = useCallback((promptQuery: string) => {
    setQuery(promptQuery);
    setHasInteracted(true);
    setTimeout(() => {
      if (textareaRef.current) {
        const ta = textareaRef.current;
        ta.style.height = 'auto';
        ta.style.height = Math.min(ta.scrollHeight, 320) + 'px';
      }
    }, 0);
  }, []);

  const handleSendClick = useCallback(() => {
    if (!query.trim() || loading) return;
    handleSubmit();
  }, [query, loading, handleSubmit]);

  const handleReflectionConfirm = useCallback(() => {
    setReflectionConfirmed(true);
    setShowReflection(false);
  }, []);

  const handleReflectionNotExactly = useCallback((correction: string) => {
    const lastUserEntry = memory.memory.entries
      .filter((e) => e.type === 'user')
      .pop();
    if (lastUserEntry) {
      memory.addCorrection(lastUserEntry.id, correction);
    }
    setReflectionConfirmed(true);
    setShowReflection(false);
  }, [memory]);

  const handleReflectionTellMore = useCallback(() => {
    setShowReflection(false);
    // Focus back on textarea for more input
    textareaRef.current?.focus();
  }, []);

  const handleFollowUpSelect = useCallback((question: string) => {
    setQuery(question);
    setHasInteracted(true);
    setShowFollowUp(false);
    setTimeout(() => {
      if (textareaRef.current) {
        const ta = textareaRef.current;
        ta.style.height = 'auto';
        ta.style.height = Math.min(ta.scrollHeight, 320) + 'px';
      }
    }, 0);
  }, []);

  const handleArticleHover = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.background = 'rgba(255,255,255,0.8)';
    e.currentTarget.style.borderColor = 'rgba(232,196,196,0.15)';
  }, []);

  const handleArticleLeave = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.background = 'rgba(255,255,255,0.4)';
    e.currentTarget.style.borderColor = 'transparent';
  }, []);

  const hasResults = result && !loading && result.matchedArticles.length > 0;
  const hasNoResults = result && !loading && result.matchedArticles.length === 0;

  // Generate action plan items from result
  const actionPlanItems = useMemo(() => {
    if (!result) return [];
    const items: { label: string; action: string; icon: 'today' | 'week' | 'conversation' | 'reflection' }[] = [];

    if (result.guidance.length > 0) {
      items.push({
        label: 'Today\'s Action',
        action: result.guidance[0].point.length > 80
          ? result.guidance[0].point.slice(0, 80) + '...'
          : result.guidance[0].point,
        icon: 'today',
      });
    }

    if (result.themes.length > 0) {
      items.push({
        label: 'This Week',
        action: `Reflect on how ${result.themes[0].name.toLowerCase()} shows up in your relationship. Notice moments when it feels present or absent.`,
        icon: 'week',
      });
    }

    items.push({
      label: 'Next Conversation',
      action: `Consider sharing what you've realized about ${result.themes.slice(0, 2).map((t) => t.name.toLowerCase()).join(' and ')}.`,
      icon: 'conversation',
    });

    items.push({
      label: 'Reflection Question',
      action: `What would change if you felt more ${result.emotionalTone === 'anxiety' ? 'secure' : result.emotionalTone === 'sadness' ? 'hopeful' : 'understood'} in this situation?`,
      icon: 'reflection',
    });

    return items;
  }, [result]);

  // Memory reference for subsequent exchanges
  const memoryReference = memory.getMemoryReference();

  // Confidence level mapping
  const confidenceLevel = useMemo(() => {
    if (!result) return 'limited' as const;
    if (result.confidence === 'high') return 'very_confident' as const;
    if (result.confidence === 'medium') return 'reasonably_confident' as const;
    return 'limited' as const;
  }, [result]);

  const confidenceExplanation = useMemo(() => {
    if (!result) return '';
    if (result.confidence === 'high') {
      return `Strong match found across ${result.articleCount} expert articles covering ${result.themes.length} relationship themes.`;
    }
    if (result.confidence === 'medium') {
      return `Moderate match based on ${result.articleCount} articles. Consider sharing more details for more precise guidance.`;
    }
    return `Limited direct matches found. Try describing your situation in more detail for better results.`;
  }, [result]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#FAF6F0]">
      {/* ══════════════════════════════════════════════════════════════ */}
      {/*  AMBIENT BACKGROUND — Living, breathing atmosphere            */}
      {/* ══════════════════════════════════════════════════════════════ */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[1400px] h-[1000px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(253,232,216,0.5) 0%, rgba(245,230,211,0.15) 50%, transparent 70%)',
            animation: prefersReducedMotion.current ? 'none' : 'ambientDrift 20s ease-in-out infinite alternate',
            willChange: 'transform, opacity',
          }}
        />
        <div
          className="absolute top-[20%] left-[-150px] w-[500px] h-[500px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(201,138,138,0.12) 0%, transparent 70%)',
            animation: prefersReducedMotion.current ? 'none' : 'ambientDrift 25s ease-in-out infinite alternate 3s',
            willChange: 'transform, opacity',
          }}
        />
        <div
          className="absolute bottom-[10%] right-[-100px] w-[400px] h-[400px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(245,235,220,0.12) 0%, transparent 70%)',
            animation: prefersReducedMotion.current ? 'none' : 'ambientDrift 22s ease-in-out infinite alternate 6s',
            willChange: 'transform, opacity',
          }}
        />
        <div
          className="absolute top-[50%] right-[20%] w-[300px] h-[300px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(139,115,85,0.06) 0%, transparent 70%)',
            animation: prefersReducedMotion.current ? 'none' : 'ambientDrift 18s ease-in-out infinite alternate 9s',
            willChange: 'transform, opacity',
          }}
        />
        <div
          className="absolute top-0 left-[-50%] w-[200%] h-[2px] blur-xl"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(201,138,138,0.08), transparent)',
            animation: prefersReducedMotion.current ? 'none' : 'lightSweep 12s ease-in-out infinite',
            willChange: 'transform',
          }}
        />
        <FloatingParticles />
        <PaperGrain />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 60%, rgba(250,246,240,0.5) 100%)',
          }}
        />
      </div>

      {/* ══════════════════════════════════════════════════════════════ */}
      {/*  ANIMATIONS                                                   */}
      {/* ══════════════════════════════════════════════════════════════ */}
      <style jsx>{`
        @keyframes ambientDrift {
          0% { transform: translate(0, 0) scale(1); opacity: 0.5; }
          50% { transform: translate(30px, -20px) scale(1.05); opacity: 0.7; }
          100% { transform: translate(-20px, 10px) scale(0.95); opacity: 0.4; }
        }
        @keyframes particleFloat {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0; }
          20% { opacity: 0.4; }
          50% { transform: translate(30px, -40px) scale(1.2); opacity: 0.2; }
          80% { opacity: 0.3; }
        }
        @keyframes lightSweep {
          0%, 100% { transform: translateX(-100%) rotate(-5deg); }
          50% { transform: translateX(100%) rotate(5deg); }
        }
        @keyframes avatarIdle {
          0%, 100% { transform: scale(1); opacity: 0.92; }
          50% { transform: scale(1.02); opacity: 1; }
        }
        @keyframes avatarListening {
          0%, 100% { transform: scale(1); opacity: 0.95; }
          25% { transform: scale(1.015); opacity: 1; }
          50% { transform: scale(1); opacity: 0.95; }
          75% { transform: scale(1.01); opacity: 1; }
        }
        @keyframes avatarThinking {
          0%, 100% { transform: scale(1); }
          10% { transform: scale(1.08); }
          20% { transform: scale(1); }
          30% { transform: scale(1.05); }
          40% { transform: scale(1); }
        }
        @keyframes avatarResponding {
          0%, 100% { transform: scale(1); box-shadow: 0 0 20px rgba(201,138,138,0.15); }
          50% { transform: scale(1.03); box-shadow: 0 0 40px rgba(201,138,138,0.25), 0 0 80px rgba(201,138,138,0.1); }
        }
        @keyframes avatarFinished {
          0%, 100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.01); opacity: 1; }
        }
        @keyframes reflectLight {
          0%, 100% { background-position: -100% 0; }
          50% { background-position: 200% 0; }
        }
        @keyframes bubbleIn {
          from { opacity: 0; transform: translateY(16px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes cursorPulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        @keyframes softFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.5; }
        }
        @keyframes textGlow {
          0%, 100% { box-shadow: 0 0 0 rgba(201,138,138,0); }
          50% { box-shadow: 0 0 20px rgba(201,138,138,0.04); }
        }

        .avatar-idle { animation: avatarIdle 5s ease-in-out infinite; }
        .avatar-listening { animation: avatarListening 3s ease-in-out infinite; }
        .avatar-thinking { animation: avatarThinking 2.5s ease-in-out infinite; }
        .avatar-responding { animation: avatarResponding 4s ease-in-out infinite; }
        .avatar-finished { animation: avatarFinished 6s ease-in-out infinite; }
        .animate-breathe { animation: avatarIdle 5s ease-in-out infinite; }
        .animate-bubble-in { animation: bubbleIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-slide-up { animation: fadeSlideUp 0.5s ease-out forwards; }
        .animate-cursor-pulse { animation: cursorPulse 1.2s ease-in-out infinite; }
        .animate-reflect {
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%);
          background-size: 200% 100%;
          animation: reflectLight 6s ease-in-out infinite;
        }
        .animate-soft-float { animation: softFloat 6s ease-in-out infinite; }
        .animate-glow-pulse { animation: glowPulse 3s ease-in-out infinite; }
        .animate-text-glow { animation: textGlow 3s ease-in-out infinite; }

        .glass-card {
          background: linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(253,248,243,0.7) 100%);
          border: 1px solid rgba(232,196,196,0.06);
          box-shadow: 0 4px 24px rgba(0,0,0,0.02);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }

        .journal-textarea {
          width: 100%;
          resize: none;
          background: transparent;
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 1.2rem;
          line-height: 2;
          letter-spacing: 0.01em;
          color: #4A3728;
          min-height: 120px;
          max-height: 320px;
          outline: none;
          padding: 0.5rem 0;
          transition: all 0.3s ease;
          caret-color: #C98A8A;
        }
        .journal-textarea::placeholder {
          color: rgba(139,115,85,0.25);
          font-style: italic;
          font-size: 1.1rem;
          transition: opacity 0.5s ease;
        }
        .journal-textarea:focus::placeholder { opacity: 0.3; }
        .journal-textarea:focus { animation: textGlow 3s ease-in-out infinite; }

        .send-button {
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
                      box-shadow 0.3s ease,
                      background 0.3s ease;
        }
        .send-button:hover:not(:disabled) { transform: scale(1.08) !important; }
        .send-button:active:not(:disabled) { transform: scale(0.95) !important; }

        .prompt-button {
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
                      background 0.3s ease,
                      border-color 0.3s ease;
        }
        .prompt-button:hover:not(:disabled) { transform: scale(1.03); }
        .prompt-button:active:not(:disabled) { transform: scale(0.97); }

        .article-link { transition: background 0.2s ease, border-color 0.2s ease; }
        .faq-button { transition: background 0.2s ease; }
        .faq-button:hover { background: rgba(255,255,255,0.3); }

        .conversation-container {
          max-width: 740px;
          margin-left: auto;
          margin-right: auto;
        }

        button:focus-visible,
        a:focus-visible,
        textarea:focus-visible {
          outline: 2px solid rgba(201,138,138,0.4);
          outline-offset: 2px;
          border-radius: 4px;
        }

        @media (prefers-reduced-motion: reduce) {
          .avatar-idle, .avatar-listening, .avatar-thinking, .avatar-responding, .avatar-finished,
          .animate-breathe, .animate-bubble-in, .animate-fade-slide-up, .animate-cursor-pulse,
          .animate-reflect, .animate-soft-float, .animate-glow-pulse, .animate-text-glow,
          .send-button, .prompt-button, .article-link {
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
        }

        @media (max-width: 640px) {
          .journal-textarea {
            font-size: 1.05rem;
            line-height: 1.8;
            min-height: 100px;
          }
          .journal-textarea::placeholder { font-size: 1rem; }
          .conversation-container { max-width: 100%; }
        }
      `}</style>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 md:pt-12">

        {/* ══════════════════════════════════════════════════════════ */}
        {/*  INITIAL — The Journal Experience                          */}
        {/* ══════════════════════════════════════════════════════════ */}
        {!hasResults && !hasNoResults && (
          <div className="min-h-[80vh] flex flex-col items-center justify-center">
            <div className="mb-8 animate-soft-float">
              <AIAvatar state={aiState} size={96} />
            </div>

            <p className="text-sm font-medium tracking-wider text-center mb-2" style={{ color: '#B8956E' }}>
              {greeting},
            </p>

            <h1
              className="font-['Playfair_Display'] text-3xl md:text-4xl lg:text-[44px] text-center font-normal leading-tight mb-4"
              style={{ color: '#4A3728' }}
            >
              Sometimes clarity begins<br className="hidden sm:block" /> with being understood.
            </h1>

            <p className="text-base md:text-lg text-center max-w-6xl mx-auto mb-10 leading-relaxed font-light" style={{ color: '#8B7355' }}>
              A calm private space to reflect on your relationship.
            </p>

            {/* ── Luxury Journal Card ── */}
            <div className="w-full max-w-6xl mx-auto">
              <div
                className="relative rounded-[20px] transition-all duration-700 animate-text-glow"
                style={{
                  background: query.trim()
                    ? 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(253,248,243,0.95) 100%)'
                    : 'linear-gradient(135deg, rgba(255,255,255,0.82) 0%, rgba(253,248,243,0.82) 100%)',
                  boxShadow: query.trim()
                    ? '0 8px 50px rgba(201,138,138,0.08), 0 2px 20px rgba(0,0,0,0.02)'
                    : '0 4px 30px rgba(0,0,0,0.02)',
                  border: '1px solid rgba(232,196,196,0.08)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                }}
              >
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(232,196,196,0.2), transparent)' }}
                />

                <div className="px-7 pt-7 pb-2 flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full animate-cursor-pulse"
                    style={{
                      background: query.trim()
                        ? 'linear-gradient(135deg, #D4A854, #C99550)'
                        : 'linear-gradient(135deg, #E8C4C4, #D4A0A0)',
                    }}
                  />
                  <span className="text-sm font-medium tracking-wide transition-all duration-500" style={{ color: '#B8956E' }}>
                    {query.trim() ? 'I\'m listening...' : 'Take your time...'}
                  </span>
                </div>

                <div className="px-7 pb-3">
                  <textarea
                    ref={textareaRef}
                    id="advisor-query"
                    rows={4}
                    placeholder={PLACEHOLDER_TEXTS[placeholderIdx]}
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      if (!hasInteracted && e.target.value.length > 0) setHasInteracted(true);
                    }}
                    onKeyDown={handleKeyDown}
                    className="journal-textarea"
                    aria-label="Describe your relationship situation"
                  />
                </div>

                <div className="px-7 pb-6 flex items-center justify-between">
                  <span className="text-xs font-light transition-opacity duration-300" style={{ color: 'rgba(139,115,85,0.3)' }}>
                    {query.length > 0 ? (
                      <span className="animate-fade-slide-up">{query.length} characters · Enter to share</span>
                    ) : (
                      <span className="animate-fade-in">Write freely</span>
                    )}
                  </span>

                  <button
                    onClick={handleSendClick}
                    disabled={!query.trim() || loading}
                    className="send-button relative flex items-center justify-center w-12 h-12 rounded-full disabled:opacity-20 disabled:cursor-not-allowed"
                    style={{
                      background: query.trim()
                        ? 'linear-gradient(135deg, #E8C4C4 0%, #D4A0A0 100%)'
                        : 'rgba(232,196,196,0.12)',
                      boxShadow: query.trim()
                        ? '0 4px 20px rgba(201,138,138,0.2)'
                        : 'none',
                      transform: query.trim() ? 'scale(1)' : 'scale(0.9)',
                    }}
                    aria-label="Share what's on your mind"
                  >
                    <svg className="w-5 h-5 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="#FDF9F3" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 2L11 13" />
                      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* ── Suggested prompts ── */}
            <div className="w-full max-w-6xl mx-auto mt-8">
              <p className="text-xs font-medium tracking-wider text-center mb-3" style={{ color: 'rgba(139,115,85,0.35)' }}>
                Not sure where to begin?
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt.label}
                    onClick={() => handlePromptClick(prompt.query)}
                    disabled={loading}
                    className="prompt-button px-4 py-2 rounded-full text-sm disabled:opacity-40"
                    style={{
                      background: 'rgba(255,255,255,0.4)',
                      border: '1px solid rgba(232,196,196,0.1)',
                      color: '#8B7355',
                      backdropFilter: 'blur(8px)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.7)';
                      e.currentTarget.style.borderColor = 'rgba(201,138,138,0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.4)';
                      e.currentTarget.style.borderColor = 'rgba(232,196,196,0.1)';
                    }}
                  >
                    {prompt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <TrustIndicators />
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════ */}
        {/*  LOADING — Intelligent loading messages                     */}
        {/* ══════════════════════════════════════════════════════════ */}
        {loading && (
          <div className="min-h-[70vh] flex flex-col items-center justify-center" role="status" aria-label="Analyzing your relationship question">
            <div className="relative mb-12">
              <AIAvatar state={aiState} size={72} />
            </div>

            <div className="text-center h-16 relative">
              {LOADING_MESSAGES.map((msg, i) => {
                const isActive = loadingStage === i + 1;
                const isPast = loadingStage > i + 1;
                return (
                  <div
                    key={i}
                    className="flex items-center justify-center gap-3 transition-all duration-700"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? 'translateY(0)' : isPast ? 'translateY(-16px)' : 'translateY(16px)',
                      position: isActive ? 'relative' : 'absolute',
                      left: 0, right: 0,
                    }}
                  >
                    <span className="text-base md:text-lg font-medium" style={{ color: '#8B7355' }}>
                      {msg.message}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex gap-2">
              {[0, 1, 2, 3, 4, 5].map((dot) => (
                <div
                  key={dot}
                  className="w-1.5 h-1.5 rounded-full transition-all duration-700"
                  style={{
                    background: loadingStage > dot
                      ? 'linear-gradient(135deg, #E8C4C4, #D4A0A0)'
                      : 'rgba(232,196,196,0.12)',
                    transform: loadingStage === dot + 1 ? 'scale(1.4)' : 'scale(1)',
                    width: loadingStage === dot + 1 ? '6px' : '6px',
                  }}
                />
              ))}
            </div>

            <div
              className="absolute w-96 h-96 rounded-full blur-3xl animate-glow-pulse"
              style={{
                background: 'radial-gradient(circle, rgba(201,138,138,0.1) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />

            <p className="mt-8 text-xs text-center max-w-6xl font-light" style={{ color: 'rgba(139,115,85,0.3)' }}>
              LoveVerse reviewed dozens of expert relationship guides before preparing this response.
            </p>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════ */}
        {/*  CONVERSATION — Premium AI Experience                       */}
        {/* ══════════════════════════════════════════════════════════ */}
        {hasResults && (
          <div ref={resultRef} className="pt-6 pb-12 conversation-container">
            {/* Memory reference for subsequent exchanges */}
            {memoryReference && (
              <div className="mb-5 animate-bubble-in">
                <div
                  className="rounded-[18px] p-5 backdrop-blur-xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(245,230,211,0.25) 0%, rgba(232,196,196,0.08) 100%)',
                    border: '1px solid rgba(232,196,196,0.06)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#D4A854' }} />
                    <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
                      I remember
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed font-light" style={{ color: '#4A3728' }}>
                    {memoryReference}
                  </p>
                </div>
              </div>
            )}

            {/* ── Empathy / Reflection Bubble ── */}
            <div className="animate-bubble-in mb-5">
              <div
                className="rounded-[18px] p-6 backdrop-blur-xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(245,230,211,0.3) 0%, rgba(245,230,211,0.1) 100%)',
                  border: '1px solid rgba(232,196,196,0.06)',
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#C98A8A' }} />
                  <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
                    I hear you
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#4A3728' }}>
                  {result.empathyIntro}
                </p>
              </div>
            </div>

            {/* ── Emotion Intensity Rings ── */}
            {emotionAnalysis.emotions.length > 0 && (
              <div className="mb-5 animate-bubble-in">
                <div
                  className="rounded-[18px] p-5 backdrop-blur-xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(253,248,243,0.6) 100%)',
                    border: '1px solid rgba(232,196,196,0.06)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#B8956E' }} />
                    <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
                      Emotional landscape
                    </span>
                  </div>
                  <EmotionIntensityRings emotions={emotionAnalysis.emotions} maxEmotions={5} />
                </div>
              </div>
            )}

            {/* ── AI Reflection Card (before advice) ── */}
            {showReflection && !reflectionConfirmed && (
              <div className="mb-5">
                <AIReflectionCard
                  emotions={emotionAnalysis.emotions.slice(0, 3).map((e) => e.label)}
                  concern={result.themes.slice(0, 2).map((t) => t.name).join(' and ') || 'your relationship situation'}
                  goal={result.guidance[0]?.point.slice(0, 60) || undefined}
                  onConfirm={handleReflectionConfirm}
                  onNotExactly={handleReflectionNotExactly}
                  onTellMore={handleReflectionTellMore}
                />
              </div>
            )}

            {/* ── Validation / Observation ── */}
            {result.themes.length > 0 && (
              <div className="animate-bubble-in mb-5">
                <div
                  className="rounded-[18px] p-6 backdrop-blur-xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.75) 0%, rgba(253,248,243,0.75) 100%)',
                    border: '1px solid rgba(232,196,196,0.06)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#B8956E' }} />
                    <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
                      What stands out
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: '#4A3728' }}>
                    What you're describing touches on <span style={{ color: '#C98A8A' }}>{result.themes.slice(0, 3).map((t) => t.name.toLowerCase()).join(', ')}</span>. These themes often appear together when people are navigating complex relationship moments.
                  </p>
                </div>
              </div>
            )}

            {/* ── Guidance / Advice ── */}
            {result.guidance.slice(0, 3).map((g, i) => (
              <div key={i} className="animate-bubble-in mb-4" style={{ animationDelay: `${i * 200}ms` }}>
                <div
                  className="rounded-[18px] p-6 backdrop-blur-xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.75) 0%, rgba(253,248,243,0.75) 100%)',
                    border: '1px solid rgba(232,196,196,0.06)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#C98A8A' }} />
                    <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
                      Something to consider
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed font-medium mb-2" style={{ color: '#4A3728' }}>
                    {g.point}
                  </p>
                  <p className="text-sm leading-relaxed font-light" style={{ color: '#8B7355' }}>
                    {g.explanation}
                  </p>
                  {g.sourceTitle && g.sourceSlug && (
                    <Link
                      href={`/relationship-advice/${g.sourceCategorySlug}/${g.sourceSlug}`}
                      className="inline-flex items-center gap-1 mt-3 text-xs font-medium transition-colors hover:underline"
                      style={{ color: '#C98A8A' }}
                    >
                      Read more in "{g.sourceTitle}"
                      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  )}
                </div>
              </div>
            ))}

            {/* ── AI Confidence Indicator ── */}
            <div className="mb-5 animate-bubble-in">
              <AIConfidenceIndicator
                level={confidenceLevel}
                explanation={confidenceExplanation}
                articleCount={result.articleCount}
                themeCount={result.themes.length}
              />
            </div>

            {/* ── Mini Action Plan ── */}
            {showActionPlan && actionPlanItems.length > 0 && (
              <div className="mb-5 animate-bubble-in">
                <MiniActionPlan items={actionPlanItems} />
              </div>
            )}

            {/* ── Research note ── */}
            <div className="animate-bubble-in mb-5">
              <div
                className="rounded-[18px] p-5 backdrop-blur-xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(253,248,243,0.55) 100%)',
                  border: '1px solid rgba(232,196,196,0.06)',
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#B8956E' }} />
                  <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
                    Behind the scenes
                  </span>
                </div>
                <p className="text-xs font-light leading-relaxed" style={{ color: '#8B7355' }}>
                  LoveVerse reviewed <span style={{ color: '#4A3728' }}>{result.articleCount}</span> expert relationship guides while preparing this. These perspectives are grounded in professional knowledge, not just opinion.
                </p>
              </div>
            </div>

            {/* ── Articles — with "Why I'm recommending these" intro ── */}
            <div className="animate-bubble-in mb-5">
              <div className="glass-card rounded-[20px] p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #F5E6D3, #E8C4C4)' }}>
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="#8B7355">
                      <path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h10v2H4v-2z" />
                    </svg>
                  </div>
                  <span className="text-xs font-medium tracking-wide" style={{ color: '#B8956E' }}>
                    Why I'm recommending these
                  </span>
                </div>

                <p className="text-sm mb-5 leading-relaxed font-light" style={{ color: '#8B7355' }}>
                  These guides discuss the same themes that appeared in your situation. They may offer a deeper perspective.
                </p>

                <div className="space-y-2">
                  {result.matchedArticles.slice(0, 4).map((article) => (
                    <Link
                      key={article.slug}
                      href={`/relationship-advice/${article.categorySlug}/${article.slug}`}
                      className="group flex items-start gap-3 p-3 rounded-[12px] transition-all duration-200 article-link"
                      style={{
                        background: 'rgba(255,255,255,0.4)',
                        border: '1px solid transparent',
                      }}
                      onMouseEnter={handleArticleHover}
                      onMouseLeave={handleArticleLeave}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium leading-snug mb-0.5 group-hover:underline decoration-1 underline-offset-2" style={{ color: '#4A3728' }}>
                          {article.title}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs" style={{ color: '#B8956E' }}>{article.categoryName}</span>
                          {article.readingTime && (
                            <>
                              <span style={{ color: 'rgba(139,115,85,0.2)' }}>·</span>
                              <span className="text-xs" style={{ color: 'rgba(139,115,85,0.4)' }}>{article.readingTime} min</span>
                            </>
                          )}
                        </div>
                      </div>
                      <svg className="w-3.5 h-3.5 mt-1 flex-shrink-0 transition-transform group-hover:translate-x-0.5" style={{ color: '#C98A8A' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  ))}
                </div>

                <div className="mt-4 pt-3 text-center" style={{ borderTop: '1px solid rgba(232,196,196,0.1)' }}>
                  <Link
                    href="/relationship-advice"
                    className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
                    style={{ color: '#C98A8A' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#B07A7A'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#C98A8A'; }}
                  >
                    Browse all Editorial Guides
                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* ── Smart Follow Up ── */}
            {showFollowUp && (
              <div className="mb-5 animate-bubble-in">
                <SmartFollowUp
                  query={query}
                  themes={result.themes.map((t) => t.name)}
                  onSelect={handleFollowUpSelect}
                />
              </div>
            )}

            {/* ── Encouragement ── */}
            <div className="animate-bubble-in mb-5">
              <div
                className="rounded-[18px] p-6 backdrop-blur-xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(245,230,211,0.25) 0%, rgba(232,196,196,0.08) 100%)',
                  border: '1px solid rgba(232,196,196,0.06)',
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#D4A854' }} />
                  <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
                    A gentle reminder
                  </span>
                </div>
                <p className="text-sm leading-relaxed font-medium" style={{ color: '#4A3728' }}>
                  You showed up for yourself today.
                </p>
                <p className="text-sm leading-relaxed font-light mt-1" style={{ color: '#8B7355' }}>
                  That matters more than you know. If you'd like, tell me a little more. I'm still listening.
                </p>
              </div>
            </div>

            {/* ── People also ask ── */}
            <div className="mt-8 animate-fade-slide-up">
              <div
                className="rounded-[18px] p-5 backdrop-blur-xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.65) 0%, rgba(253,248,243,0.65) 100%)',
                  border: '1px solid rgba(232,196,196,0.06)',
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#B8956E' }} />
                  <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
                    People also ask
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'How do I stop overthinking?', query: 'How do I stop overthinking in my relationship?' },
                    { label: "Why don't I trust my partner?", query: 'Why do I have trust issues with my partner?' },
                    { label: 'Can a relationship recover?', query: 'Can a relationship recover after betrayal?' },
                    { label: 'How do healthy couples communicate?', query: 'How do healthy couples communicate effectively?' },
                  ].map((q) => (
                    <button
                      key={q.label}
                      onClick={() => {
                        setQuery(q.query);
                        setHasInteracted(true);
                        if (textareaRef.current) {
                          const ta = textareaRef.current;
                          ta.style.height = 'auto';
                          ta.style.height = Math.min(ta.scrollHeight, 320) + 'px';
                        }
                        setResult(null);
                        setShowFollowUp(false);
                        setShowReflection(false);
                        setReflectionConfirmed(false);
                        setShowActionPlan(false);
                        setLoading(true);
                        setTimeout(() => {
                          const advice = generateAdvice(q.query);
                          setResult(advice);
                          setLoading(false);
                          setShowReflection(true);
                          setTimeout(() => setShowActionPlan(true), 2000);
                          setTimeout(() => setShowFollowUp(true), 3500);
                        }, 3600);
                      }}
                      className="prompt-button px-3.5 py-1.5 rounded-full text-xs"
                      style={{
                        background: 'rgba(255,255,255,0.35)',
                        border: '1px solid rgba(232,196,196,0.08)',
                        color: '#8B7355',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.6)';
                        e.currentTarget.style.borderColor = 'rgba(201,138,138,0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.35)';
                        e.currentTarget.style.borderColor = 'rgba(232,196,196,0.08)';
                      }}
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Disclaimer ── */}
            <div className="mt-6 animate-fade-slide-up">
              <p className="text-xs leading-relaxed text-center font-light" style={{ color: 'rgba(139,115,85,0.35)' }}>
                This guidance is drawn from editorially reviewed relationship articles. Not a substitute for professional therapy.
              </p>
            </div>

            {/* ── FAQ ── */}
            <div className="mt-10 animate-fade-slide-up">
              <div
                className="rounded-[20px] p-6 backdrop-blur-xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(253,248,243,0.55) 100%)',
                  border: '1px solid rgba(232,196,196,0.06)',
                }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#B8956E' }} />
                  <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
                    Frequently asked questions
                  </span>
                </div>
                <div className="space-y-1.5">
                  {FAQ_ITEMS.map((faq, i) => (
                    <div
                      key={i}
                      className="rounded-[12px] overflow-hidden transition-all duration-200"
                      style={{
                        border: openFAQIndex === i ? '1px solid rgba(232,196,196,0.15)' : '1px solid transparent',
                        background: openFAQIndex === i ? 'rgba(255,255,255,0.4)' : 'transparent',
                      }}
                    >
                      <button
                        onClick={() => setOpenFAQIndex(openFAQIndex === i ? null : i)}
                        className="faq-button w-full flex items-center justify-between px-4 py-3 text-left transition-colors"
                        style={{ color: '#4A3728' }}
                      >
                        <span className="text-xs font-medium pr-3">{faq.q}</span>
                        <svg
                          className={`w-3 h-3 flex-shrink-0 transition-transform duration-200 ${openFAQIndex === i ? 'rotate-180' : ''}`}
                          style={{ color: '#C98A8A' }}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {openFAQIndex === i && (
                        <div className="px-4 pb-3 animate-fade-slide-up">
                          <p className="text-xs leading-relaxed font-light" style={{ color: '#8B7355' }}>
                            {faq.a}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Start over ── */}
            <div className="mt-8 text-center">
              <button
                onClick={() => {
                  setResult(null);
                  setQuery('');
                  setShowFollowUp(false);
                  setLoading(false);
                  setHasInteracted(false);
                  setAiState('idle');
                  setShowReflection(false);
                  setReflectionConfirmed(false);
                  setShowActionPlan(false);
                  memory.clearMemory();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="prompt-button inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium"
                style={{
                  background: 'rgba(255,255,255,0.35)',
                  border: '1px solid rgba(232,196,196,0.08)',
                  color: '#8B7355',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.6)';
                  e.currentTarget.style.borderColor = 'rgba(201,138,138,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.35)';
                  e.currentTarget.style.borderColor = 'rgba(232,196,196,0.08)';
                }}
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Start a new conversation
              </button>
            </div>

            <div ref={conversationEndRef} />

            <div className="mt-10 text-center">
              <p className="text-xs font-light" style={{ color: 'rgba(139,115,85,0.2)' }}>
                Powered by LoveVerse · {articles.length} Editorial Guides
              </p>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════ */}
        {/*  NO RESULTS                                                */}
        {/* ══════════════════════════════════════════════════════════ */}
        {hasNoResults && (
          <div className="min-h-[60vh] flex flex-col items-center justify-center">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mb-5"
              style={{ background: 'linear-gradient(135deg, #F5E6D3, #E8C4C4)' }}
            >
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="#8B7355">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            <h3 className="text-base font-semibold mb-1" style={{ color: '#4A3728' }}>
              I couldn't find matching guides
            </h3>
            <p className="text-sm mb-6 max-w-6xl mx-auto text-center font-light" style={{ color: '#8B7355' }}>
              Try rephrasing what you wrote, or browse our full library of relationship guides.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => { setResult(null); setQuery(''); setHasInteracted(false); setAiState('idle'); }}
                className="prompt-button px-4 py-2 rounded-full text-xs font-medium"
                style={{
                  background: 'rgba(255,255,255,0.4)',
                  border: '1px solid rgba(232,196,196,0.1)',
                  color: '#8B7355',
                }}
              >
                Try again
              </button>
              <Link
                href="/relationship-advice"
                className="px-4 py-2 rounded-full text-xs font-medium transition-all duration-200"
                style={{
                  background: 'linear-gradient(135deg, #E8C4C4, #D4A0A0)',
                  color: '#FDF9F3',
                }}
              >
                Browse guides
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}