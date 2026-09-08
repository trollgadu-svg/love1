"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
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
  ShieldAlert,
  Ban,
  Flag,
  TriangleAlert,
  Frown,
  Smile,
  Lightbulb,
  Swords,
  HeartHandshake,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

const CATEGORIES = [
  { id: "communication", label: "Communication", color: "#60a5fa", icon: "💬" },
  { id: "respect", label: "Respect", color: "#d946ef", icon: "✨" },
  { id: "trust", label: "Trust", color: "#34d399", icon: "🔒" },
  { id: "control", label: "Control", color: "#f87171", icon: "⚠️" },
  { id: "emotionalHealth", label: "Emotional Health", color: "#f472b6", icon: "💖" },
  { id: "independence", label: "Independence", color: "#fbbf24", icon: "🌟" },
  { id: "conflictResolution", label: "Conflict Resolution", color: "#a78bfa", icon: "🤝" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

const OPTIONS = [
  { text: "Always", score: 5 },
  { text: "Usually", score: 4 },
  { text: "Sometimes", score: 3 },
  { text: "Rarely", score: 2 },
  { text: "Never", score: 1 },
];

const REVERSE_OPTIONS = [
  { text: "Never", score: 5 },
  { text: "Rarely", score: 4 },
  { text: "Sometimes", score: 3 },
  { text: "Often", score: 2 },
  { text: "Always", score: 1 },
];

interface Question {
  id: number;
  category: CategoryId;
  text: string;
  isToxicFlag: boolean;
  options: { text: string; score: number }[];
}

const QUESTIONS: Question[] = [
  { id: 1, category: "communication", text: "Can you express concerns without fear?", isToxicFlag: false, options: OPTIONS },
  { id: 2, category: "communication", text: "Does your partner listen respectfully?", isToxicFlag: false, options: OPTIONS },
  { id: 3, category: "communication", text: "Do you feel heard during important conversations?", isToxicFlag: false, options: OPTIONS },
  { id: 4, category: "communication", text: "Are you afraid to bring up certain topics?", isToxicFlag: true, options: REVERSE_OPTIONS },
  { id: 5, category: "respect", text: "Do you feel respected during disagreements?", isToxicFlag: false, options: OPTIONS },
  { id: 6, category: "respect", text: "Has your partner insulted or belittled you?", isToxicFlag: true, options: REVERSE_OPTIONS },
  { id: 7, category: "respect", text: "Do you feel valued and appreciated?", isToxicFlag: false, options: OPTIONS },
  { id: 8, category: "respect", text: "Does your partner respect your opinions even when they disagree?", isToxicFlag: false, options: OPTIONS },
  { id: 9, category: "trust", text: "Do you trust each other?", isToxicFlag: false, options: [{ text: "Completely", score: 5 }, { text: "Mostly", score: 4 }, { text: "Somewhat", score: 3 }, { text: "Barely", score: 2 }, { text: "Not at all", score: 1 }] },
  { id: 10, category: "trust", text: "Does your partner frequently accuse you without reason?", isToxicFlag: true, options: REVERSE_OPTIONS },
  { id: 11, category: "trust", text: "Do you feel the need to check your partner's activities?", isToxicFlag: true, options: REVERSE_OPTIONS },
  { id: 12, category: "trust", text: "Has your partner been honest about important matters?", isToxicFlag: false, options: [{ text: "Completely honest", score: 5 }, { text: "Mostly honest", score: 4 }, { text: "Somewhat honest", score: 3 }, { text: "Not very honest", score: 2 }, { text: "Deceitful", score: 1 }] },
  { id: 13, category: "control", text: "Does your partner try to control who you talk to?", isToxicFlag: true, options: REVERSE_OPTIONS },
  { id: 14, category: "control", text: "Does your partner monitor your phone or social media?", isToxicFlag: true, options: REVERSE_OPTIONS },
  { id: 15, category: "control", text: "Do you feel free to make your own decisions?", isToxicFlag: false, options: OPTIONS },
  { id: 16, category: "control", text: "Does your partner guilt-trip you for spending time apart?", isToxicFlag: true, options: REVERSE_OPTIONS },
  { id: 17, category: "emotionalHealth", text: "Do you feel emotionally safe?", isToxicFlag: false, options: OPTIONS },
  { id: 18, category: "emotionalHealth", text: "Do you often feel anxious after interactions?", isToxicFlag: true, options: REVERSE_OPTIONS },
  { id: 19, category: "emotionalHealth", text: "Are your feelings validated and respected?", isToxicFlag: false, options: OPTIONS },
  { id: 20, category: "emotionalHealth", text: "Do you feel drained or exhausted after being with your partner?", isToxicFlag: true, options: REVERSE_OPTIONS },
  { id: 21, category: "independence", text: "Can you maintain friendships outside the relationship?", isToxicFlag: false, options: OPTIONS },
  { id: 22, category: "independence", text: "Do you feel guilty spending time away from your partner?", isToxicFlag: true, options: REVERSE_OPTIONS },
  { id: 23, category: "independence", text: "Does your partner support your personal growth and hobbies?", isToxicFlag: false, options: OPTIONS },
  { id: 24, category: "conflictResolution", text: "How are disagreements handled?", isToxicFlag: false, options: [{ text: "Healthy discussion", score: 5 }, { text: "Need time to cool off", score: 4 }, { text: "Frequent arguments", score: 3 }, { text: "Silent treatment", score: 2 }, { text: "Aggressive behavior", score: 1 }] },
  { id: 25, category: "conflictResolution", text: "Can you resolve conflicts without lasting resentment?", isToxicFlag: false, options: OPTIONS },
];

interface CategoryScores {
  communication: number;
  respect: number;
  trust: number;
  control: number;
  emotionalHealth: number;
  independence: number;
  conflictResolution: number;
}

interface Results {
  totalScore: number;
  percentage: number;
  categoryScores: CategoryScores;
  categoryPercentages: CategoryScores;
  riskLevel: "healthy" | "mostlyHealthy" | "moderate" | "toxicPatterns" | "highToxicity";
  healthySigns: string[];
  warningSigns: string[];
  advice: string[];
}

function calculateResults(answers: Record<number, number>): Results {
  const categoryScores: CategoryScores = { communication: 0, respect: 0, trust: 0, control: 0, emotionalHealth: 0, independence: 0, conflictResolution: 0 };
  const categoryMax: CategoryScores = { communication: 0, respect: 0, trust: 0, control: 0, emotionalHealth: 0, independence: 0, conflictResolution: 0 };

  QUESTIONS.forEach((q) => {
    const answer = answers[q.id];
    if (answer !== undefined) {
      categoryScores[q.category] += answer;
      categoryMax[q.category] += 5;
    }
  });

  const categoryPercentages = {} as CategoryScores;
  let totalScore = 0;
  let totalMax = 0;
  for (const cat of Object.keys(categoryScores) as CategoryId[]) {
    const max = categoryMax[cat];
    categoryPercentages[cat] = max > 0 ? Math.round((categoryScores[cat] / max) * 100) : 0;
    totalScore += categoryScores[cat];
    totalMax += max;
  }

  const percentage = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;
  const riskLevel: Results["riskLevel"] = percentage >= 90 ? "healthy" : percentage >= 75 ? "mostlyHealthy" : percentage >= 60 ? "moderate" : percentage >= 40 ? "toxicPatterns" : "highToxicity";

  const healthySigns: string[] = [];
  if (categoryPercentages.communication >= 80) healthySigns.push("✓ Shared interests");
  if (categoryPercentages.trust >= 80) healthySigns.push("✓ Emotional connection");
  if (categoryPercentages.respect >= 80) healthySigns.push("✓ Mutual effort");
  if (categoryPercentages.emotionalHealth >= 80) healthySigns.push("✓ Desire to improve");
  if (categoryPercentages.independence >= 80) healthySigns.push("✓ Personal freedom");
  if (categoryPercentages.conflictResolution >= 80) healthySigns.push("✓ Healthy communication");
  if (healthySigns.length === 0) {
    if (categoryPercentages.communication >= 60) healthySigns.push("✓ Some openness");
    if (categoryPercentages.respect >= 60) healthySigns.push("✓ Basic respect");
  }

  const warningSigns: string[] = [];
  if (categoryPercentages.communication < 60) warningSigns.push("⚠ Frequent criticism");
  if (categoryPercentages.trust < 60) warningSigns.push("⚠ Difficulty communicating");
  if (categoryPercentages.respect < 60) warningSigns.push("⚠ Boundary issues");
  if (categoryPercentages.control < 60) warningSigns.push("⚠ Emotional pressure");
  if (categoryPercentages.emotionalHealth < 60) warningSigns.push("⚠ Emotional drain");
  if (categoryPercentages.independence < 60) warningSigns.push("⚠ Loss of autonomy");
  if (categoryPercentages.conflictResolution < 60) warningSigns.push("⚠ Unhealthy conflict");

  const advice: string[] = [];
  if (categoryPercentages.communication < 75) advice.push("Focus on open and honest communication.");
  if (categoryPercentages.trust < 75) advice.push("Set healthy boundaries early.");
  if (categoryPercentages.respect < 75) advice.push("Address disrespectful behaviors directly.");
  if (categoryPercentages.control < 75) advice.push("Discuss concerns before they escalate.");
  if (categoryPercentages.emotionalHealth < 75) advice.push("Prioritize emotional safety and well-being.");
  if (categoryPercentages.independence < 75) advice.push("Maintain your individuality and friendships.");
  if (categoryPercentages.conflictResolution < 75) advice.push("Seek support when needed.");
  if (advice.length === 0) advice.push("Continue nurturing your healthy relationship dynamics.");
  if (warningSigns.length > 2) advice.push("Consider professional relationship counseling.");
  if (riskLevel === "highToxicity" || riskLevel === "toxicPatterns") {
    advice.push("Your safety and well-being come first. Reach out to trusted friends, family, or professionals.");
  }

  return { totalScore, percentage, categoryScores, categoryPercentages, riskLevel, healthySigns, warningSigns, advice };
}

const RISK_LABELS: Record<string, { label: string; description: string; subtitle: string }> = {
  healthy: { label: "Healthy Relationship", description: "Your relationship shows positive patterns across all areas. Keep nurturing your connection with mutual respect and care.", subtitle: "Low Risk" },
  mostlyHealthy: { label: "Mostly Healthy", description: "Your relationship is generally healthy with some areas that could benefit from attention and growth.", subtitle: "Low Risk" },
  moderate: { label: "Moderate Concerns", description: "There are notable concerns that need attention. Consider addressing these patterns before they escalate.", subtitle: "Moderate Risk" },
  toxicPatterns: { label: "Toxic Patterns Present", description: "Several unhealthy patterns are present in your relationship. Professional support may be beneficial to address these issues.", subtitle: "High Risk" },
  highToxicity: { label: "High Toxicity Risk", description: "Significant toxic patterns are present. Your safety and well-being should be the top priority. Please seek help and support.", subtitle: "Severe Risk" },
};

const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`}>{icon}</div>
);

interface CircularMeterProps {
  percentage: number;
  color?: string;
  size?: number;
  strokeWidth?: number;
  label?: string;
}
function CircularMeter({ percentage, color = "#f87171", size = 200, strokeWidth = 12, label }: CircularMeterProps) {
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
    const interval = setInterval(() => {
      start += step;
      if (start >= end) { start = end; clearInterval(interval); }
      setDisplayPct(start);
    }, duration / (end / step));
    return () => clearInterval(interval);
  }, [percentage]);

  const meterColor = percentage >= 90 ? "#34d399" : percentage >= 75 ? "#10b981" : percentage >= 60 ? "#fbbf24" : percentage >= 40 ? "#f97316" : "#f87171";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(255,105,180,0.3)]">
        <defs>
          <linearGradient id={`trMeterGrad-${color.replace("#", "")}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={meterColor} />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={`url(#trMeterGrad-${color.replace("#", "")})`} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={animatedOffset} className="transition-all duration-[1500ms] ease-out" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[36px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-white via-pink-200 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(217,70,239,0.3)]">
          {displayPct}%
        </span>
        {label && <span className="text-white/60 text-[10px] font-bold uppercase tracking-wider mt-1">{label}</span>}
      </div>
    </div>
  );
}

function GlassCard({ children, className = "", glowColor = "from-fuchsia-500/10 via-pink-500/5 to-transparent" }: { children: ReactNode; className?: string; glowColor?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.4)] ${className}`}>
      <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
        <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" />
      </div>
      <div className="relative z-[1]">{children}</div>
      <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${glowColor} blur-[100px] rounded-full pointer-events-none`} />
    </div>
  );
}

function AnimatedBar({ label, value, color, icon }: { label: string; value: number; color: string; icon: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setWidth(value), 500);
    return () => clearTimeout(timer);
  }, [value]);

  const barColor = value >= 90 ? "#34d399" : value >= 75 ? "#10b981" : value >= 60 ? "#fbbf24" : value >= 40 ? "#f97316" : "#f87171";

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <span className="text-white/60 text-sm font-medium">{label}</span>
        </div>
        <span className="text-white font-black text-sm">{value}%</span>
      </div>
      <div className="w-full h-4 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
        <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{ width: `${width}%`, background: `linear-gradient(90deg, ${barColor}, ${value >= 60 ? "#34d399" : "#fbbf24"})`, boxShadow: `0 0 20px ${barColor}40` }} />
      </div>
    </div>
  );
}

const FAQ_DATA = [
  { q: "What is a toxic relationship?", a: "A toxic relationship involves persistent unhealthy patterns causing emotional distress, reduced self-esteem, and power imbalance. Common signs: constant criticism, control, manipulation, lack of support, dishonesty, and feeling drained after interactions." },
  { q: "How do I know if my relationship is toxic?", a: "You may be in a toxic relationship if you frequently feel anxious, drained, or unhappy. Signs include walking on eggshells, losing your sense of self, feeling controlled, constant criticism, and feeling your needs don't matter." },
  { q: "Can toxic relationships become healthy?", a: "Only if both partners recognize problems, take responsibility, commit to change, and seek professional help. However, if abuse is present, leaving is usually safest. Real change requires consistent effort, not promises." },
  { q: "What is gaslighting?", a: "Gaslighting is psychological manipulation where someone makes you question your reality, memory, or perceptions. A gaslighter denies things they said, trivializes your feelings, or accuses you of being 'too sensitive.' This erodes your confidence and self-trust." },
  { q: "What are toxic relationship signs?", a: "Common signs include controlling behavior, constant criticism, lack of respect, dishonesty, manipulation, extreme jealousy, gaslighting, poor communication, emotional withdrawal, lack of support, feeling drained, and losing your sense of identity." },
  { q: "Can jealousy be toxic?", a: "While mild jealousy is normal, excessive jealousy is toxic. Toxic jealousy involves possessiveness, unfounded accusations, monitoring behavior, isolation, anger when you interact with others, and demanding constant reassurance." },
  { q: "How do I leave a toxic relationship?", a: "Build a support system, create a safety plan, gather important documents, set a clear exit strategy, and leave firmly. No contact is often best for healing. Seek professional support—it makes a significant difference." },
  { q: "What are emotional abuse signs?", a: "Signs include constant criticism, humiliation, intimidation, gaslighting, isolation, extreme jealousy, financial control, silent treatment, name-calling, belittling, dismissing feelings, blaming you for everything, and threatening self-harm if you leave." },
  { q: "Can therapy help toxic relationships?", a: "Therapy helps if both partners are genuinely committed to change. Individual therapy is often recommended first to build self-awareness. Couples counseling provides communication tools, but is not appropriate during ongoing abuse." },
  { q: "What is a healthy relationship?", a: "A healthy relationship is built on mutual respect, trust, open communication, emotional support, healthy boundaries, and shared values. Both partners feel safe to express needs and grow. Conflicts are handled constructively." },
  { q: "What are signs of a controlling relationship?", a: "Signs include your partner dictating who you see, what you wear, how you spend money, or requiring constant check-ins. They may monitor your phone, social media, or location. Controlling partners disguise behavior as 'concern.'" },
  { q: "What is love bombing?", a: "Love bombing is intense, overwhelming affection, attention, compliments, and gifts early in a relationship, used to manipulate and create emotional dependency. It often precedes a devaluation phase with criticism and control." },
  { q: "How do I set boundaries?", a: "Clearly communicate your needs, limits, and expectations using 'I' statements (e.g., 'I need alone time'). Be consistent and prepare for pushback. Healthy partners respect boundaries; those who resist may be showing toxic patterns." },
  { q: "Why do people stay in toxic relationships?", a: "Reasons include fear of being alone, hope things will change, emotional attachment, low self-esteem, financial dependence, shared history or children, cultural pressure, guilt, and trauma bonds that are hard to break." },
  { q: "What is the silent treatment?", a: "The silent treatment is intentional ignoring or refusal to communicate, used as emotional punishment. While taking space is healthy, using silence to control is toxic. Healthy relationships communicate the need for space and commit to resolution." },
  { q: "How does lack of respect show?", a: "Through belittling, mocking, name-calling, dismissing opinions, ignoring boundaries, making decisions without you, putting you down, disregarding feelings, and treating you as inferior. Subtle forms include eye-rolling and sarcasm." },
  { q: "Is my partner gaslighting me?", a: "You may be experiencing gaslighting if you frequently question your memory, apologize without knowing why, feel confused after conversations, struggle with decisions, or feel like you're 'going crazy.' Trust your instincts." },
  { q: "How important is trust?", a: "Trust is the foundation of every healthy relationship. Without it, there is no true intimacy, security, or peace. Rebuilding trust requires consistent honesty, transparency, and effort over time." },
  { q: "Red flags vs green flags?", a: "Red flags: control, manipulation, disrespect, dishonesty. Green flags: open communication, mutual respect, trust, emotional support, healthy boundaries. Recognizing both helps evaluate relationship health." },
  { q: "How can I improve communication?", a: "Practice active listening, use 'I' statements, set aside time for important conversations, avoid interruptions, validate feelings, be open to feedback, and address issues early. Regular check-ins and couples counseling help." },
  { q: "What if I see toxic patterns?", a: "Trust your instincts. Have an honest conversation about your concerns. Notice their response—defensiveness or blame is itself a red flag. Set boundaries, seek support, and be prepared to leave if patterns continue." },
  { q: "Can a toxic person change?", a: "People can change only if they genuinely recognize their behaviors, take full responsibility, and commit to sustained effort through therapy and consistent practice. However, change is not guaranteed—prioritize your safety." },
  { q: "What is emotional manipulation?", a: "Emotional manipulation controls or exploits emotions for personal gain. Tactics include guilt-tripping, playing the victim, love bombing, silent treatment, gaslighting, emotional blackmail, and creating a sense of debt or obligation." },
  { q: "How do I take this test?", a: "Answer each question honestly based on your actual experiences—not how you wish things were. Trust your gut. The test covers 7 key categories over 25 questions and takes 3-4 minutes." },
  { q: "When should I seek professional help?", a: "Seek help if you experience persistent anxiety or depression, feel trapped or hopeless, have experienced abuse, struggle to communicate, or want to leave but feel unable. Contact emergency services if in immediate danger." },
];

export default function ToxicRelationshipTestClient() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [results, setResults] = useState<Results | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const progressPercent = results ? 100 : (currentQuestion / QUESTIONS.length) * 100;

  const handleAnswer = (score: number) => {
    const newAnswers = { ...answers, [currentQuestion + 1]: score };
    setAnswers(newAnswers);
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const calculated = calculateResults(newAnswers);
      setResults(calculated);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      const newAnswers = { ...answers };
      delete newAnswers[currentQuestion + 1];
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setResults(null);
    setShowIntro(true);
  };

  const shareResult = async () => {
    if (!results) return;
    const riskInfo = RISK_LABELS[results.riskLevel];
    const text = `💎 LOVEVERSE 💎\n\nToxic Relationship Test\nScore: ${results.percentage}%\nStatus: ${riskInfo.label}\nRisk: ${riskInfo.subtitle}\n\nCheck your relationship health at www.myloveverse.com`;
    try {
      await navigator.share({ title: "LoveVerse Toxic Relationship Test", text, url: "https://www.myloveverse.com" });
    } catch {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const riskInfo = results ? RISK_LABELS[results.riskLevel] : null;
  const currentCategory = currentQuestion < QUESTIONS.length ? CATEGORIES.find(c => c.id === QUESTIONS[currentQuestion]?.category) : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: "Toxic Relationship Test", applicationCategory: "EntertainmentApplication", operatingSystem: "Web", description: "Take the LoveVerse Toxic Relationship Test to identify unhealthy relationship patterns, emotional manipulation, control issues, communication problems, and warning signs of a toxic relationship.", url: "https://www.myloveverse.com/love-tools/toxic-relationship-test", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" }, { "@type": "ListItem", position: 2, name: "Love Tools", item: "https://www.myloveverse.com/love-tools" }, { "@type": "ListItem", position: 3, name: "Toxic Relationship Test", item: "https://www.myloveverse.com/love-tools/toxic-relationship-test" }] }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ_DATA.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) }) }} />

      <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#0a1628_0%,#111827_35%,#020617_100%)]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <FloatingElement icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-5 h-5 text-white/10" />} className="top-[10%] right-[6%] animate-float-slow-delay" />
          <FloatingElement icon={<Heart className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[18%] left-[15%] animate-float-slow" />
          <FloatingElement icon={<Gem className="w-4 h-4 text-fuchsia-300/20" />} className="top-[25%] left-[12%] animate-float-slow" />
          <FloatingElement icon={<TriangleAlert className="w-4 h-4 text-amber-400/20" />} className="top-[35%] right-[3%] animate-float-slow-delay" />
          <FloatingElement icon={<Crown className="w-4 h-4 text-amber-300/20" />} className="top-[42%] left-[5%] animate-float-slow" />
          <FloatingElement icon={<Star className="w-5 h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] animate-float-slow" />
          <FloatingElement icon={<AlertTriangle className="w-4 h-4 text-white/10" />} className="top-[55%] right-[10%] animate-float-slow-delay" />
          <FloatingElement icon={<Sparkles className="w-4 h-4 text-white/10" />} className="top-[65%] left-[20%] animate-float-slow" />
          <FloatingElement icon={<Diamond className="w-5 h-5 text-amber-300/20 fill-amber-300/20" />} className="top-[70%] left-[8%] animate-float-slow" />
          <FloatingElement icon={<Gem className="w-4 h-4 text-fuchsia-300/20" />} className="top-[80%] right-[4%] animate-float-slow-delay" />
          <FloatingElement icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[90%] left-[15%] animate-float-slow" />
        </div>

        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-rose-500/8 blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-purple-500/8 blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[30%] left-[35%] w-[500px] h-[500px] bg-amber-500/5 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* HERO SECTION */}
        <section className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-16 lg:pt-24 pb-4">
          <div className="max-w-6xl mx-auto text-center">
            <div className="mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-amber-300 text-xs sm:text-sm font-black tracking-[0.2em] uppercase">
                <Diamond className="w-3 h-3 fill-amber-300/50" />
                RELATIONSHIP HEALTH ASSESSMENT
              </div>
            </div>
            <div className="mb-6 sm:mb-10">
              <h1 className="text-[36px] sm:text-[70px] lg:text-[80px] xl:text-[100px] font-black tracking-[-0.08em] leading-[0.9]">
                Is Your Relationship
                <span className="block bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent mt-2">
                  Healthy Or Toxic?
                </span>
              </h1>
              <p className="text-white/50 text-[15px] sm:text-[18px] leading-relaxed max-w-6xl mx-auto font-medium mt-4 sm:mt-6">
                Identify unhealthy relationship patterns, communication problems, emotional pressure, and discover ways to build healthier connections.
              </p>
            </div>
          </div>
        </section>

        {/* QUIZ SECTION */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-10" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
              {results ? (
                <div ref={resultRef} className="space-y-10">
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em] mb-6"><Heart className="w-4 h-4" />Your Relationship Health Score</div>
                    <div className="mb-4"><CircularMeter percentage={results.percentage} color="#f87171" size={200} /></div>
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.08] backdrop-blur-xl mb-4">
                      <h3 className="text-[24px] sm:text-[32px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">{riskInfo?.label}</h3>
                    </div>
                    <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm mb-4" style={{ backgroundColor: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)", border: `1px solid ${results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.2)" : "rgba(248,113,113,0.2)"}`, color: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "#34d399" : "#f87171" }}>
                      {results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? <CheckCircle className="w-4 h-4" /> : <TriangleAlert className="w-4 h-4" />}
                      {riskInfo?.subtitle || ""}
                    </p>
                    <p className="text-white/60 text-sm leading-relaxed max-w-md mx-auto font-medium mt-2">{riskInfo?.description}</p>
                  </div>
{(results.riskLevel === "highToxicity" || results.riskLevel === "toxicPatterns") && (
                      <div className="rounded-2xl border border-rose-500/25 bg-rose-500/[0.06] p-4 sm:p-5 text-left">
                        <p className="text-sm text-rose-100/90 leading-relaxed">
                          <strong className="text-white">Please take this seriously — your safety comes first.</strong>{" "}
                          This self-reflection tool is not a diagnosis. If you are experiencing fear, threats, harm, or
                          control, reach out to a trusted person or a local support service, and if you are in immediate
                          danger, contact your local emergency number.
                        </p>
                      </div>
                    )}

                  <div>
                    <div className="text-center mb-6"><div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em]"><Target className="w-4 h-4" />Breakdown Analysis</div></div>
                    <div className="space-y-4">{CATEGORIES.map((cat) => (<AnimatedBar key={cat.id} label={cat.label} value={results.categoryPercentages[cat.id]} color={cat.color} icon={cat.icon} />))}</div>
                  </div>

                  <GlassCard className="p-6 sm:p-8" glowColor="from-emerald-500/10 via-transparent to-transparent">
                    <div className="text-center mb-6"><div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-black uppercase tracking-[0.18em]"><CheckCircle className="w-4 h-4" />Healthy Signs</div></div>
                    <div className="grid grid-cols-2 gap-3">
                      {results.healthySigns.map((flag, i) => (<div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10"><span className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0"><CheckCircle className="w-3.5 h-3.5 text-emerald-400" /></span><span className="text-white/70 text-sm font-medium">{flag}</span></div>))}
                      {results.healthySigns.length === 0 && <p className="text-white/40 text-sm col-span-2 text-center py-4">No significant healthy signs identified.</p>}
                    </div>
                  </GlassCard>

                  <GlassCard className="p-6 sm:p-8" glowColor="from-rose-500/10 via-transparent to-transparent">
                    <div className="text-center mb-6"><div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-black uppercase tracking-[0.18em]"><AlertTriangle className="w-4 h-4" />Warning Signs</div></div>
                    <div className="grid grid-cols-2 gap-3">
                      {results.warningSigns.map((flag, i) => (<div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-rose-500/5 border border-rose-500/10"><span className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0"><AlertTriangle className="w-3.5 h-3.5 text-rose-400" /></span><span className="text-white/70 text-sm font-medium">{flag}</span></div>))}
                      {results.warningSigns.length === 0 && <p className="text-white/40 text-sm col-span-2 text-center py-4">No significant warning signs detected.</p>}
                    </div>
                  </GlassCard>

                  <GlassCard className="p-6 sm:p-10" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
                    <div className="text-center mb-6"><div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em]"><Lightbulb className="w-4 h-4" />Personalized Advice</div></div>
                    <div className="grid grid-cols-2 gap-4">{results.advice.map((tip, i) => (<div key={i} className="flex items-start gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><span className="w-6 h-6 rounded-full bg-gradient-to-br from-rose-500 to-amber-400 flex items-center justify-center text-xs text-white font-black shrink-0 mt-0.5">{i + 1}</span><span className="text-white/60 text-sm font-medium">{tip}</span></div>))}</div>
                  </GlassCard>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button onClick={shareResult} className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]">
                      {copied ? <><Sparkles className="w-4 h-4" />Copied!</> : <><Share2 className="w-4 h-4" />Share Result</>}
                    </button>
                    <button onClick={resetQuiz} className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto"><RefreshCw className="w-4 h-4" />Take Test Again</button>
                  </div>
                </div>
              ) : showIntro ? (
                <div className="text-center space-y-8">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto shadow-[0_20px_50px_rgba(217,70,239,0.3)]"><TriangleAlert className="w-7 h-7 sm:w-9 sm:h-9 text-white" /></div>
                  <div>
                    <h2 className="text-[24px] sm:text-[32px] font-black mb-4">Toxic Relationship <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">Test</span></h2>
                    <p className="text-white/50 text-sm sm:text-base leading-relaxed max-w-6xl mx-auto">Answer 25 questions across 7 categories to assess your relationship health. Identify toxic patterns, healthy signs, and get personalized advice.</p>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 sm:gap-3 max-w-6xl mx-auto">{CATEGORIES.map((cat) => (<div key={cat.id} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-3 text-center hover:bg-white/[0.06] transition-all duration-300"><span className="text-2xl block mb-1">{cat.icon}</span><span className="text-[7px] sm:text-[9px] text-white/50 font-bold leading-tight block">{cat.label}</span></div>))}</div>
                  <div className="text-white/40 text-xs font-medium">25 questions · 7 categories · 3-4 minutes</div>
                  <button onClick={() => setShowIntro(false)} className="inline-flex items-center justify-center gap-3 px-10 h-[60px] rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black tracking-[0.08em] uppercase text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)]"><Zap className="w-5 h-5" />Start The Test</button>
                </div>
              ) : (
                <div>
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2"><span className="text-white/40 text-xs font-bold uppercase tracking-wider">Question {currentQuestion + 1} of {QUESTIONS.length}</span><span className="text-white/40 text-xs font-bold">{Object.keys(answers).length}/{QUESTIONS.length}</span></div>
                    <div className="flex items-center gap-2 mb-2"><span className="text-sm">{currentCategory?.icon}</span><span className="text-white/30 text-xs font-bold uppercase tracking-wider">{currentCategory?.label}</span></div>
                    <div className="w-full h-2 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]"><div className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500" style={{ width: `${progressPercent}%` }} /></div>
                  </div>
                  <div className="mb-6">
                    <h3 className="text-[18px] sm:text-[22px] font-black leading-tight text-center">{QUESTIONS[currentQuestion].text}</h3>
                    {QUESTIONS[currentQuestion].isToxicFlag && (<div className="flex items-center justify-center gap-1.5 mt-3"><TriangleAlert className="w-3.5 h-3.5 text-amber-400/60" /><span className="text-amber-400/60 text-xs font-bold uppercase tracking-wider">Toxic pattern indicator</span></div>)}
                  </div>
                  <div className="space-y-3">{QUESTIONS[currentQuestion].options.map((opt, idx) => (<button key={idx} onClick={() => handleAnswer(opt.score)} className="w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.15] active:scale-[0.98] group"><div className="flex items-center gap-4"><div className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-amber-400/30 group-hover:bg-amber-500/10 transition-all duration-300"><span className="text-sm font-bold text-white/40 group-hover:text-amber-300 transition-colors duration-300">{idx + 1}</span></div><div><span className="block text-base sm:text-lg font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-amber-200 group-hover:to-rose-300 transition-all duration-300">{opt.text}</span></div></div></button>))}</div>
                  <div className="flex items-center justify-between mt-8 sm:mt-10">
                    <button onClick={handleBack} disabled={currentQuestion === 0} className="px-6 h-[52px] rounded-full border border-white/[0.12] text-white/50 font-bold uppercase tracking-[0.08em] text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] hover:text-white/80 transition-all duration-300">Back</button>
                    <span className="text-white/20 text-xs font-medium">{currentQuestion + 1} / {QUESTIONS.length}</span>
                    <div className="w-[88px]" />
                  </div>
                </div>
              )}
            </GlassCard>
          </div>
        </section>

        {/* SEO CONTENT */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">What Is A Toxic Relationship?</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>A toxic relationship is characterized by persistent, harmful patterns that undermine emotional well-being, self-esteem, and personal growth. Unlike normal relationship challenges, toxic relationships involve consistent dynamics causing more harm than good. The term describes unhealthy patterns—control, disrespect, manipulation, criticism, and isolation—not bad people.</p>
                <p>These dynamics exist in romantic relationships, friendships, family, and professional contexts. Signs include power imbalances, poor communication, emotional manipulation, and controlling behaviors. What makes a relationship toxic isn&apos;t occasional conflict, but persistent negativity, disrespect, and emotional harm that intensifies over time.</p>
                <p>Understanding toxicity helps you recognize warning signs and take action. The LoveVerse Toxic Relationship Test evaluates 7 key areas&mdash;Communication, Respect, Trust, Control, Emotional Health, Independence, and Conflict Resolution&mdash;providing clarity about your relationship&apos;s health and what needs attention.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">Signs Of A Toxic Relationship</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Recognizing the signs of a toxic relationship is crucial for protecting your emotional well-being. While every relationship has difficult moments, toxic relationships are defined by consistent, damaging patterns that persist over time.</p>
                {[
                  { title: "Control and Possessiveness", desc: "A controlling partner dictates who you see, what you wear, how you spend money, or demands access to your phone and social media. Often disguised as 'concern,' controlling behavior gradually erodes your autonomy." },
                  { title: "Manipulation and Emotional Games", desc: "Emotional manipulation uses tactics like guilt-tripping, playing the victim, love bombing, silent treatment, gaslighting, and emotional blackmail. Manipulators make you feel responsible for their emotions, leaving you confused and questioning your judgment." },
                  { title: "Jealousy and Possessiveness", desc: "Extreme jealousy involves accusations without evidence, anger when you interact with others, demanding to know your location, or isolating you from friends and family. This stems from insecurity and control issues." },
                  { title: "Gaslighting", desc: "Gaslighting makes you question your own reality, memory, or sanity. A gaslighter denies things they said, insists events happened differently, trivializes your feelings, or accuses you of being 'too sensitive.' This erodes your confidence." },
                  { title: "Disrespect and Belittling", desc: "Constant criticism, name-calling, mocking, sarcasm, and dismissive behavior are signs of disrespect. A toxic partner may put you down in private or public, belittle achievements, dismiss opinions, and erode your self-esteem over time." },
                  { title: "Isolation", desc: "Toxic partners isolate you from your support system—friends, family, and other relationships. They criticize loved ones, make you feel guilty for spending time with others, or demand all your time, making you more dependent." },
                  { title: "Poor Communication and Conflict Patterns", desc: "Toxic relationships feature unhealthy communication: stonewalling, defensiveness, contempt, silent treatment, yelling, and aggression during disagreements. Instead of resolving issues, toxic partners use conflict to attack and blame." },
                  { title: "Lack of Trust", desc: "Trust is broken repeatedly through lies, broken promises, secrets, and betrayal. Partners may be suspicious, check up on each other, or feel uncertain about the relationship's stability. Without trust, true intimacy cannot exist." },
                ].map((item, i) => (<div key={i}><h3 className="text-[18px] sm:text-[22px] leading-tight tracking-[-0.5px] font-black mb-2 mt-6 first:mt-0 flex items-center gap-3"><span className="text-2xl text-amber-400">⚠</span>{item.title}</h3><p className="text-white/50 leading-[1.9]">{item.desc}</p></div>))}
              </div>
            </GlassCard>
          </div>
        </section>

        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">Healthy vs Toxic Relationships</h2>
              <div className="overflow-x-auto rounded-2xl border border-white/[0.06]">
                <table className="w-full text-left text-sm">
                  <thead><tr className="border-b border-white/[0.06]"><th className="p-4 sm:p-5 font-black text-emerald-300 bg-emerald-500/5">Healthy Relationship</th><th className="p-4 sm:p-5 font-black text-rose-300 bg-rose-500/5">Toxic Relationship</th></tr></thead>
                  <tbody>
                    {[{ healthy: "Trust", toxic: "Suspicion" }, { healthy: "Respect", toxic: "Criticism" }, { healthy: "Communication", toxic: "Fear" }, { healthy: "Support", toxic: "Control" }, { healthy: "Independence", toxic: "Possessiveness" }, { healthy: "Growth", toxic: "Manipulation" }].map((row, i) => (<tr key={i} className={`border-b border-white/[0.04] ${i % 2 === 0 ? "bg-white/[0.02]" : ""}`}><td className="p-4 sm:p-5 text-emerald-300/80 font-semibold">{row.healthy}</td><td className="p-4 sm:p-5 text-rose-400/80 font-semibold">{row.toxic}</td></tr>))}
                  </tbody>
                </table>
              </div>
              <p className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] mt-6">In healthy relationships, both partners feel safe, respected, and valued. Trust is the default, communication is open and honest, and conflicts are addressed constructively. Toxic relationships create power imbalances, fear, and emotional distress, leaving partners walking on eggshells and preventing genuine intimacy.</p>
            </GlassCard>
          </div>
        </section>

        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">Why People Stay In Toxic Relationships</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p><strong>Fear.</strong> Fear of being alone, the unknown, or what a partner might do if they leave. In abusive relationships, fear of escalation is very real.</p>
                <p><strong>Trauma Bonding.</strong> The cycle of idealization and devaluation creates intense emotional highs and lows through intermittent reinforcement, making the bond addictive and hard to break.</p>
                <p><strong>Hope.</strong> Remembering how good things were in the beginning, or believing that with enough love and patience, a partner will change. Occasional good periods reinforce this hope.</p>
                <p><strong>Dependency.</strong> Toxic relationships create dependency—financial, emotional, social, and practical—by systematically undermining confidence and self-trust, making it difficult to imagine leaving.</p>
                <p><strong>Low Self-Esteem.</strong> Constant criticism, belittling, and gaslighting make you doubt your worth. After months or years, you may genuinely believe you don&apos;t deserve better.</p>
                <p><strong>Normalization.</strong> If you grew up with toxic dynamics, you may not recognize toxicity when you see it. Behaviors that would alarm someone with healthy models may seem normal to you.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">Can Toxic Relationships Be Fixed?</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p><strong>When repair is possible:</strong> Both partners must recognize problems, take responsibility, and be genuinely committed to change through difficult work, new skills, and consistent healthier behavior.</p>
                <p><strong>When repair is not advisable:</strong> If there is any form of physical abuse, safety comes first. Persistent emotional abuse that is unacknowledged makes repair unlikely. If one partner refuses to acknowledge problems or makes promises without meaningful change, the relationship will likely remain toxic.</p>
                <p><strong>The role of therapy:</strong> Professional therapy can be transformative for couples genuinely committed to change, providing tools for communication and trust-building. Individual therapy is often recommended first.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">How To Build A Healthy Relationship</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p><strong>Trust.</strong> Believe in your partner&apos;s reliability, honesty, and good intentions. Build trust through consistency and transparency.</p>
                <p><strong>Communication.</strong> Express needs and feelings clearly without blame, using &ldquo;I&rdquo; statements, and be open to hearing your partner&apos;s perspective.</p>
                <p><strong>Respect.</strong> Value each other as equal partners in how you speak, handle disagreements, and honor boundaries. Respect is non-negotiable.</p>
                <p><strong>Boundaries.</strong> Clearly communicate needs and limits. Healthy boundaries maintain individual identity and prevent resentment.</p>
                <p><strong>Emotional Support.</strong> Be present, validate feelings, and celebrate successes. Both partners should feel safe to express themselves.</p>
                <p><strong>Independence.</strong> Maintain friendships, interests, and personal growth while building a life together.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">Frequently Asked <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">Questions</span></h2>
              </div>
              <div className="space-y-3">
                {FAQ_DATA.map((faq, i) => (
                  <div key={i} className="rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-4 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300">
                      <span className="text-sm sm:text-base font-bold pr-4">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-amber-400 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                    </button>
                    {openFaq === i && <div className="px-4 sm:px-6 pb-4 sm:pb-6"><p className="text-white/50 text-sm leading-relaxed">{faq.a}</p></div>}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

{/* KNOW THE LIMITS + SUPPORT */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-rose-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">Know The Limits Of This Test</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  <strong className="text-white/80">This is not a diagnostic tool.</strong> The Toxic
                  Relationship Test is an informal self-reflection exercise based on patterns that are widely
                  discussed in relationship-health literature. It cannot diagnose personality disorders,
                  mental health conditions, or relationship pathologies, and it does not replace an assessment
                  by a qualified professional.

                </p>
                <p>
                  A score on this page is a conversation starter, not a verdict. Real relationship health
                  depends on context, history, effort, and safety — things no quiz can fully capture. If you
                  are unsure about your situation, talk with someone you trust or with a licensed counselor
                  who can help you think it through in the context of your own life.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* SUPPORT & SAFETY */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-rose-600/10 via-rose-500/5 to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-4">If You Are Unsafe, Help Comes First</h2>
              <p className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] mb-6">
                If you are experiencing physical harm, threats, intimidation, stalking, coercion, or feel
                unsafe in any way, the priority is your safety — not the quiz, not the relationship grade.
              </p>
              <div className="grid gap-4 sm:grid-cols-3 mt-6">
                <div className="rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-5">
                  <h3 className="text-sm font-bold text-white mb-2">In immediate danger</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    Call your local emergency number (e.g., 100/112 in India, 911 in the US, 999/112 in the
                    UK/EU) and leave the situation if you safely can. Keep a bag and important documents ready if you
                    need to run.
                  </p>
                </div>
                <div className="rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-5">
                  <h3 className="text-sm font-bold text-white mb-2">Talk to someone</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    A trusted friend, family member, or coworker can be a first step. Local domestic-violence
                    helplines and support organisations in your country offer free, confidential
                    advice by phone or chat.
                  </p>
                </div>
                <div className="rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-5">
                  <h3 className="text-sm font-bold text-white mb-2">Professional support</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    A licensed counselor or therapist can help you sort out your options, plan for your safety,
                    and rebuild your confidence. Many services offer sliding-scale or low-cost sessions and online
                    options.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>
        {/* RELATED TOOLS */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-8 sm:p-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="relative z-[1]">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]"><Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-white" /></div>
                <h2 className="text-[28px] sm:text-[48px] leading-[1.1] tracking-[-2px] font-black mb-4">Related <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">LoveVerse Tools</span></h2>
                <p className="text-white/50 text-[15px] sm:text-[17px] max-w-6xl mx-auto mb-8 font-medium">Discover more tools to understand your relationship patterns, identify warning signs, and build healthier connections.</p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a href="/love-tools/red-flag-test" className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.08em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] transition-all duration-300"><AlertTriangle className="w-4 h-4" />Red Flag Test</a>
                  <a href="/love-tools/green-flag-test" className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"><CheckCircle className="w-4 h-4" />Green Flag Test</a>
                  <a href="/love-tools/love-bombing-test" className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"><Heart className="w-4 h-4" />Love Bombing Test</a>
                  <a href="/attachment-style-test" className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"><Sparkles className="w-4 h-4" />Attachment Style Quiz</a>
                  <a href="/love-tools/love-language-quiz" className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"><BookHeart className="w-4 h-4" />Love Language Quiz</a>
                  <a href="/love-tools/relationship-compatibility-test" className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"><HeartHandshake className="w-4 h-4" />Relationship Compatibility</a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <SectionDivider />
      </main>

      <style jsx global>{`
        @keyframes float-slow { 0%,100% { transform: translateY(0px) rotate(0deg); } 25% { transform: translateY(-12px) rotate(3deg); } 50% { transform: translateY(-20px) rotate(0deg); } 75% { transform: translateY(-8px) rotate(-3deg); } }
        @keyframes float-slow-delay { 0%,100% { transform: translateY(0px) rotate(0deg); } 25% { transform: translateY(-16px) rotate(-4deg); } 50% { transform: translateY(-24px) rotate(0deg); } 75% { transform: translateY(-10px) rotate(4deg); } }
        @keyframes pulse-slow { 0%,100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.1); } }
        @keyframes pulse-slow-delay { 0%,100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.08); } }
        @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-15px); } }
        .animate-float { animation: float-slow 8s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
        .animate-float-slow-delay { animation: float-slow-delay 12s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-pulse-slow-delay { animation: pulse-slow-delay 8s ease-in-out infinite; }
      `}</style>
    </>
  );
}