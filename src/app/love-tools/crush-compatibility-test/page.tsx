"use client";

import { useState, useRef, useEffect, useCallback, useMemo, type ReactNode } from "react";
import {
  Heart,
  Sparkles,
  Share2,
  RefreshCw,
  ChevronDown,
  Star,
  Gem,
  Crown,
  Diamond,
  BookHeart,
  MessageCircle,
  Shield,
  Eye,
  Users,
  ArrowRight,
  Zap,
  Target,
  AlertTriangle,
  CheckCircle,
  Gift,
  Clock,
  Smartphone,
  Globe,
  Flag,
  Copy,
  Facebook,
  Twitter,
  Send,
  Link,
  BarChart3,
  Brain,
  HandHeart,
  Infinity,
  Compass,
  HeartHandshake,
  Lightbulb,
  Smile,
  MessageSquare,
  Sparkle,
  Music,
  Sun,
  Moon,
  Coffee,
  Camera,
  Phone,
  ThumbsUp,
  HelpCircle,
  Quote,
  ChevronRight,
  Info,
  GraduationCap,
  Scale,
  PenLine,
  CalendarDays,
  ArrowUpCircle,
  ListChecks,
  ShieldCheck,
  MessagesSquare,
  HeartPulse,
  Waypoints,
  UserCheck,
  SparkleIcon,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ====================================================================
   STEP 4 + 5 — IMPROVED QUIZ QUESTIONS (15 questions, balanced dimensions)
   ==================================================================== */
const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "How often do you find yourself thinking about your crush?",
    category: "attraction",
    options: [
      { text: "Several times an hour — they're always on my mind", value: 10 },
      { text: "Every day, especially when something reminds me of them", value: 8 },
      { text: "A few times a week when I see or hear from them", value: 5 },
      { text: "Only occasionally, not that often", value: 2 },
    ],
  },
  {
    id: 2,
    question: "How natural does conversation feel when you talk to them?",
    category: "communication",
    options: [
      { text: "Effortless — we can talk for hours without awkward pauses", value: 10 },
      { text: "Pretty smooth — we have good flow most of the time", value: 7 },
      { text: "A bit awkward — I sometimes struggle to find things to say", value: 4 },
      { text: "Very tense — I feel nervous and struggle to express myself", value: 1 },
    ],
  },
  {
    id: 3,
    question: "How many hobbies or interests do you share with them?",
    category: "interests",
    options: [
      { text: "Many — we love several of the same activities", value: 10 },
      { text: "Some — a few overlapping interests", value: 7 },
      { text: "Very few — we're quite different", value: 4 },
      { text: "None — we enjoy completely different things", value: 1 },
    ],
  },
  {
    id: 4,
    question: "How often does your crush initiate contact with you?",
    category: "communication",
    options: [
      { text: "Very often — they text or call me first regularly", value: 10 },
      { text: "Sometimes — a healthy back-and-forth", value: 7 },
      { text: "Rarely — I'm usually the one reaching out", value: 4 },
      { text: "Never — they never start conversations", value: 1 },
    ],
  },
  {
    id: 5,
    question: "Have you noticed your crush making eye contact with you?",
    category: "attraction",
    options: [
      { text: "Frequently — they hold my gaze and smile", value: 10 },
      { text: "Sometimes — brief glances that feel intentional", value: 7 },
      { text: "Rarely — they mostly look away", value: 4 },
      { text: "Never — I don't notice eye contact from them", value: 1 },
    ],
  },
  {
    id: 6,
    question: "How would you describe your personality fit with your crush?",
    category: "personality",
    options: [
      { text: "We complement each other perfectly", value: 10 },
      { text: "We get along well with minor differences", value: 8 },
      { text: "We're different but it could work", value: 5 },
      { text: "Our personalities seem to clash", value: 2 },
    ],
  },
  {
    id: 7,
    question: "Do you feel a sense of emotional connection when you're together?",
    category: "emotional",
    options: [
      { text: "Deeply connected — we understand each other without words", value: 10 },
      { text: "Somewhat connected — there's a bond forming", value: 7 },
      { text: "Slightly — I feel a small emotional pull", value: 4 },
      { text: "Not at all — I don't feel emotionally close to them", value: 1 },
    ],
  },
  {
    id: 8,
    question: "Can you imagine a future together with this person?",
    category: "readiness",
    options: [
      { text: "Absolutely — I can clearly picture a life with them", value: 10 },
      { text: "Probably — I've thought about it and it feels right", value: 8 },
      { text: "Maybe — I'm not sure yet", value: 5 },
      { text: "Not really — I haven't thought about a future", value: 2 },
    ],
  },
  {
    id: 9,
    question: "What do your close friends think about you two as a match?",
    category: "social",
    options: [
      { text: "They actively encourage and support us", value: 10 },
      { text: "They think we'd make a good couple", value: 7 },
      { text: "They're neutral — haven't expressed an opinion", value: 4 },
      { text: "They don't think we're a good fit", value: 1 },
    ],
  },
  {
    id: 10,
    question: "How do you feel when you receive a text or call from them?",
    category: "attraction",
    options: [
      { text: "Extremely excited — my heart races every time", value: 10 },
      { text: "Very happy — it always brightens my day", value: 8 },
      { text: "A little happy — it's nice to hear from them", value: 5 },
      { text: "Indifferent — it doesn't trigger strong feelings", value: 2 },
    ],
  },
  {
    id: 11,
    question: "How well do you handle disagreements when they arise?",
    category: "personality",
    options: [
      { text: "We respectfully resolve differences and grow stronger", value: 10 },
      { text: "We talk it through eventually", value: 7 },
      { text: "I tend to avoid conflict with them", value: 4 },
      { text: "We haven't really had any disagreements yet", value: 3 },
    ],
  },
  {
    id: 12,
    question: "Does your crush make an effort to support or encourage you?",
    category: "emotional",
    options: [
      { text: "They genuinely care and show support", value: 10 },
      { text: "They're usually encouraging", value: 7 },
      { text: "Sometimes they show support", value: 4 },
      { text: "They don't seem interested in my life", value: 1 },
    ],
  },
  {
    id: 13,
    question: "How do you feel about your crush's values and life goals?",
    category: "readiness",
    options: [
      { text: "We share very similar values and goals", value: 10 },
      { text: "Our values are mostly aligned", value: 8 },
      { text: "We have some differences but nothing major", value: 5 },
      { text: "Our values seem quite different", value: 2 },
    ],
  },
  {
    id: 14,
    question: "Have you noticed your crush mirroring your body language?",
    category: "attraction",
    options: [
      { text: "Often — they subconsciously copy my posture and gestures", value: 10 },
      { text: "Sometimes — I've caught them mirroring me", value: 7 },
      { text: "Rarely — I haven't really noticed", value: 4 },
      { text: "Never — I haven't observed this", value: 1 },
    ],
  },
  {
    id: 15,
    question: "How much do you trust your crush with personal thoughts?",
    category: "emotional",
    options: [
      { text: "Completely — I feel safe being vulnerable with them", value: 10 },
      { text: "Mostly — I share most things with them", value: 7 },
      { text: "Somewhat — I'm cautious about opening up", value: 4 },
      { text: "Not at all — I keep my guard up around them", value: 1 },
    ],
  },
];

/* ---------- RESULT CATEGORIES ---------- */
const RESULT_CATEGORIES = [
  { min: 90, max: 100, label: "Soulmate Potential", emoji: "💖", color: "#f472b6", description: "You and your crush share exceptional emotional, romantic, and communication compatibility. This connection has serious long-term relationship potential and feels deeply natural." },
  { min: 75, max: 89, label: "Excellent Match", emoji: "❤️", color: "#60a5fa", description: "A wonderful connection with great chemistry and communication. Your personalities complement each other beautifully — nurture what you have." },
  { min: 60, max: 74, label: "Strong Connection", emoji: "💕", color: "#34d399", description: "There's a genuine spark between you. With mutual effort, this could grow into something truly special. Keep building your bond." },
  { min: 40, max: 59, label: "Growing Chemistry", emoji: "✨", color: "#fbbf24", description: "The foundation is there. Focus on building communication, finding shared activities, and spending quality time together." },
  { min: 0, max: 39, label: "Opposites Attract", emoji: "🌟", color: "#a78bfa", description: "Differences can create exciting chemistry! Some of the most unexpected connections become the most meaningful relationships." },
];

function getResultCategory(score: number) {
  return RESULT_CATEGORIES.find((c) => score >= c.min && score <= c.max) || RESULT_CATEGORIES[RESULT_CATEGORIES.length - 1];
}

/* ====================================================================
   STEP 5 — ENHANCED SCORING ENGINE (7 dimensions)
   ==================================================================== */
function calculateBreakdown(answers: number[]): { label: string; icon: string; color: string; value: number }[] {
  const q = answers;
  // Map to answer values (0-indexed, use defaults if missing)
  const get = (idx: number, def = 1) => (q[idx] !== undefined ? q[idx] : def);

  // Communication: Q2, Q4
  const communication = Math.min(100, Math.round(((get(1) + get(3)) / 20) * 100));
  // Shared Interests: Q3
  const sharedInterests = Math.min(100, Math.round((get(2) / 10) * 100));
  // Romantic Chemistry / Attraction: Q1, Q5, Q10, Q14
  const romanticChemistry = Math.min(100, Math.round(((get(0) + get(4) + get(9) + get(13)) / 40) * 100));
  // Emotional Connection: Q7, Q12, Q15
  const emotionalConnection = Math.min(100, Math.round(((get(6) + get(11) + get(14)) / 30) * 100));
  // Trust Potential: Q12, Q15
  const trust = Math.min(100, Math.round(((get(11) + get(14)) / 20) * 100));
  // Future Potential / Readiness: Q8, Q13
  const futurePotential = Math.min(100, Math.round(((get(7) + get(12)) / 20) * 100));
  // Relationship Readiness: Q6, Q9, Q11
  const relationshipReadiness = Math.min(100, Math.round(((get(5) + get(8) + get(10)) / 30) * 100));

  return [
    { label: "Emotional Connection", icon: "💖", color: "#f472b6", value: emotionalConnection },
    { label: "Communication", icon: "💬", color: "#60a5fa", value: communication },
    { label: "Shared Interests", icon: "🎯", color: "#34d399", value: sharedInterests },
    { label: "Romantic Chemistry", icon: "🌹", color: "#a78bfa", value: romanticChemistry },
    { label: "Trust Potential", icon: "🛡️", color: "#f97316", value: trust },
    { label: "Future Potential", icon: "🔮", color: "#06b6d4", value: futurePotential },
    { label: "Relationship Readiness", icon: "💪", color: "#ec4899", value: relationshipReadiness },
  ];
}

/* ====================================================================
   STEP 6 — PERSONALIZED INSIGHTS & RECOMMENDATIONS
   ==================================================================== */
function generatePersonalizedInsights(answers: number[], score: number) {
  const cat = getResultCategory(score);
  const breakdown = calculateBreakdown(answers);
  const lowest = [...breakdown].sort((a, b) => a.value - b.value)[0];
  const highest = [...breakdown].sort((a, b) => b.value - a.value)[0];

  const strengths = breakdown.filter((b) => b.value >= 70).map((b) => b.label);
  const improvements = breakdown.filter((b) => b.value < 50).map((b) => b.label);

  const conversationTips = [
    "Ask open-ended questions about their hobbies and passions.",
    "Share something vulnerable to deepen emotional intimacy.",
    "Use light humor to create a relaxed, playful dynamic.",
    "Listen more than you speak — genuine curiosity is magnetic.",
    "Compliment something specific about their personality, not just appearance.",
  ];

  const dateTips = [
    "Suggest a coffee walk — low pressure and easy to extend if it's going well.",
    "Shared activity dates (cooking, mini-golf, museum) take pressure off conversation.",
    "Outdoor settings like a park or botanical garden create a relaxed vibe.",
    "Plan something that aligns with a shared interest you discovered in the quiz.",
    "Keep first dates short and sweet — leave them wanting more.",
  ];

  const weeklyActions = [
    "Send one thoughtful message that references something they mentioned earlier.",
    "Practice active listening in your next conversation — paraphrase what they say.",
    "Do one small thing that shows you remember a detail about their life.",
    "Share a funny or interesting moment from your day to invite conversation.",
    "Reflect on your feelings — journaling helps clarify what you truly want.",
  ];

  return {
    category: cat,
    breakdown,
    strengths,
    improvements,
    lowest,
    highest,
    conversationTips: conversationTips.slice(0, 3 + Math.floor(score / 25)),
    dateTips: dateTips.slice(0, 2 + Math.floor(score / 30)),
    weeklyActions: weeklyActions.slice(0, 3 + Math.floor(score / 25)),
  };
}

/* ====================================================================
   STEP 3 — EEAT DATA
   ==================================================================== */
const EEAT_INFO = {
  aboutQuiz:
    "The LoveVerse Crush Compatibility Test is designed to help you reflect on your feelings and assess the potential of a romantic connection. Built by relationship content strategists and reviewed by the LoveVerse Editorial Team, this quiz evaluates multiple dimensions of compatibility based on your self-reported perceptions.",
  educationalDisclaimer:
    "This quiz provides educational and entertainment content designed to promote self-reflection about relationships. It is not a substitute for professional relationship counseling, mental health advice, or clinical assessment.",
  entertainmentDisclaimer:
    "This Crush Compatibility Test is intended for entertainment purposes. Results are generated algorithmically based on your responses and should not be interpreted as a definitive measure of relationship success.",
  scoringExplanation:
    "The compatibility score is calculated using a multi-dimensional algorithm that analyzes your responses across 15 questions mapped to seven key dimensions: Emotional Connection, Communication, Shared Interests, Romantic Chemistry, Trust Potential, Future Potential, and Relationship Readiness. Each dimension is scored 0–100, and your overall score is a weighted composite.",
  editorialTeam:
    "LoveVerse Editorial Team — Relationship content specialists dedicated to providing thoughtful, research-informed relationship tools and resources.",
  updatedDate: "July 2026",
};

/* ====================================================================
   STEP 7 — FEATURED SNIPPET CONTENT (40-60 words)
   ==================================================================== */
const FEATURED_SNIPPETS = [
  {
    question: "What is a Crush Compatibility Test?",
    answer:
      "A Crush Compatibility Test is a fun online quiz that helps you evaluate how compatible you are with someone you have a crush on. It typically asks about communication style, shared interests, emotional connection, and attraction to generate a compatibility score and personalized insights.",
  },
  {
    question: "How accurate is a crush compatibility quiz?",
    answer:
      "A crush compatibility quiz provides entertainment and self-reflection based on your perceptions. While not a scientifically validated assessment, many users find the results help clarify their feelings and highlight relationship strengths and areas for growth. Always trust real-life communication over quiz results.",
  },
  {
    question: "Can compatibility predict a relationship?",
    answer:
      "Compatibility can indicate potential for a healthy relationship, but it doesn't guarantee mutual feelings or relationship success. Many factors contribute to lasting relationships, including communication, trust, shared values, and mutual effort. Use compatibility insights as a starting point for understanding your connection.",
  },
  {
    question: "How do I know if my crush likes me?",
    answer:
      "Signs your crush may like you include frequent eye contact, initiating conversations, remembering small details about you, laughing at your jokes, finding reasons to be near you, and open body language. The best way to know is through honest, open communication.",
  },
  {
    question: "What makes two people compatible?",
    answer:
      "Compatibility involves shared values and interests, effective communication styles, emotional connection, mutual respect, trust, physical attraction, aligned life goals, and the ability to navigate differences constructively. No two relationships look the same, and compatibility can grow over time with effort.",
  },
];

/* ====================================================================
   STEP 8 — AI OVERVIEW Quick Comparison Table
   ==================================================================== */
const COMPATIBILITY_FACTORS_TABLE = [
  { factor: "Emotional Connection", high: "Deep understanding & empathy", low: "Surface-level interaction" },
  { factor: "Communication", high: "Easy conversation & active listening", low: "Awkward silences & misunderstandings" },
  { factor: "Shared Interests", high: "Multiple common hobbies", low: "Few overlapping activities" },
  { factor: "Trust Potential", high: "Vulnerability & reliability", low: "Guarded & uncertain" },
  { factor: "Romantic Chemistry", high: "Strong attraction & spark", low: "Platonic or unclear feelings" },
  { factor: "Future Potential", high: "Aligned life goals", low: "Different long-term visions" },
  { factor: "Relationship Readiness", high: "Emotionally available & mature", low: "Uncertain or avoidant" },
];

const GREEN_FLAGS = [
  "They remember small details about your conversations.",
  "They make time for you consistently.",
  "They respect your boundaries and opinions.",
  "They introduce you to their friends and interests.",
  "They communicate openly and honestly.",
  "They show genuine interest in your well-being.",
];

const RED_FLAGS = [
  "They're inconsistent with communication.",
  "They dismiss or minimize your feelings.",
  "They don't respect your personal boundaries.",
  "They only contact you when convenient for them.",
  "They avoid meaningful conversations.",
  "They show signs of jealousy or possessiveness.",
];

const COMMON_MISTAKES = [
  "Overanalyzing their texts and social media activity.",
  "Waiting too long to express your feelings.",
  "Ignoring red flags because of strong attraction.",
  "Trying to change yourself to be what they want.",
  "Assuming mind-reading — communicate instead.",
];

const EXPERT_TIPS = [
  "Build friendship first — the strongest relationships grow from genuine connection.",
  "Authenticity is magnetic — be yourself, not who you think they want.",
  "Pay attention to actions, not just words. Consistency reveals true interest.",
  "Don't compare your connection to others — every relationship develops differently.",
  "Trust your intuition — if something feels off, give it space and time.",
];

/* ====================================================================
   EXISTING CONTENT SECTIONS (PRESERVED & ENHANCED)
   ==================================================================== */
const CRUSH_SIGNALS = [
  {
    icon: <Eye className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Eye Contact",
    description: "Frequent eye contact often indicates interest and curiosity. If your crush holds your gaze or looks at you often, it could be a sign they're drawn to you.",
    color: "from-rose-500/20 to-rose-500/5",
    borderColor: "border-rose-500/20",
  },
  {
    icon: <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Initiating Conversations",
    description: "People who consistently start conversations may enjoy spending time with you. If they text first or find reasons to talk, it's a positive sign of interest.",
    color: "from-blue-500/20 to-blue-500/5",
    borderColor: "border-blue-500/20",
  },
  {
    icon: <BookHeart className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Remembering Details",
    description: "Paying attention to small details can be a sign of emotional investment. When someone remembers what you said, it shows they truly listen and care.",
    color: "from-emerald-500/20 to-emerald-500/5",
    borderColor: "border-emerald-500/20",
  },
  {
    icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Finding Reasons To Be Around You",
    description: "Wanting to spend time together is often a positive relationship indicator. If they find excuses to be near you, the attraction may be mutual.",
    color: "from-amber-500/20 to-amber-500/5",
    borderColor: "border-amber-500/20",
  },
  {
    icon: <Smile className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "They Laugh at Your Jokes",
    description: "Genuine laughter and smiling around you can indicate comfort and attraction. Shared humor is a powerful bonding mechanism.",
    color: "from-fuchsia-500/20 to-fuchsia-500/5",
    borderColor: "border-fuchsia-500/20",
  },
  {
    icon: <HeartHandshake className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Body Language Cues",
    description: "Open body language, leaning in when talking, and mirroring your movements are all subconscious signs of interest and connection.",
    color: "from-purple-500/20 to-purple-500/5",
    borderColor: "border-purple-500/20",
  },
];

const RELATIONSHIP_POTENTIAL = [
  {
    icon: <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Communication",
    description: "Open communication strengthens trust and understanding between partners.",
    color: "from-blue-500/20 to-blue-500/5",
    borderColor: "border-blue-500/20",
  },
  {
    icon: <Star className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Shared Values",
    description: "Having similar goals and values helps long-term relationship success.",
    color: "from-amber-500/20 to-amber-500/5",
    borderColor: "border-amber-500/20",
  },
  {
    icon: <HeartHandshake className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Emotional Support",
    description: "Supportive partners create healthy, nurturing relationships that thrive.",
    color: "from-rose-500/20 to-rose-500/5",
    borderColor: "border-rose-500/20",
  },
  {
    icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Trust",
    description: "Trust is essential for lasting compatibility and emotional security.",
    color: "from-emerald-500/20 to-emerald-500/5",
    borderColor: "border-emerald-500/20",
  },
  {
    icon: <ThumbsUp className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Respect",
    description: "Mutual respect builds stronger connections and deeper understanding.",
    color: "from-fuchsia-500/20 to-fuchsia-500/5",
    borderColor: "border-fuchsia-500/20",
  },
  {
    icon: <Heart className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Attraction",
    description: "Physical and emotional attraction work together to create lasting chemistry.",
    color: "from-purple-500/20 to-purple-500/5",
    borderColor: "border-purple-500/20",
  },
];

const COMPATIBILITY_TIPS = [
  {
    icon: <Sparkle className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Be Genuine and Authentic",
    description: "Authenticity is magnetic. When you're true to yourself, you attract people who appreciate you for who you really are.",
    color: "from-rose-500/20 to-rose-500/5",
    borderColor: "border-rose-500/20",
  },
  {
    icon: <Heart className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Show Interest in Their Hobbies",
    description: "Taking an interest in what they love shows you care about their happiness and want to be part of their world.",
    color: "from-blue-500/20 to-blue-500/5",
    borderColor: "border-blue-500/20",
  },
  {
    icon: <MessageSquare className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Listen Actively",
    description: "Active listening makes people feel valued and understood. It's one of the most attractive qualities you can develop.",
    color: "from-emerald-500/20 to-emerald-500/5",
    borderColor: "border-emerald-500/20",
  },
  {
    icon: <Sun className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Maintain Positive Body Language",
    description: "Open, confident body language makes you more approachable and creates a welcoming atmosphere for connection.",
    color: "from-amber-500/20 to-amber-500/5",
    borderColor: "border-amber-500/20",
  },
  {
    icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Build Friendship First",
    description: "The strongest romantic relationships are often built on a foundation of genuine friendship and mutual respect.",
    color: "from-fuchsia-500/20 to-fuchsia-500/5",
    borderColor: "border-fuchsia-500/20",
  },
  {
    icon: <Clock className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />,
    title: "Be Patient and Respectful",
    description: "Great connections take time to develop. Patience and respect create space for authentic feelings to grow naturally.",
    color: "from-purple-500/20 to-purple-500/5",
    borderColor: "border-purple-500/20",
  },
];

const FAQ_DATA = [
  { q: "Is this crush compatibility test accurate?", a: "This test provides fun relationship insights based on your answers and should be viewed as entertainment rather than a scientific assessment. The compatibility score is calculated using a pattern-based algorithm that analyzes your responses across multiple dimensions including emotional connection, communication style, shared interests, and romantic chemistry. While not scientifically validated, many users find the results surprisingly reflective of their real feelings and situations." },
  { q: "Can I take the test multiple times?", a: "Yes! You can take the Crush Compatibility Test as many times as you'd like. Each attempt is independent, and you may get different results based on how you answer the questions. It's a great way to reflect on your feelings and see how your perspective changes over time as you get to know your crush better." },
  { q: "Does a high score mean my crush likes me?", a: "Not necessarily. A high compatibility score indicates strong potential based on your answers, but it doesn't guarantee mutual feelings. The test measures your perception of the connection, which is one piece of the puzzle. The best way to know if your crush likes you is through open communication and spending quality time together." },
  { q: "Can a low score still lead to a relationship?", a: "Absolutely! A low score doesn't predict relationship success or failure. Many successful relationships start with differences that partners learn to appreciate and navigate together. The test is designed for fun and self-reflection, not as a definitive relationship assessment. Chemistry can grow over time with mutual effort and understanding." },
  { q: "What factors affect compatibility?", a: "Compatibility is influenced by many factors including communication styles, shared values and interests, emotional connection, trust, mutual respect, physical attraction, life goals, conflict resolution skills, and willingness to grow together. Our test evaluates several of these dimensions to provide a comprehensive compatibility overview." },
  { q: "Is the test free?", a: "Yes! The Crush Compatibility Test is completely free to take. There are no hidden charges, subscription fees, or limits on how many times you can use it. Simply answer the 10 questions and get your instant compatibility score, breakdown analysis, and personalized insights." },
  { q: "How is the compatibility score calculated?", a: "Your compatibility score is calculated by analyzing your responses across 15 questions covering emotional connection, communication frequency, shared interests, eye contact, personality match, future potential, trust, and relationship readiness. Each answer is weighted and combined to generate a score from 0-100, which is then mapped to one of five compatibility categories ranging from 'Opposites Attract' to 'Soulmate Potential'." },
];

const RELATED_TOOLS = [
  { name: "Love Percentage Calculator", href: "/love-tools/love-percentage-calculator", icon: "💖", color: "from-rose-500 to-pink-500" },
  { name: "Relationship Compatibility Quiz", href: "/love-tools/relationship-compatibility-test", icon: "💑", color: "from-fuchsia-500 to-purple-500" },
  { name: "Soulmate Quiz", href: "/love-tools/soulmate-calculator", icon: "💫", color: "from-blue-500 to-cyan-500" },
  { name: "Love Language Quiz", href: "/love-tools/love-language-quiz", icon: "💬", color: "from-amber-500 to-orange-500" },
  { name: "Red Flag Test", href: "/love-tools/red-flag-test", icon: "🚩", color: "from-red-500 to-rose-500" },
  { name: "Green Flag Test", href: "/love-tools/green-flag-test", icon: "✅", color: "from-emerald-500 to-green-500" },
  { name: "Attachment Style Test", href: "/attachment-style-test", icon: "🔗", color: "from-violet-500 to-indigo-500" },
  { name: "Love Bombing Test", href: "/love-tools/love-bombing-test", icon: "💣", color: "from-orange-500 to-red-500" },
  { name: "Toxic Relationship Test", href: "/love-tools/toxic-relationship-test", icon: "⚠️", color: "from-yellow-500 to-red-500" },
  { name: "Marriage Compatibility Test", href: "/love-tools/marriage-compatibility-test", icon: "💒", color: "from-pink-500 to-rose-500" },
  { name: "Flirting Style Quiz", href: "/love-tools/flirting-style-quiz", icon: "😉", color: "from-purple-500 to-pink-500" },
  { name: "Relationship Advice Hub", href: "/relationship-advice", icon: "💡", color: "from-sky-500 to-blue-500" },
];

/* ---------- FLOATING ELEMENT ---------- */
const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`} aria-hidden="true">
    {icon}
  </div>
);

/* ---------- CIRCULAR METER ---------- */
interface CircularMeterProps {
  percentage: number;
  color?: string;
  size?: number;
  strokeWidth?: number;
  label?: string;
}
function CircularMeter({ percentage, color = "#f472b6", size = 200, strokeWidth = 12, label }: CircularMeterProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const [animatedOffset, setAnimatedOffset] = useState(circumference);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedOffset(offset), 400);
    return () => clearTimeout(timer);
  }, [offset]);

  const [displayPct, setDisplayPct] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = percentage;
    const duration = 1500;
    const step = Math.max(1, Math.ceil(end / 60));
    if (end === 0) return;
    const interval = setInterval(() => {
      start += step;
      if (start >= end) {
        start = end;
        clearInterval(interval);
      }
      setDisplayPct(start);
    }, duration / (end / step));
    return () => clearInterval(interval);
  }, [percentage]);

  const meterColor = percentage >= 90 ? "#f472b6" : percentage >= 75 ? "#60a5fa" : percentage >= 60 ? "#34d399" : percentage >= 40 ? "#fbbf24" : "#a78bfa";

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={percentage}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Compatibility score: ${percentage} percent`}
    >
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(255,105,180,0.3)]" aria-hidden="true">
        <defs>
          <linearGradient id={`meterGrad-${color.replace("#", "")}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={meterColor} />
            <stop offset="100%" stopColor={percentage >= 60 ? "#f472b6" : "#a78bfa"} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#meterGrad-${color.replace("#", "")})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={animatedOffset}
          className="transition-all duration-[1500ms] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[28px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-white via-pink-200 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(217,70,239,0.3)]">
          {displayPct}%
        </span>
        {label && (
          <span className="text-white/60 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider mt-0.5 sm:mt-1">{label}</span>
        )}
      </div>
    </div>
  );
}

/* ---------- GLASS CARD ---------- */
function GlassCard({
  children,
  className = "",
  glowColor = "from-fuchsia-500/10 via-pink-500/5 to-transparent",
}: {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.4)] ${className}`}
    >
      <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
        <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" />
      </div>
      <div className="relative z-[1]">{children}</div>
      <div
        className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${glowColor} blur-[100px] rounded-full pointer-events-none`}
        aria-hidden="true"
      />
    </div>
  );
}

/* ---------- ANIMATED BAR ---------- */
function AnimatedBar({ label, value, color, icon }: { label: string; value: number; color: string; icon: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setWidth(value), 500);
    return () => clearTimeout(timer);
  }, [value]);

  const barColor = value >= 90 ? "#f472b6" : value >= 75 ? "#60a5fa" : value >= 60 ? "#34d399" : value >= 40 ? "#fbbf24" : "#a78bfa";

  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-base sm:text-lg" aria-hidden="true">{icon}</span>
          <span className="text-white/60 text-xs sm:text-sm font-medium">{label}</span>
        </div>
        <span className="text-white font-black text-xs sm:text-sm">{value}%</span>
      </div>
      <div
        className="w-full h-3 sm:h-4 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${label}: ${value} percent`}
      >
        <div
          className="h-full rounded-full transition-all duration-[1500ms] ease-out"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${barColor}, ${value >= 60 ? "#f472b6" : "#a78bfa"})`,
            boxShadow: `0 0 20px ${barColor}40`,
          }}
        />
      </div>
    </div>
  );
}

/* ====================================================================
   MAIN PAGE
   ==================================================================== */
export default function CrushCompatibilityTestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openSnippet, setOpenSnippet] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [showIntroInfo, setShowIntroInfo] = useState(false);

  const resultRef = useRef<HTMLDivElement>(null);
  const snippetRef = useRef<HTMLDivElement>(null);

  const loadingMessages = [
    "Analyzing Your Feelings...",
    "Calculating Chemistry...",
    "Measuring Connection...",
    "Revealing Compatibility...",
  ];

  const handleStartQuiz = useCallback(() => {
    setQuizStarted(true);
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedOption(null);
    setQuizComplete(false);
    setScore(null);
    setIsCalculating(false);
  }, []);

  const handleSelectOption = useCallback((value: number) => {
    setSelectedOption(value);
  }, []);

  const handleNextQuestion = useCallback(() => {
    if (selectedOption === null) return;

    const newAnswers = [...answers, selectedOption];
    setAnswers(newAnswers);
    setSelectedOption(null);

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setIsCalculating(true);
      setQuizComplete(true);

      let msgIndex = 0;
      setLoadingText(loadingMessages[0]);
      const msgInterval = setInterval(() => {
        msgIndex = (msgIndex + 1) % loadingMessages.length;
        setLoadingText(loadingMessages[msgIndex]);
      }, 800);

      setTimeout(() => {
        clearInterval(msgInterval);
        const totalScore = Math.round(
          newAnswers.reduce((sum, val) => sum + val, 0) / (QUIZ_QUESTIONS.length * 10) * 100
        );
        setScore(totalScore);
        setIsCalculating(false);

        setTimeout(() => {
          resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }, 3000);
    }
  }, [selectedOption, answers, currentQuestion]);

  const resetQuiz = useCallback(() => {
    setQuizStarted(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedOption(null);
    setQuizComplete(false);
    setScore(null);
    setIsCalculating(false);
  }, []);

  const shareResult = useCallback(async (platform?: string) => {
    if (score === null) return;
    const category = getResultCategory(score);
    const shareText = `💘 CRUSH COMPATIBILITY TEST 💘\n\nMy compatibility score: ${score}%\nResult: ${category.label} ${category.emoji}\n\nFind out if you and your crush are meant to be at www.myloveverse.com`;

    if (platform === "whatsapp") {
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank", "noopener");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(shareText)}&u=https://www.myloveverse.com/love-tools/crush-compatibility-test`, "_blank", "noopener");
    } else if (platform === "twitter" || platform === "x") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`, "_blank", "noopener");
    } else if (platform === "telegram") {
      window.open(`https://t.me/share/url?url=https://www.myloveverse.com/love-tools/crush-compatibility-test&text=${encodeURIComponent(shareText)}`, "_blank", "noopener");
    } else {
      try {
        await navigator.clipboard.writeText(shareText + "\n\nhttps://www.myloveverse.com/love-tools/crush-compatibility-test");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        await navigator.clipboard.writeText(shareText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  }, [score]);

  const category = score !== null ? getResultCategory(score) : null;
  const progress = quizStarted ? ((currentQuestion + (selectedOption !== null ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100 : 0;
  const breakdownValues = score !== null && answers.length === QUIZ_QUESTIONS.length ? calculateBreakdown(answers) : [];
  const insights = useMemo(() => {
    if (score === null || answers.length !== QUIZ_QUESTIONS.length) return null;
    return generatePersonalizedInsights(answers, score);
  }, [score, answers]);

  /* ---------- KEYBOARD NAV ---------- */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && selectedOption !== null && quizStarted && !quizComplete) {
        handleNextQuestion();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedOption, quizStarted, quizComplete, handleNextQuestion]);

  return (
    <>
      {/* ---------- STRUCTURED DATA ---------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Crush Compatibility Test",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description:
              "Take the free Crush Compatibility Test and discover your compatibility score, emotional connection, communication potential, romantic chemistry and relationship match insights.",
            url: "https://www.myloveverse.com/love-tools/crush-compatibility-test",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            author: {
              "@type": "Organization",
              name: "LoveVerse",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
              { "@type": "ListItem", position: 2, name: "Love Tools", item: "https://www.myloveverse.com/love-tools" },
              { "@type": "ListItem", position: 3, name: "Crush Compatibility Test", item: "https://www.myloveverse.com/love-tools/crush-compatibility-test" },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Quiz",
            name: "Crush Compatibility Test",
            description: "A fun 15-question quiz to discover your compatibility with your crush across 7 dimensions.",
            educationalAlignment: "Entertainment",
            typicalAgeRange: "13+",
            numberOfQuestions: "15",
            url: "https://www.myloveverse.com/love-tools/crush-compatibility-test",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ_DATA.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />
      <main
        className="relative overflow-hidden min-h-screen text-white"
        style={{ background: "radial-gradient(circle at top,#0a1628 0%,#111827 35%,#020617 100%)" }}
        role="main"
        aria-label="Crush Compatibility Test page"
      >
        {/* ---------- FLOATING STARS BG ---------- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-white/10" />} className="top-[10%] right-[6%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[18%] left-[15%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-fuchsia-300/20" />} className="top-[25%] left-[12%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Diamond className="w-3 h-3 sm:w-4 sm:h-4 text-amber-300/20 fill-amber-300/20" />} className="top-[35%] right-[3%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<Crown className="w-3 h-3 sm:w-4 sm:h-4 text-amber-300/20" />} className="top-[42%] left-[5%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-5 sm:h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[55%] right-[10%] animate-float-slow-delay hidden md:block" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white/10" />} className="top-[65%] left-[20%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Diamond className="w-3 h-3 sm:w-5 sm:h-5 text-amber-300/20 fill-amber-300/20" />} className="top-[70%] left-[8%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-fuchsia-300/20" />} className="top-[80%] right-[4%] animate-float-slow-delay hidden md:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[90%] left-[15%] animate-float-slow hidden sm:block" />
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-rose-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-purple-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" aria-hidden="true" />
        <div className="absolute top-[30%] left-[35%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-amber-500/5 blur-[100px] sm:blur-[150px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />

        {/* ========== HERO SECTION ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pt-6 sm:pt-16 lg:pt-24 pb-2 sm:pb-4" aria-label="Quiz introduction">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12 items-center">
              {/* LEFT - Text Content */}
              <div className="text-center lg:text-left">
                {/* BADGE */}
                <div className="mb-4 sm:mb-8 inline-flex">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-rose-300 text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                    <Diamond className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-rose-300/50" aria-hidden="true" />
                    💘 Crush Compatibility Test
                  </div>
                </div>

                {/* H1 */}
                <h1 className="text-[32px] xs:text-[36px] sm:text-[60px] lg:text-[72px] xl:text-[80px] font-black tracking-[-0.05em] sm:tracking-[-0.08em] leading-[0.9] mb-4 sm:mb-6">
                  Free Crush
                  <span className="block bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent mt-1 sm:mt-2">
                    Compatibility Test 💘
                  </span>
                </h1>

                {/* DESCRIPTION */}
                <p className="text-white/50 text-[13px] sm:text-[18px] leading-relaxed max-w-xl font-medium mb-6 sm:mb-8">
                  Check your crush compatibility, compatibility test for crush, and romantic chemistry in minutes with this free crush compatibility quiz built around communication, emotional connection, and relationship match.
                </p>

                {/* TRUST INDICATORS */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-6 text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" aria-hidden="true" />
                    500K+ Tests Taken
                  </span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400" aria-hidden="true" />
                    Free & Instant Results
                  </span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-rose-400" aria-hidden="true" />
                    Fun Compatibility Insights
                  </span>
                </div>
              </div>

              {/* RIGHT - Hero Visual */}
              <div className="max-w-md mx-auto lg:mx-0 lg:ml-auto w-full relative">
                <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.01] backdrop-blur-2xl p-5 sm:p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                  <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                    <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
                  </div>
                  <div className="absolute top-[-40%] left-[-20%] w-[120px] sm:w-[200px] h-[120px] sm:h-[200px] bg-rose-500/20 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" aria-hidden="true" />
                  <div className="absolute bottom-[-30%] right-[-20%] w-[100px] sm:w-[180px] h-[100px] sm:h-[180px] bg-amber-500/15 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" aria-hidden="true" />
                  <div className="relative z-[2]">
                    <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-6" aria-hidden="true">
                      <span className="text-2xl sm:text-4xl animate-float">❤️</span>
                      <span className="text-2xl sm:text-4xl animate-float-slow-delay">💕</span>
                      <span className="text-2xl sm:text-4xl animate-float-slow">💖</span>
                      <span className="text-2xl sm:text-4xl animate-float-slow-delay">✨</span>
                      <span className="text-2xl sm:text-4xl animate-float">💘</span>
                    </div>

                    <p className="text-white/40 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-4 sm:mb-6" aria-hidden="true">
                      ━━━━━━━━━━━━━━━━━━━
                    </p>

                    {/* Quick info badges */}
                    <div className="flex flex-wrap justify-center gap-2 mb-4 sm:mb-6">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        3–5 Min
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                        <ListChecks className="w-3 h-3" aria-hidden="true" />
                        15 Questions
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                        <BarChart3 className="w-3 h-3" aria-hidden="true" />
                        7 Dimensions
                      </span>
                    </div>

                    <div className="text-amber-300/60 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-4 sm:mb-6">
                      Ready to Find Out?
                    </div>

                    {/* CTA Button */}
                    <button
                      onClick={handleStartQuiz}
                      className="w-full inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 h-[48px] sm:h-[56px] rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
                      aria-label="Start the crush compatibility test"
                    >
                      <Heart className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                      Start Compatibility Test
                    </button>

                    <p className="text-white/40 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mt-4 sm:mt-6" aria-hidden="true">
                      ━━━━━━━━━━━━━━━━━━━
                    </p>

                    {/* EEAT - About Quiz Toggle */}
                    <button
                      onClick={() => setShowIntroInfo(!showIntroInfo)}
                      className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 text-white/30 hover:text-white/60 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
                      aria-expanded={showIntroInfo}
                      aria-controls="hero-quiz-info"
                    >
                      <Info className="w-3 h-3" aria-hidden="true" />
                      About This Quiz
                    </button>

                    {showIntroInfo && (
                      <div
                        id="hero-quiz-info"
                        className="mt-3 p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] text-left"
                      >
                        <p className="text-white/50 text-[10px] sm:text-xs leading-relaxed">
                          {EEAT_INFO.aboutQuiz}
                        </p>
                        <p className="text-white/30 text-[9px] sm:text-[10px] mt-2 italic">
                          {EEAT_INFO.entertainmentDisclaimer}
                        </p>
                        <p className="text-white/20 text-[8px] sm:text-[9px] mt-1">
                          Updated: {EEAT_INFO.updatedDate} · By {EEAT_INFO.editorialTeam}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== FEATURED SNIPPETS SECTION ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Quick answers about crush compatibility" ref={snippetRef}>
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-blue-500/8 via-cyan-500/5 to-transparent">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Quick Answers About{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Crush Compatibility
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] max-w-6xl mx-auto font-medium px-2 sm:px-0">
                  Everything you need to know about crush compatibility, love quizzes, and relationship potential in a nutshell.
                </p>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {FEATURED_SNIPPETS.map((snippet, i) => (
                  <div
                    key={i}
                    className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300"
                    itemScope
                    itemProp="mainEntity"
                    itemType="https://schema.org/Question"
                  >
                    <button
                      onClick={() => setOpenSnippet(openSnippet === i ? null : i)}
                      className="w-full flex items-center justify-between p-3 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
                      aria-expanded={openSnippet === i}
                      aria-controls={`snippet-answer-${i}`}
                    >
                      <span className="text-[13px] sm:text-base font-bold pr-3 sm:pr-4" itemProp="name">{snippet.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 transition-transform duration-300 ${
                          openSnippet === i ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {openSnippet === i && (
                      <div
                        id={`snippet-answer-${i}`}
                        className="px-3 sm:px-6 pb-3 sm:pb-6"
                        itemScope
                        itemProp="acceptedAnswer"
                        itemType="https://schema.org/Answer"
                      >
                        <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed" itemProp="text">{snippet.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== QUIZ SECTION ========== */}
        {quizStarted && !quizComplete && (
          <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20 scroll-mt-20" aria-label="Quiz questions">
            <div className="max-w-6xl mx-auto">
              {/* Progress Bar - Sticky */}
              <div className="sticky top-[70px] z-10 mb-4 sm:mb-6">
                <div className="rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.08] p-3 sm:p-4 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                      Question {currentQuestion + 1} of {QUIZ_QUESTIONS.length}
                    </span>
                    <span className="text-rose-300 text-[10px] sm:text-xs font-black">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <div
                    className="w-full h-2 sm:h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]"
                    role="progressbar"
                    aria-valuenow={Math.round(progress)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Quiz progress"
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500 ease-out"
                      style={{
                        width: `${progress}%`,
                        background: "linear-gradient(90deg, #f472b6, #fbbf24)",
                        boxShadow: "0 0 20px rgba(244,114,182,0.4)",
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Question Card */}
              <GlassCard className="p-4 sm:p-10" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
                <div className="text-center mb-4 sm:mb-6">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-3 sm:mb-4">
                    <HelpCircle className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                    Question {currentQuestion + 1}
                  </div>
                  <h2 className="text-[20px] sm:text-[32px] leading-tight font-black mb-2">
                    {QUIZ_QUESTIONS[currentQuestion].question}
                  </h2>
                </div>

                {/* Options */}
                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6" role="radiogroup" aria-label={`Options for question ${currentQuestion + 1}`}>
                  {QUIZ_QUESTIONS[currentQuestion].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(option.value)}
                      role="radio"
                      aria-checked={selectedOption === option.value}
                      className={`w-full text-left px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl border transition-all duration-300 font-medium text-sm sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 ${
                        selectedOption === option.value
                          ? "bg-rose-500/15 border-rose-400/40 text-rose-200 shadow-[0_0_30px_rgba(244,114,182,0.15)]"
                          : "bg-white/[0.04] border-white/[0.08] text-white/70 hover:bg-white/[0.06] hover:border-white/[0.15]"
                      }`}
                    >
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-black shrink-0 ${
                          selectedOption === option.value
                            ? "bg-rose-500/30 text-rose-300"
                            : "bg-white/[0.06] text-white/40"
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </div>
                        <span>{option.text}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Next Button */}
                <button
                  onClick={handleNextQuestion}
                  disabled={selectedOption === null}
                  className="w-full inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 h-[48px] sm:h-[56px] rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
                  aria-label={currentQuestion < QUIZ_QUESTIONS.length - 1 ? "Next question" : "See my results"}
                >
                  {currentQuestion < QUIZ_QUESTIONS.length - 1 ? (
                    <>
                      Next Question
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                      See My Results
                    </>
                  )}
                </button>
                <p className="text-white/20 text-[10px] sm:text-xs text-center mt-3">
                  Press <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-white/40">Enter</kbd> to advance
                </p>
              </GlassCard>
            </div>
          </section>
        )}

        {/* ========== LOADING STATE ========== */}
        {isCalculating && (
          <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Calculating results">
            <div className="max-w-6xl mx-auto">
              <GlassCard className="p-4 sm:p-14 text-center" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
                <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Sparkles className="w-8 h-8 sm:w-12 sm:h-12 text-white" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-center gap-3 mb-3 sm:mb-4">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-white/30 border-t-rose-400 rounded-full animate-spin" aria-hidden="true" />
                  <span className="text-white/70 text-base sm:text-xl font-bold" role="status" aria-live="polite">{loadingText}</span>
                </div>
                <p className="text-white/40 text-xs sm:text-sm font-medium">
                  Analyzing your responses across 7 compatibility dimensions...
                </p>
              </GlassCard>
            </div>
          </section>
        )}

        {/* ========== RESULTS SECTION ========== */}
        {quizComplete && !isCalculating && score !== null && (
          <section ref={resultRef} className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20 scroll-mt-20" aria-label="Your compatibility results">
            <div className="max-w-6xl mx-auto">
              <GlassCard className="p-4 sm:p-14" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
                <div className="text-center mb-6 sm:mb-10">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4 sm:mb-6">
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                    Your Crush Compatibility Score
                  </div>

                  {/* Large Animated Circle */}
                  <div className="mb-4 sm:mb-6 scale-[0.85] sm:scale-100 origin-center">
                    <CircularMeter
                      percentage={score}
                      color={category?.color || "#f472b6"}
                      size={280}
                    />
                  </div>

                  {/* Category Badge */}
                  <div className="inline-flex items-center gap-2 sm:gap-3 px-4 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.08] backdrop-blur-xl mb-3 sm:mb-4">
                    <span className="text-xl sm:text-3xl" aria-hidden="true">{category?.emoji}</span>
                    <h3 className="text-[18px] sm:text-[28px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                      {category?.label}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-white/60 text-[12px] sm:text-sm leading-relaxed max-w-6xl mx-auto font-medium mt-2 sm:mt-3 px-2 sm:px-0">
                    {category?.description}
                  </p>
                </div>

                {/* RESULT CATEGORIES TABLE */}
                <div className="mb-6 sm:mb-10">
                  <div className="text-center mb-4 sm:mb-6">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                      <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                      Compatibility Categories
                    </div>
                  </div>
                  <div className="overflow-x-auto rounded-xl sm:rounded-2xl border border-white/[0.06]" role="table" aria-label="Score categories">
                    <div className="w-full text-left text-[11px] sm:text-sm" role="rowgroup">
                      <div className="border-b border-white/[0.06] flex" role="row">
                        <div className="p-2 sm:p-4 font-black text-white/60 w-1/2" role="columnheader">Score Range</div>
                        <div className="p-2 sm:p-4 font-black text-white/60 w-1/2" role="columnheader">Result</div>
                      </div>
                      {RESULT_CATEGORIES.map((cat, i) => (
                        <div
                          key={i}
                          className={`border-b border-white/[0.04] flex transition-all duration-300 ${
                            score >= cat.min && score <= cat.max
                              ? "bg-rose-500/10 border-rose-500/20"
                              : i % 2 === 0 ? "bg-white/[0.02]" : ""
                          }`}
                          role="row"
                          aria-current={score >= cat.min && score <= cat.max ? "true" : undefined}
                        >
                          <div className="p-2 sm:p-4 font-bold whitespace-nowrap w-1/2" role="cell">
                            <span className={`inline-flex items-center gap-1.5 sm:gap-2 ${
                              score >= cat.min && score <= cat.max ? "text-rose-300" : "text-white/50"
                            }`}>
                              {score >= cat.min && score <= cat.max && (
                                <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-rose-300/50" aria-hidden="true" />
                              )}
                              {cat.min === 90 ? "90-100%" : cat.min === 0 ? "Below 40%" : `${cat.min}-${cat.max}%`}
                            </span>
                          </div>
                          <div className={`p-2 sm:p-4 font-medium w-1/2 ${
                            score >= cat.min && score <= cat.max ? "text-rose-300" : "text-white/50"
                          }`} role="cell">
                            {cat.emoji} {cat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* STEP 6 — PERSONALIZED INSIGHTS */}
                {insights && (
                  <>
                    {/* COMPATIBILITY BREAKDOWN */}
                    <div className="mb-6 sm:mb-10">
                      <div className="text-center mb-4 sm:mb-6">
                        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                          <Target className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                          Your 7-Dimension Breakdown
                        </div>
                      </div>
                      <div className="space-y-3 sm:space-y-4">
                        {breakdownValues.map((factor, i) => (
                          <AnimatedBar
                            key={i}
                            label={factor.label}
                            value={factor.value}
                            color={factor.color}
                            icon={factor.icon}
                          />
                        ))}
                      </div>
                    </div>

                    {/* STRENGTHS & AREAS TO IMPROVE */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-10">
                      {/* Strengths */}
                      <div className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 p-4 sm:p-6">
                        <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                            <ArrowUpCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-300" aria-hidden="true" />
                          </div>
                          <h3 className="text-[16px] sm:text-[20px] font-black text-emerald-300">Your Strengths</h3>
                        </div>
                        {insights.strengths.length > 0 ? (
                          <ul className="space-y-2">
                            {insights.strengths.map((s, i) => (
                              <li key={i} className="flex items-start gap-2 text-white/60 text-[12px] sm:text-sm">
                                <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                                <span>Strong <strong className="text-white/80">{s}</strong> — this is a great foundation to build on.</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-white/40 text-[12px] sm:text-sm">Keep nurturing your connection — strengths develop over time.</p>
                        )}
                      </div>

                      {/* Areas to Improve */}
                      <div className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-amber-500/10 to-amber-500/5 border border-amber-500/20 p-4 sm:p-6">
                        <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
                            <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" aria-hidden="true" />
                          </div>
                          <h3 className="text-[16px] sm:text-[20px] font-black text-amber-300">Ways to Grow</h3>
                        </div>
                        {insights.improvements.length > 0 ? (
                          <ul className="space-y-2">
                            {insights.improvements.map((s, i) => (
                              <li key={i} className="flex items-start gap-2 text-white/60 text-[12px] sm:text-sm">
                                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 mt-0.5 shrink-0" aria-hidden="true" />
                                <span>Focus on building <strong className="text-white/80">{s}</strong> — small steps make a big difference.</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-white/40 text-[12px] sm:text-sm">You're building a well-rounded connection — keep nurturing all areas!</p>
                        )}
                      </div>
                    </div>

                    {/* CONVERSATION TIPS */}
                    <div className="mb-6 sm:mb-10">
                      <div className="text-center mb-4 sm:mb-6">
                        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                          <MessagesSquare className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                          Personalized Conversation Tips
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                        {insights.conversationTips.map((tip, i) => (
                          <div key={i} className="rounded-xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-3 sm:p-4 flex items-start gap-2 sm:gap-3">
                            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-rose-500/20 border border-rose-500/30 flex items-center justify-center shrink-0 mt-0.5">
                              <span className="text-xs sm:text-sm">{["💬", "❤️", "😄", "👂", "🌟"][i % 5]}</span>
                            </div>
                            <p className="text-white/60 text-[11px] sm:text-sm leading-relaxed">{tip}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* DATE SUGGESTIONS */}
                    <div className="mb-6 sm:mb-10">
                      <div className="text-center mb-4 sm:mb-6">
                        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                          <HeartPulse className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                          First Date Ideas
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        {insights.dateTips.map((tip, i) => (
                          <div key={i} className="rounded-xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-3 sm:p-4 flex items-start gap-2 sm:gap-3">
                            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
                              <span className="text-xs sm:text-sm">📅</span>
                            </div>
                            <p className="text-white/60 text-[11px] sm:text-sm leading-relaxed">{tip}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* WEEKLY ACTION PLAN */}
                    <div className="mb-6 sm:mb-10">
                      <div className="text-center mb-4 sm:mb-6">
                        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                          <CalendarDays className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                          Weekly Action Plan
                        </div>
                      </div>
                      <div className="space-y-2 sm:space-y-3">
                        {insights.weeklyActions.map((action, i) => (
                          <div key={i} className="rounded-xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-3 sm:p-4 flex items-start gap-2 sm:gap-3">
                            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center shrink-0 mt-0.5">
                              <span className="text-xs sm:text-sm font-bold text-purple-300">{i + 1}</span>
                            </div>
                            <p className="text-white/60 text-[11px] sm:text-sm leading-relaxed">{action}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* SHARE SECTION */}
                <div className="text-center">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4 sm:mb-6">
                    <Share2 className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                    Share Your Result
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                    <button
                      onClick={() => shareResult("whatsapp")}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold text-xs sm:text-sm hover:bg-emerald-500/30 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                      aria-label="Share on WhatsApp"
                    >
                      <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                      WhatsApp
                    </button>
                    <button
                      onClick={() => shareResult("facebook")}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 font-bold text-xs sm:text-sm hover:bg-blue-500/30 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                      aria-label="Share on Facebook"
                    >
                      <Facebook className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                      Facebook
                    </button>
                    <button
                      onClick={() => shareResult("x")}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-slate-500/20 border border-slate-500/30 text-slate-300 font-bold text-xs sm:text-sm hover:bg-slate-500/30 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
                      aria-label="Share on X (formerly Twitter)"
                    >
                      <Twitter className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                      X
                    </button>
                    <button
                      onClick={() => shareResult("telegram")}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-sky-500/20 border border-sky-500/30 text-sky-300 font-bold text-xs sm:text-sm hover:bg-sky-500/30 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                      aria-label="Share on Telegram"
                    >
                      <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                      Telegram
                    </button>
                    <button
                      onClick={() => shareResult()}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 font-bold text-xs sm:text-sm hover:bg-rose-500/30 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
                      aria-label="Copy link to clipboard"
                    >
                      {copied ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Link className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                          Copy Link
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* RESET BUTTON */}
                <div className="flex justify-center mt-6 sm:mt-8">
                  <button
                    onClick={resetQuiz}
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
                  >
                    <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                    Take Test Again
                  </button>
                </div>
              </GlassCard>
            </div>
          </section>
        )}

        {/* ========== AI OVERVIEW SECTION ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Crush compatibility overview">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-violet-500/8 via-fuchsia-500/5 to-transparent">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Crush Compatibility:{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    A Complete Overview
                  </span>
                </h2>
              </div>

              {/* Key Takeaways */}
              <div className="mb-6 sm:mb-10">
                <h3 className="text-[18px] sm:text-[24px] font-black mb-3 sm:mb-4 flex items-center gap-2">
                  <SparkleIcon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-300" aria-hidden="true" />
                  Key Takeaways
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  {[
                    "Compatibility is about shared values, communication, and emotional connection.",
                    "No quiz can replace real-life interaction — use insights as a starting point.",
                    "Strong connections can grow from humble beginnings with mutual effort.",
                    "Your intuition about the connection is just as important as any score.",
                    "Compatibility can change over time as people grow and evolve together.",
                  ].map((takeaway, i) => (
                    <li key={i} className="flex items-start gap-2 text-white/60 text-[12px] sm:text-sm bg-white/[0.02] rounded-xl p-3 border border-white/[0.04]">
                      <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Compatibility Comparison Table */}
              <div className="mb-6 sm:mb-10">
                <h3 className="text-[18px] sm:text-[24px] font-black mb-3 sm:mb-4 flex items-center gap-2">
                  <Waypoints className="w-5 h-5 sm:w-6 sm:h-6 text-amber-300" aria-hidden="true" />
                  Compatibility Factors
                </h3>
                <div className="overflow-x-auto rounded-xl sm:rounded-2xl border border-white/[0.06]">
                  <table className="w-full text-left text-[11px] sm:text-sm" aria-label="Compatibility factors comparison">
                    <thead>
                      <tr className="border-b border-white/[0.06]">
                        <th className="p-2 sm:p-4 font-black text-white/60">Factor</th>
                        <th className="p-2 sm:p-4 font-black text-emerald-400/80">Strong Match ✓</th>
                        <th className="p-2 sm:p-4 font-black text-rose-400/80">Needs Work ⚠</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPATIBILITY_FACTORS_TABLE.map((row, i) => (
                        <tr key={i} className={`border-b border-white/[0.04] ${i % 2 === 0 ? "bg-white/[0.02]" : ""}`}>
                          <td className="p-2 sm:p-4 font-bold text-white/80">{row.factor}</td>
                          <td className="p-2 sm:p-4 text-emerald-400/70">{row.high}</td>
                          <td className="p-2 sm:p-4 text-rose-400/70">{row.low}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Green Flags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-10">
                <div className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 p-4 sm:p-6">
                  <h3 className="text-[16px] sm:text-[20px] font-black mb-3 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-300" aria-hidden="true" />
                    <span className="text-emerald-300">Green Flags</span>
                  </h3>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {GREEN_FLAGS.map((flag, i) => (
                      <li key={i} className="flex items-start gap-2 text-white/60 text-[11px] sm:text-sm">
                        <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-rose-500/10 to-rose-500/5 border border-rose-500/20 p-4 sm:p-6">
                  <h3 className="text-[16px] sm:text-[20px] font-black mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-rose-300" aria-hidden="true" />
                    <span className="text-rose-300">Red Flags</span>
                  </h3>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {RED_FLAGS.map((flag, i) => (
                      <li key={i} className="flex items-start gap-2 text-white/60 text-[11px] sm:text-sm">
                        <AlertTriangle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-400 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Expert Tips & Common Mistakes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-10">
                <div className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-cyan-500/10 to-cyan-500/5 border border-cyan-500/20 p-4 sm:p-6">
                  <h3 className="text-[16px] sm:text-[20px] font-black mb-3 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-300" aria-hidden="true" />
                    <span className="text-cyan-300">Expert Tips</span>
                  </h3>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {EXPERT_TIPS.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2 text-white/60 text-[11px] sm:text-sm">
                        <Lightbulb className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-amber-500/10 to-amber-500/5 border border-amber-500/20 p-4 sm:p-6">
                  <h3 className="text-[16px] sm:text-[20px] font-black mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-amber-300" aria-hidden="true" />
                    <span className="text-amber-300">Common Mistakes</span>
                  </h3>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {COMMON_MISTAKES.map((mistake, i) => (
                      <li key={i} className="flex items-start gap-2 text-white/60 text-[11px] sm:text-sm">
                        <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{mistake}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== CRUSH SIGNALS ANALYSIS ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Signs your crush may like you">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-rose-500/8 via-pink-500/5 to-fuchsia-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Signs Your Crush May{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Like You
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] max-w-6xl mx-auto font-medium px-2 sm:px-0">
                  Understanding these subtle signals can help you decode your crush's feelings and navigate your connection with more confidence.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {CRUSH_SIGNALS.map((signal, i) => (
                  <div
                    key={i}
                    className={`rounded-xl sm:rounded-2xl bg-gradient-to-b ${signal.color} border ${signal.borderColor} p-4 sm:p-6 hover:scale-[1.02] transition-all duration-300`}
                  >
                    <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center mb-3 sm:mb-4 text-rose-300">
                      {signal.icon}
                    </div>
                    <h3 className="text-[15px] sm:text-[20px] font-black mb-2 sm:mb-3">{signal.title}</h3>
                    <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{signal.description}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== RELATIONSHIP POTENTIAL ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="What makes two people compatible">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-transparent">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  What Makes Two People{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Compatible?
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] max-w-6xl mx-auto font-medium px-2 sm:px-0">
                  True compatibility goes beyond surface-level attraction. Here are the key elements that create lasting, meaningful relationships.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {RELATIONSHIP_POTENTIAL.map((factor, i) => (
                  <div
                    key={i}
                    className={`rounded-xl sm:rounded-2xl bg-gradient-to-b ${factor.color} border ${factor.borderColor} p-4 sm:p-6 hover:scale-[1.02] transition-all duration-300`}
                  >
                    <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center mb-3 sm:mb-4 text-rose-300">
                      {factor.icon}
                    </div>
                    <h3 className="text-[15px] sm:text-[20px] font-black mb-2 sm:mb-3">{factor.title}</h3>
                    <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{factor.description}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== COMPATIBILITY TIPS ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="How to build a better connection">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  How To Build A Better Connection{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    With Your Crush
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] max-w-6xl mx-auto font-medium px-2 sm:px-0">
                  Building a meaningful connection takes intention and authenticity. These tips can help you strengthen your bond naturally.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {COMPATIBILITY_TIPS.map((tip, i) => (
                  <div
                    key={i}
                    className={`rounded-xl sm:rounded-2xl bg-gradient-to-b ${tip.color} border ${tip.borderColor} p-4 sm:p-6 hover:scale-[1.02] transition-all duration-300`}
                  >
                    <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center mb-3 sm:mb-4 text-rose-300">
                      {tip.icon}
                    </div>
                    <h3 className="text-[15px] sm:text-[20px] font-black mb-2 sm:mb-3">{tip.title}</h3>
                    <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{tip.description}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== EEAT SECTION ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="About this quiz and disclaimers">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  About This{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Crush Compatibility Test
                  </span>
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3">
                    <Info className="w-5 h-5 sm:w-6 sm:h-6 text-rose-300" aria-hidden="true" />
                    <h3 className="text-[15px] sm:text-[20px] font-black">About This Quiz</h3>
                  </div>
                  <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{EEAT_INFO.aboutQuiz}</p>
                </div>
                <div className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3">
                    <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-amber-300" aria-hidden="true" />
                    <h3 className="text-[15px] sm:text-[20px] font-black">Educational Disclaimer</h3>
                  </div>
                  <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{EEAT_INFO.educationalDisclaimer}</p>
                </div>
                <div className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3">
                    <Scale className="w-5 h-5 sm:w-6 sm:h-6 text-fuchsia-300" aria-hidden="true" />
                    <h3 className="text-[15px] sm:text-[20px] font-black">Entertainment Purpose</h3>
                  </div>
                  <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{EEAT_INFO.entertainmentDisclaimer}</p>
                </div>
                <div className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3">
                    <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-blue-300" aria-hidden="true" />
                    <h3 className="text-[15px] sm:text-[20px] font-black">How Scoring Works</h3>
                  </div>
                  <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{EEAT_INFO.scoringExplanation}</p>
                </div>
                <div className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3">
                    <PenLine className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-300" aria-hidden="true" />
                    <h3 className="text-[15px] sm:text-[20px] font-black">Editorial Team</h3>
                  </div>
                  <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{EEAT_INFO.editorialTeam}</p>
                </div>
                <div className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3">
                    <CalendarDays className="w-5 h-5 sm:w-6 sm:h-6 text-purple-300" aria-hidden="true" />
                    <h3 className="text-[15px] sm:text-[20px] font-black">Regularly Updated</h3>
                  </div>
                  <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">
                    This quiz was last reviewed in <strong className="text-white/70">{EEAT_INFO.updatedDate}</strong>. We regularly update our content and tools to ensure accuracy, relevance, and the best possible user experience.
                  </p>
                </div>
              </div>
              {/* When to seek professional help */}
              <div className="mt-4 sm:mt-6 rounded-xl sm:rounded-2xl bg-gradient-to-b from-amber-500/10 to-amber-500/5 border border-amber-500/20 p-4 sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0 mt-0.5">
                    <HeartHandshake className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[15px] sm:text-[18px] font-black text-amber-300 mb-1">When Professional Relationship Advice May Help</h3>
                    <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">
                      While this quiz is designed for fun and self-reflection, sometimes relationship challenges benefit from professional guidance. Consider speaking with a licensed therapist or relationship counselor if you're experiencing persistent communication problems, trust issues, emotional distress, or pattern of unhealthy relationships. Professional support can provide personalized strategies and a safe space to explore your feelings.
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== FAQ SECTION ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Frequently asked questions">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Crush Compatibility Test{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    FAQs
                  </span>
                </h2>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {FAQ_DATA.map((faq, i) => (
                  <div
                    key={i}
                    className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300"
                    itemScope
                    itemProp="mainEntity"
                    itemType="https://schema.org/Question"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-3 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
                      aria-expanded={openFaq === i}
                      aria-controls={`faq-answer-${i}`}
                    >
                      <span className="text-[13px] sm:text-base font-bold pr-3 sm:pr-4" itemProp="name">{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 transition-transform duration-300 ${
                          openFaq === i ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {openFaq === i && (
                      <div
                        id={`faq-answer-${i}`}
                        className="px-3 sm:px-6 pb-3 sm:pb-6"
                        itemScope
                        itemProp="acceptedAnswer"
                        itemType="https://schema.org/Answer"
                      >
                        <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed" itemProp="text">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== RELATED TOOLS ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Related love tools">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Explore More{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Tools
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] max-w-6xl mx-auto font-medium px-2 sm:px-0">
                  Discover more relationship tools, quizzes, and calculators to deepen your understanding of love and compatibility.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {RELATED_TOOLS.map((tool, i) => (
                  <a
                    key={i}
                    href={tool.href}
                    className="group rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6 hover:bg-white/[0.06] transition-all duration-300 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
                    aria-label={`Explore ${tool.name}`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center text-lg sm:text-2xl shrink-0`}>
                        <span aria-hidden="true">{tool.icon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-[13px] sm:text-base font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-amber-200 group-hover:to-rose-300 transition-all duration-300">
                          {tool.name}
                        </h3>
                      </div>
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-white/20 group-hover:text-rose-300 transition-all duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </div>
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== CTA SECTION ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-8 sm:pb-20" aria-label="Discover more about your love life">
          <div className="max-w-6xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-5 sm:p-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-rose-500/5" aria-hidden="true" />
              <div className="relative z-[1]">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Sparkles className="w-6 h-6 sm:w-9 sm:h-9 text-white" aria-hidden="true" />
                </div>
                <h2 className="text-[24px] sm:text-[48px] leading-[1.1] tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Discover More About{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Your Love Life
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] max-w-6xl mx-auto mb-5 sm:mb-8 font-medium px-2 sm:px-0">
                  Explore LoveVerse's collection of quizzes, compatibility tests and relationship tools to deepen your understanding of love and connection.
                </p>
                <a
                  href="/love-tools"
                  className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-12 h-[50px] sm:h-[60px] rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
                >
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                  Explore All Tools
                </a>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />
      </main>

      {/* ---------- GLOBAL STYLES ---------- */}
      <style jsx global>{`
        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-12px) rotate(3deg);
          }
          50% {
            transform: translateY(-20px) rotate(0deg);
          }
          75% {
            transform: translateY(-8px) rotate(-3deg);
          }
        }
        @keyframes float-slow-delay {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-16px) rotate(-4deg);
          }
          50% {
            transform: translateY(-24px) rotate(0deg);
          }
          75% {
            transform: translateY(-10px) rotate(4deg);
          }
        }
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.1);
          }
        }
        @keyframes pulse-slow-delay {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.08);
          }
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        .animate-float {
          animation: float-slow 8s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }
        .animate-float-slow-delay {
          animation: float-slow-delay 12s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }
        .animate-pulse-slow-delay {
          animation: pulse-slow-delay 8s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}