"use client";


import { useState, useRef, useEffect, type ReactNode } from "react";
import {
  Heart,
  Sparkles,
  Share2,
  RefreshCw,
  ChevronDown,
  Star,
  PenLine,
  ShieldCheck,
  TrendingUp,
  Gem,
  Infinity,
  CheckCircle2,
  ArrowRight,
  Users,
  Lightbulb,
  Award,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- QUESTION BANK ---------- */
interface Question {
  id: number;
  category: "Romance" | "Personal" | "Future" | "Relationship";
  question: string;
  options: string[];
  correctHint?: string;
}

const questions: Question[] = [
  // Romance (6 questions)
  { id: 1, category: "Romance", question: "What is their ideal date night?", options: ["Candlelight Dinner", "Movie Marathon", "Stargazing", "Dancing"] },
  { id: 2, category: "Romance", question: "What is their most romantic memory?", options: ["First Date", "First Kiss", "A Surprise Trip", "Anniversary Celebration"] },
  { id: 3, category: "Romance", question: "How would they dream of being proposed to?", options: ["Public Surprise", "Intimate Setting", "Destination Proposal", "Family Gathering"] },
  { id: 4, category: "Romance", question: "What is their primary love language?", options: ["Words of Affirmation", "Quality Time", "Acts of Service", "Physical Touch", "Gifts"] },
  { id: 5, category: "Romance", question: "What is their favorite couple activity?", options: ["Cooking Together", "Traveling", "Watching Movies", "Playing Games", "Working Out"] },
  { id: 6, category: "Romance", question: "What romantic gesture makes them happiest?", options: ["Surprise Flowers", "Love Letters", "Weekend Getaway", "Home-cooked Meal"] },
  // Personal (7 questions)
  { id: 7, category: "Personal", question: "What is their favorite food?", options: ["Pizza", "Burger", "Biryani", "Pasta", "Sushi"] },
  { id: 8, category: "Personal", question: "What is their favorite color?", options: ["Red", "Blue", "Black", "White", "Purple"] },
  { id: 9, category: "Personal", question: "What is their favorite movie genre?", options: ["Romance", "Comedy", "Action", "Horror", "Sci-Fi"] },
  { id: 10, category: "Personal", question: "Who is their favorite singer?", options: ["Arijit Singh", "Ed Sheeran", "Taylor Swift", "Bruno Mars", "Neha Kakkar"] },
  { id: 11, category: "Personal", question: "What is their favorite hobby?", options: ["Reading", "Gaming", "Painting", "Music", "Sports", "Photography"] },
  { id: 12, category: "Personal", question: "What is their favorite season?", options: ["Spring", "Summer", "Monsoon", "Autumn", "Winter"] },
  { id: 13, category: "Personal", question: "What is their favorite drink?", options: ["Coffee", "Tea", "Smoothie", "Juice", "Milkshake"] },
  // Future (6 questions)
  { id: 14, category: "Future", question: "What is their dream house like?", options: ["Beach Villa", "Mountain Cabin", "City Apartment", "Farmhouse", "Penthouse"] },
  { id: 15, category: "Future", question: "What is their dream vacation destination?", options: ["Maldives", "Switzerland", "Bali", "Paris", "Santorini"] },
  { id: 16, category: "Future", question: "How many kids do they want?", options: ["None", "One", "Two", "Three", "Four+"] },
  { id: 17, category: "Future", question: "What is their biggest future goal?", options: ["Career Success", "Family Happiness", "Financial Freedom", "Travel the World", "Start a Business"] },
  { id: 18, category: "Future", question: "Where do they see us in 10 years?", options: ["Married with Kids", "Traveling Together", "Building a Home", "Running a Business", "Still in Love"] },
  { id: 19, category: "Future", question: "What is their retirement dream?", options: ["Beach House Life", "World Travel", "Farm Living", "Teaching/Mentoring", "Art & Hobbies"] },
  // Relationship (6 questions)
  { id: 20, category: "Relationship", question: "What is our biggest relationship strength?", options: ["Communication", "Trust", "Humor", "Passion", "Compatibility"] },
  { id: 21, category: "Relationship", question: "What is their biggest fear in the relationship?", options: ["Losing Trust", "Growing Apart", "Miscommunication", "Boredom", "Infidelity"] },
  { id: 22, category: "Relationship", question: "What do they appreciate most about you?", options: ["Kindness", "Honesty", "Sense of Humor", "Supportiveness", "Romance"] },
  { id: 23, category: "Relationship", question: "What is their favorite memory together?", options: ["Our First Meeting", "First Vacation", "A Special Date", "A Difficult Time We Overcame", "A Random Fun Day"] },
  { id: 24, category: "Relationship", question: "What makes them truly happy in our relationship?", options: ["Feeling Understood", "Quality Time", "Surprise Gestures", "Deep Conversations", "Shared Laughter"] },
  { id: 25, category: "Relationship", question: "How do they think we handle arguments best?", options: ["Talking Calmly", "Taking Space First", "Apologizing Quickly", "Humor to Defuse", "Writing Letters"] },
];

/* ---------- TYPES ---------- */
type GamePhase = "names" | "player1" | "player2" | "results";

interface PlayerAnswers {
  [questionId: number]: string;
}

interface QuizResult {
  player1Name: string;
  player2Name: string;
  totalScore: number;
  categoryScores: {
    Romance: number;
    Personal: number;
    Future: number;
    Relationship: number;
  };
  answersP1: PlayerAnswers;
  guessesP2: PlayerAnswers;
  correctCount: number;
  totalQuestions: number;
}

function getScoreTier(percentage: number) {
  if (percentage >= 95) return { label: "Relationship Expert", color: "from-emerald-400 via-green-300 to-teal-200" };
  if (percentage >= 85) return { label: "Soulmate Energy", color: "from-fuchsia-300 via-pink-300 to-amber-200" };
  if (percentage >= 70) return { label: "Strong Connection", color: "from-blue-300 via-cyan-300 to-teal-200" };
  if (percentage >= 50) return { label: "Growing Together", color: "from-amber-300 via-yellow-200 to-orange-200" };
  return { label: "Keep Learning About Each Other", color: "from-rose-300 via-pink-200 to-fuchsia-200" };
}

function getPersonalizedInsights(score: number, categoryScores: QuizResult["categoryScores"]) {
  const insights: string[] = [];
  if (score >= 90) insights.push("You know each other remarkably well.");
  else if (score >= 70) insights.push("You have a solid understanding of each other.");
  else insights.push("There's always more to discover about each other.");

  const highest = Object.entries(categoryScores).sort((a, b) => b[1] - a[1])[0];
  if (highest) {
    insights.push(`Your strongest area is ${highest[0].toLowerCase()}.`);
  }

  if (categoryScores.Future >= 80) insights.push("You both share similar future goals.");
  if (categoryScores.Relationship >= 80) insights.push("You demonstrate excellent communication.");

  return insights;
}

function getStrengths(categoryScores: QuizResult["categoryScores"]) {
  const strengths: string[] = [];
  if (categoryScores.Relationship >= 70) strengths.push("Strong communication");
  if (categoryScores.Personal >= 70) strengths.push("Shared values");
  if (categoryScores.Romance >= 70) strengths.push("Great emotional support");
  if (categoryScores.Future >= 70) strengths.push("Excellent memory of relationship moments");
  strengths.push("Healthy relationship habits");
  return strengths;
}

function getAreasToImprove(categoryScores: QuizResult["categoryScores"]) {
  const areas: string[] = [];
  if (categoryScores.Future < 70) areas.push("Discuss long-term goals more often");
  if (categoryScores.Personal < 70) areas.push("Learn more about each other's hobbies");
  if (categoryScores.Romance < 70) areas.push("Schedule more quality time");
  if (categoryScores.Relationship < 70) areas.push("Have deeper conversations about your feelings");
  if (areas.length === 0) areas.push("Keep nurturing your beautiful connection");
  return areas;
}

function getRelationshipAdvice(score: number) {
  if (score >= 90) return "Continue creating meaningful shared experiences. Your connection is exceptional — nurture it with new adventures.";
  if (score >= 70) return "Spend one evening each week without phones and distractions. Keep exploring each other's dreams and aspirations.";
  if (score >= 50) return "Make time for regular date nights. Ask each other one new question every day to deepen your understanding.";
  return "Start with simple conversations about your day. Share one thing you appreciate about each other every morning.";
}

/* ---------- FLOATING ELEMENT ---------- */
const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`}>
    {icon}
  </div>
);

/* ---------- SCORE METER SVG ---------- */
interface ScoreMeterProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
}
function ScoreMeter({ percentage, size = 200, strokeWidth = 12 }: ScoreMeterProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const [animatedOffset, setAnimatedOffset] = useState(circumference);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedOffset(offset), 300);
    return () => clearTimeout(timer);
  }, [offset]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_30px_rgba(255,105,180,0.3)]">
        <defs>
          <linearGradient id="scoreMeterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d946ef" />
            <stop offset="50%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="url(#scoreMeterGrad)" strokeWidth={strokeWidth}
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={animatedOffset}
          className="transition-all duration-[1500ms] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-fuchsia-300 mb-1 animate-pulse" />
        <span className="text-[36px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(217,70,239,0.3)]">
          {percentage}%
        </span>
      </div>
    </div>
  );
}

/* ---------- GLASS CARD ---------- */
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

/* ---------- CATEGORY BAR ---------- */
function CategoryBar({ label, value, color }: { label: string; value: number; color: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setWidth(value), 500);
    return () => clearTimeout(timer);
  }, [value]);
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-white/70 text-sm font-bold">{label}</span>
        <span className="text-white/90 text-sm font-black">{value}%</span>
      </div>
      <div className="h-3 rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-[1500ms] ease-out`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

/* ---------- MAIN PAGE ---------- */
export default function CoupleQuizPage() {
  const [gamePhase, setGamePhase] = useState<GamePhase>("names");
  const [player1Name, setPlayer1Name] = useState("");
  const [player2Name, setPlayer2Name] = useState("");
  const [p1Answers, setP1Answers] = useState<PlayerAnswers>({});
  const [p2Guesses, setP2Guesses] = useState<PlayerAnswers>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const resultRef = useRef<HTMLDivElement>(null);

  const player1Questions = questions.filter(q => q.category === "Personal" || q.category === "Romance");
  const player2Questions = questions;

  const startChallenge = () => {
    if (!player1Name.trim() || !player2Name.trim()) return;
    setGamePhase("player1");
    setCurrentQuestionIndex(0);
  };

  const handleP1Answer = (answer: string) => {
    const question = player1Questions[currentQuestionIndex];
    setP1Answers(prev => ({ ...prev, [question.id]: answer }));
    if (currentQuestionIndex < player1Questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setGamePhase("player2");
      setCurrentQuestionIndex(0);
    }
  };

  const handleP2Guess = (answer: string) => {
    const question = player2Questions[currentQuestionIndex];
    setP2Guesses(prev => ({ ...prev, [question.id]: answer }));
    if (currentQuestionIndex < player2Questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      calculateResults();
    }
  };

  const calculateResults = () => {
    let correct = 0;
    const categoryCorrect: Record<string, number> = { Romance: 0, Personal: 0, Future: 0, Relationship: 0 };
    const categoryTotal: Record<string, number> = { Romance: 0, Personal: 0, Future: 0, Relationship: 0 };

    questions.forEach(q => {
      categoryTotal[q.category]++;
      if (p1Answers[q.id] && p2Guesses[q.id] && p1Answers[q.id] === p2Guesses[q.id]) {
        correct++;
        categoryCorrect[q.category]++;
      }
    });

    const totalScore = Math.round((correct / questions.length) * 100);
    const categoryScores = {
      Romance: Math.round((categoryCorrect.Romance / categoryTotal.Romance) * 100),
      Personal: Math.round((categoryCorrect.Personal / categoryTotal.Personal) * 100),
      Future: Math.round((categoryCorrect.Future / categoryTotal.Future) * 100),
      Relationship: Math.round((categoryCorrect.Relationship / categoryTotal.Relationship) * 100),
    };

    setResult({
      player1Name: player1Name.trim(),
      player2Name: player2Name.trim(),
      totalScore,
      categoryScores,
      answersP1: p1Answers,
      guessesP2: p2Guesses,
      correctCount: correct,
      totalQuestions: questions.length,
    });
    setGamePhase("results");
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const resetGame = () => {
    setPlayer1Name("");
    setPlayer2Name("");
    setP1Answers({});
    setP2Guesses({});
    setCurrentQuestionIndex(0);
    setResult(null);
    setGamePhase("names");
  };

  const shareResult = async () => {
    if (!result) return;
    const tier = getScoreTier(result.totalScore);
    const text = `💜 LOVEVERSE QUIZ 💜\n\n${result.player1Name} ❤️ ${result.player2Name}\n${result.totalScore}% - ${tier.label}\nCorrect: ${result.correctCount}/${result.totalQuestions}\n\nwww.myloveverse.com`;
    try {
      await navigator.share({ title: "LoveVerse Couple Quiz", text, url: "https://www.myloveverse.com" });
    } catch {
      await navigator.clipboard.writeText(text);
    }
  };

  const tier = result ? getScoreTier(result.totalScore) : null;
  const insights = result ? getPersonalizedInsights(result.totalScore, result.categoryScores) : [];
  const strengths = result ? getStrengths(result.categoryScores) : [];
  const areas = result ? getAreasToImprove(result.categoryScores) : [];
  const advice = result ? getRelationshipAdvice(result.totalScore) : "";

  return (
    <>
      {/* ---------- STRUCTURED DATA ---------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Free Couple Quiz Game",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description: "Play the free couple quiz game and test how well you know your partner. Explore couples test scores, relationship compatibility, and fun answer-by-answer results.",
            url: "https://www.myloveverse.com/love-games/couple-quiz",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              { "@type": "Question", name: "How do couple quizzes work?", acceptedAnswer: { "@type": "Answer", text: "Couple quizzes work by having partners answer questions about each other separately. Player 1 answers questions about themselves, Player 2 guesses those answers, and then the results are compared to calculate a compatibility and knowledge score." } },
              { "@type": "Question", name: "Can couple quizzes improve relationships?", acceptedAnswer: { "@type": "Answer", text: "Yes! Couple quizzes strengthen relationships by encouraging communication, revealing unknown preferences, sparking meaningful conversations, and helping partners understand each other on a deeper level." } },
              { "@type": "Question", name: "What are good questions for couples?", acceptedAnswer: { "@type": "Answer", text: "Good questions for couples cover multiple areas including romance (favorite date nights), personal preferences (favorite food, color), future goals (dream house, vacation plans), and relationship insights (biggest strengths, favorite memories)." } },
              { "@type": "Question", name: "How well should couples know each other?", acceptedAnswer: { "@type": "Answer", text: "While every relationship is unique, strong couples typically know each other's core preferences, values, dreams, and concerns. Our quiz helps identify areas where you connect deeply and areas where there is room to learn more." } },
              { "@type": "Question", name: "Are relationship quizzes accurate?", acceptedAnswer: { "@type": "Answer", text: "Relationship quizzes provide a fun and insightful way to reflect on your connection. While they are not scientific measurements, they reveal meaningful patterns in how well partners understand each other and highlight areas for growth." } },
              { "@type": "Question", name: "What makes a strong relationship?", acceptedAnswer: { "@type": "Answer", text: "Strong relationships are built on trust, communication, mutual respect, shared values, emotional support, quality time, and a willingness to grow together. Understanding each other deeply is a key component." } },
              { "@type": "Question", name: "Can quizzes improve communication?", acceptedAnswer: { "@type": "Answer", text: "Absolutely. Quizzes encourage partners to ask questions they might not normally think of, creating opportunities for meaningful dialogue and deeper understanding of each other's thoughts and feelings." } },
              { "@type": "Question", name: "What are fun date night games?", acceptedAnswer: { "@type": "Answer", text: "Popular date night games include couple quizzes, card game conversations, board games for two, cooking challenges, and relationship trivia. Our Couple Quiz Challenge is a premium digital option perfect for any date night." } },
              { "@type": "Question", name: "How many questions are in the couple quiz?", acceptedAnswer: { "@type": "Answer", text: "The LoveVerse Couple Quiz Challenge features 25 carefully crafted questions across four categories: Romance, Personal, Future, and Relationship. This provides comprehensive coverage while keeping the experience engaging." } },
              { "@type": "Question", name: "How is the compatibility score calculated?", acceptedAnswer: { "@type": "Answer", text: "The compatibility score is calculated by comparing Player 1's answers with Player 2's guesses. Each correct match earns points. Category scores are calculated separately to show strengths across Romance, Personal, Future, and Relationship areas." } },
              { "@type": "Question", name: "Can we retake the couple quiz?", acceptedAnswer: { "@type": "Answer", text: "Yes! You can retake the quiz anytime. It is interesting to see how your scores change over time as you learn more about each other and your relationship grows." } },
              { "@type": "Question", name: "Is my quiz data stored or shared?", acceptedAnswer: { "@type": "Answer", text: "No. All quiz data remains on your device and is never stored on our servers. Your answers and results are completely private unless you choose to share them." } },
              { "@type": "Question", name: "What do different score tiers mean?", acceptedAnswer: { "@type": "Answer", text: "95-100% means Relationship Expert, 85-94% means Soulmate Energy, 70-84% means Strong Connection, 50-69% means Growing Together, and below 50% means Keep Learning About Each Other. Each tier offers insights for growth." } },
              { "@type": "Question", name: "Can we play with friends?", acceptedAnswer: { "@type": "Answer", text: "The quiz is designed for romantic couples, but you can play with friends, siblings, or even coworkers to test how well they know you. It works with any two people who want to understand each other better." } },
              { "@type": "Question", name: "How long does the quiz take?", acceptedAnswer: { "@type": "Answer", text: "The full experience takes 10-15 minutes. Player 1 answers first (about 3-5 minutes), then Player 2 makes their guesses (about 5-7 minutes), followed by the reveal and results." } },
              { "@type": "Question", name: "What types of questions are included?", acceptedAnswer: { "@type": "Answer", text: "Questions span four categories: Romance (date nights, love language), Personal (favorites, hobbies), Future (dreams, goals, family), and Relationship (strengths, communication, memories)." } },
              { "@type": "Question", name: "Can this replace couples therapy?", acceptedAnswer: { "@type": "Answer", text: "No. While our quiz is a fun tool for connection, it is not a substitute for professional couples therapy or counseling. Use it as a conversation starter, not a diagnostic tool." } },
              { "@type": "Question", name: "Is the couple quiz free?", acceptedAnswer: { "@type": "Answer", text: "Yes! The LoveVerse Couple Quiz Challenge is completely free to play. Take it unlimited times, share your results, and enjoy the premium experience at no cost." } },
              { "@type": "Question", name: "What device works best?", acceptedAnswer: { "@type": "Answer", text: "Our quiz works perfectly on any device — smartphone, tablet, or desktop. It is designed to be played together in person, with each partner taking turns on the same device." } },
              { "@type": "Question", name: "What makes LoveVerse quiz special?", acceptedAnswer: { "@type": "Answer", text: "LoveVerse offers a premium Netflix-style experience with beautiful glassmorphism design, animated score meters, detailed category breakdowns, personalized insights, an interactive question flow, and shareable result cards." } },
            ],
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
              { "@type": "ListItem", position: 2, name: "Love Games", item: "https://www.myloveverse.com/love-games" },
              { "@type": "ListItem", position: 3, name: "Couple Quiz Challenge", item: "https://www.myloveverse.com/love-games/couple-quiz" },
            ],
          }),
        }}
      />

      <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#312e81_0%,#111827_35%,#020617_100%)]">
        {/* ---------- FLOATING ELEMENTS ---------- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <FloatingElement icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%] animate-float-slow" />
          <FloatingElement icon={<Heart className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[10%] right-[6%] animate-float-slow-delay" />
          <FloatingElement icon={<Sparkles className="w-5 h-5 text-white/10" />} className="top-[25%] left-[12%] animate-float-slow" />
          <FloatingElement icon={<Gem className="w-4 h-4 text-white/10" />} className="top-[35%] right-[3%] animate-float-slow-delay" />
          <FloatingElement icon={<Star className="w-5 h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] animate-float-slow" />
          <FloatingElement icon={<Heart className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[55%] right-[10%] animate-float-slow-delay" />
          <FloatingElement icon={<Infinity className="w-5 h-5 text-white/10" />} className="top-[70%] left-[8%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-4 h-4 text-white/10" />} className="top-[80%] right-[4%] animate-float-slow-delay" />
          <FloatingElement icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[90%] left-[15%] animate-float-slow" />
          <FloatingElement icon={<Heart className="w-5 h-5 text-white/10 fill-white/10" />} className="top-[45%] left-[20%] animate-float-slow-delay" />
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-fuchsia-500/8 blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-pink-500/8 blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[40%] left-[40%] w-[500px] h-[500px] bg-amber-500/5 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* ========== HERO SECTION ========== */}
        {gamePhase === "names" && (
          <section className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-16 lg:pt-24 pb-4">
            <div className="max-w-6xl mx-auto text-center">
              {/* BADGE */}
              <div className="mb-6 sm:mb-8">
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-fuchsia-300 text-xs sm:text-sm font-black tracking-[0.2em] uppercase">
                  <Sparkles className="w-3 h-3" />
                  FREE COUPLE QUIZ GAME
                </div>
              </div>

              {/* TITLE */}
              <div className="mb-6 sm:mb-10">
                <h1 className="text-[38px] sm:text-[70px] lg:text-[90px] xl:text-[100px] font-black tracking-[-0.08em] leading-[0.9]">
                  Free Couple Quiz
                  <span className="block bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mt-2">
                    Game for Couples
                  </span>
                </h1>
                <p className="text-white/50 text-[15px] sm:text-[18px] leading-relaxed max-w-6xl mx-auto font-medium mt-4 sm:mt-6">
                  Take this free couple quiz game to test how well you know your partner, reveal your couples test score, and compare answers in a fun relationship quiz.
                </p>
              </div>

              {/* HERO PREVIEW MOCKUP */}
              <div className="max-w-sm mx-auto mb-8 sm:mb-12">
                <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-xl p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                  <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                    <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" />
                  </div>
                  <div className="relative z-[1]">
                    <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] font-black tracking-wider uppercase mb-4">
                      <Sparkles className="w-3 h-3" />
                      Couple Quiz Result
                    </div>
                    <div className="flex items-center justify-center gap-3 mb-3">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-400 flex items-center justify-center shadow-[0_0_30px_rgba(217,70,239,0.3)]">
                        <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white" />
                      </div>
                      <div className="text-left">
                        <p className="text-[28px] sm:text-[34px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                          96%
                        </p>
                        <p className="text-white/50 text-[11px] font-bold tracking-wider uppercase">
                          Relationship Expert
                        </p>
                      </div>
                    </div>
                    <p className="text-white/60 text-sm font-bold tracking-wide">
                      Sai <Heart className="inline-block w-3 h-3 text-fuchsia-300 fill-fuchsia-300 mx-1" /> Priya
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ========== GAME SECTION ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            {/* PHASE: ENTER NAMES */}
            {gamePhase === "names" && (
              <GlassCard className="p-6 sm:p-10" glowColor="from-fuchsia-500/10 via-pink-500/5 to-transparent">
                <div className="relative">
                  <div className="text-center mb-8">
                    <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-2">
                      Start the{" "}
                      <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                        Couple Quiz Game
                      </span>
                    </h2>
                    <p className="text-white/50 text-sm font-medium">Enter both names to begin the free couple quiz game</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label htmlFor="p1name" className="block mb-2 text-sm font-medium text-white/60">Your Name</label>
                      <input
                        id="p1name" type="text" placeholder="Your name"
                        value={player1Name}
                        onChange={(e) => setPlayer1Name(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && startChallenge()}
                        className="w-full h-14 sm:h-[72px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 sm:px-6 text-base sm:text-lg text-white placeholder:text-white/30 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_20px_rgba(217,70,239,0.1)] transition-all duration-300 font-medium"
                      />
                    </div>
                    <div>
                      <label htmlFor="p2name" className="block mb-2 text-sm font-medium text-white/60">Partner Name</label>
                      <input
                        id="p2name" type="text" placeholder="Partner's name"
                        value={player2Name}
                        onChange={(e) => setPlayer2Name(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && startChallenge()}
                        className="w-full h-14 sm:h-[72px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 sm:px-6 text-base sm:text-lg text-white placeholder:text-white/30 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_20px_rgba(217,70,239,0.1)] transition-all duration-300 font-medium"
                      />
                    </div>
                  </div>
                  <button
                    onClick={startChallenge}
                    className="group relative w-full h-14 sm:h-[78px] rounded-full overflow-hidden bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black text-[15px] sm:text-[17px] tracking-[0.12em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-500"
                  >
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative flex items-center justify-center gap-3">
                      <Heart className="w-5 h-5 fill-white" />
                      Start Challenge
                    </div>
                  </button>
                </div>
              </GlassCard>
            )}

            {/* PHASE: PLAYER 1 ANSWERS */}
            {gamePhase === "player1" && (
              <GlassCard className="p-6 sm:p-10" glowColor="from-fuchsia-500/10 via-pink-500/5 to-transparent">
                <div className="relative">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black tracking-wider uppercase mb-4">
                      <Users className="w-3 h-3" />
                      {player1Name}'s Turn
                    </div>
                    <h2 className="text-[22px] sm:text-[28px] font-black mb-1">
                      Answer Honestly
                    </h2>
                    <p className="text-white/50 text-sm">
                      Question {currentQuestionIndex + 1} of {player1Questions.length}
                    </p>
                    {/* Progress bar */}
                    <div className="max-w-md mx-auto mt-4 h-2 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-400 transition-all duration-500"
                        style={{ width: `${((currentQuestionIndex + 1) / player1Questions.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="text-center mb-6">
                    <p className="text-xl sm:text-2xl font-bold mb-6">
                      {player1Questions[currentQuestionIndex]?.question}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3 max-w-6xl mx-auto">
                      {player1Questions[currentQuestionIndex]?.options.map((option) => (
                        <button
                          key={option}
                          onClick={() => handleP1Answer(option)}
                          className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] px-6 py-4 text-left text-white/80 font-medium hover:bg-fuchsia-500/10 hover:border-fuchsia-400/30 hover:text-white transition-all duration-300"
                        >
                          <span className="relative z-[1]">{option}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            )}

            {/* PHASE: PLAYER 2 GUESSES */}
            {gamePhase === "player2" && (
              <GlassCard className="p-6 sm:p-10" glowColor="from-fuchsia-500/10 via-pink-500/5 to-transparent">
                <div className="relative">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 text-xs font-black tracking-wider uppercase mb-4">
                      <PenLine className="w-3 h-3" />
                      {player2Name}'s Turn
                    </div>
                    <h2 className="text-[22px] sm:text-[28px] font-black mb-1">
                      Guess Their Answers
                    </h2>
                    <p className="text-white/50 text-sm">
                      Question {currentQuestionIndex + 1} of {player2Questions.length}
                    </p>
                    {/* Progress bar */}
                    <div className="max-w-md mx-auto mt-4 h-2 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-400 transition-all duration-500"
                        style={{ width: `${((currentQuestionIndex + 1) / player2Questions.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="text-center mb-6">
                    <p className="text-white/60 text-sm font-medium mb-2">What did {player1Name} answer?</p>
                    <p className="text-xl sm:text-2xl font-bold mb-6">
                      {player2Questions[currentQuestionIndex]?.question}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3 max-w-6xl mx-auto">
                      {player2Questions[currentQuestionIndex]?.options.map((option) => (
                        <button
                          key={option}
                          onClick={() => handleP2Guess(option)}
                          className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] px-6 py-4 text-left text-white/80 font-medium hover:bg-pink-500/10 hover:border-pink-400/30 hover:text-white transition-all duration-300"
                        >
                          <span className="relative z-[1]">{option}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            )}

            {/* ========== RESULTS ========== */}
            {gamePhase === "results" && result && (
              <div ref={resultRef} className="space-y-8">
                {/* MAIN SCORE CARD */}
                <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-fuchsia-500/10 via-pink-500/5 to-transparent">
                  <div className="relative">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black uppercase tracking-[0.18em] mb-8">
                      <Sparkles className="w-4 h-4" />
                      Quiz Result
                    </div>

                    {/* Animated Score Meter */}
                    <div className="flex justify-center mb-6">
                      <ScoreMeter percentage={result.totalScore} />
                    </div>

                    {/* Score Tier */}
                    {tier && (
                      <div className="mb-6">
                        <span className={`inline-block px-6 py-2 rounded-full bg-gradient-to-r ${tier.color}/20 border border-white/20 text-white text-sm sm:text-base font-bold tracking-wider`}>
                          {tier.label}
                        </span>
                      </div>
                    )}

                    {/* Names */}
                    <h3 className="text-[24px] sm:text-[36px] lg:text-[48px] leading-tight tracking-[-1px] font-black mb-4 break-words">
                      {result.player1Name}{" "}
                      <Heart className="inline-block w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400 fill-fuchsia-400" />{" "}
                      {result.player2Name}
                    </h3>

                    <p className="text-white/50 text-[15px] sm:text-[17px] leading-relaxed max-w-xl mx-auto mb-6 font-medium">
                      Correct Answers: {result.correctCount} out of {result.totalQuestions}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                      <button
                        onClick={shareResult}
                        className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]"
                      >
                        <Share2 className="w-4 h-4" />
                        Share Result
                      </button>
                      <button
                        onClick={resetGame}
                        className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Play Again
                      </button>
                    </div>
                  </div>
                </GlassCard>

                {/* COMPATIBILITY BREAKDOWN */}
                <GlassCard className="p-8 sm:p-12" glowColor="from-fuchsia-500/8 via-pink-500/5 to-transparent">
                  <div className="text-center mb-8">
                    <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black">
                      Compatibility{" "}
                      <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                        Breakdown
                      </span>
                    </h2>
                  </div>
                  <div className="space-y-5 max-w-6xl mx-auto">
                    <CategoryBar label="Personal Knowledge" value={result.categoryScores.Personal} color="from-fuchsia-500 to-purple-400" />
                    <CategoryBar label="Romance" value={result.categoryScores.Romance} color="from-pink-500 to-rose-400" />
                    <CategoryBar label="Future Goals" value={result.categoryScores.Future} color="from-amber-500 to-orange-400" />
                    <CategoryBar label="Communication" value={Math.round((result.categoryScores.Relationship + result.categoryScores.Romance) / 2)} color="from-cyan-500 to-teal-400" />
                    <CategoryBar label="Emotional Understanding" value={Math.round((result.categoryScores.Relationship + result.categoryScores.Personal) / 2)} color="from-violet-500 to-indigo-400" />
                  </div>
                </GlassCard>

                {/* PERSONALIZED INSIGHTS */}
                <GlassCard className="p-8 sm:p-12" glowColor="from-fuchsia-500/5 via-pink-500/5 to-transparent">
                  <div className="text-center mb-6">
                    <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-4">
                      Personalized{" "}
                      <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                        Insights
                      </span>
                    </h2>
                  </div>
                  <div className="max-w-6xl mx-auto space-y-4">
                    {insights.map((text, i) => (
                      <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                        <Lightbulb className="w-5 h-5 text-fuchsia-400 shrink-0 mt-0.5" />
                        <p className="text-white/70 leading-relaxed">{text}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>

                {/* STRENGTHS */}
                <GlassCard className="p-8 sm:p-12" glowColor="from-emerald-500/5 via-transparent to-transparent">
                  <div className="text-center mb-6">
                    <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-4">
                      <span className="bg-gradient-to-r from-emerald-300 via-green-300 to-teal-200 bg-clip-text text-transparent">Strengths</span>
                    </h2>
                  </div>
                  <div className="max-w-xl mx-auto grid sm:grid-cols-2 gap-3">
                    {strengths.map((s, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        <span className="text-white/70 text-sm font-medium">{s}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>

                {/* AREAS TO IMPROVE */}
                <GlassCard className="p-8 sm:p-12" glowColor="from-amber-500/5 via-transparent to-transparent">
                  <div className="text-center mb-6">
                    <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-4">
                      Areas To{" "}
                      <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-200 bg-clip-text text-transparent">Improve</span>
                    </h2>
                  </div>
                  <div className="max-w-6xl mx-auto space-y-3">
                    {areas.map((area, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                        <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
                        <span className="text-white/70 text-sm font-medium">{area}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>

                {/* RELATIONSHIP ADVICE */}
                <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-fuchsia-500/10 via-pink-500/5 to-amber-500/5">
                  <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black uppercase tracking-[0.18em] mb-6">
                    <Award className="w-4 h-4" />
                    Relationship Advice
                  </div>
                  <p className="text-white/70 text-lg sm:text-xl leading-relaxed max-w-6xl mx-auto italic font-medium">
                    &ldquo;{advice}&rdquo;
                  </p>
                </GlassCard>

                {/* SHARE CARD */}
                <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-fuchsia-500/15 via-pink-500/10 to-amber-500/5">
                  <div className="relative">
                    <p className="text-fuchsia-300 text-xs sm:text-sm font-black tracking-[0.25em] uppercase mb-6">
                      <Heart className="inline-block w-4 h-4 fill-fuchsia-300 mr-1" />
                      LOVEVERSE
                      <Heart className="inline-block w-4 h-4 fill-fuchsia-300 ml-1" />
                    </p>
                    <p className="text-white/40 text-xs font-black tracking-[0.2em] uppercase mb-4">Couple Quiz Challenge</p>
                    <h3 className="text-[24px] sm:text-[36px] lg:text-[48px] leading-tight tracking-[-1px] font-black mb-4 break-words">
                      {result.player1Name}{" "}
                      <Heart className="inline-block w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400 fill-fuchsia-400" />{" "}
                      {result.player2Name}
                    </h3>
                    <p className="text-[56px] sm:text-[72px] lg:text-[96px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mb-4">
                      {result.totalScore}%
                    </p>
                    {tier && (
                      <p className="text-white/60 text-sm sm:text-lg font-bold tracking-wider mb-6">
                        {tier.label}
                      </p>
                    )}
                    <p className="text-white/25 text-xs font-mono tracking-[0.2em] uppercase">
                      www.myloveverse.com
                    </p>
                  </div>
                </GlassCard>
              </div>
            )}
          </div>
        </section>

        {/* ---------- HOW IT WORKS ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-14">
              <h2 className="text-[32px] sm:text-[48px] leading-tight tracking-[-2px] font-black mb-4">
                How It{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">Works</span>
              </h2>
              <p className="text-white/50 text-[15px] sm:text-[17px] max-w-6xl mx-auto font-medium">
                Three simple steps to discover how well you know your partner.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { step: "01", icon: <PenLine className="w-10 h-10 sm:w-12 sm:h-12 text-fuchsia-400 mx-auto mb-4" />, title: "Player 1 Answers", desc: "You answer personal questions about yourself — your favorites, dreams, and feelings." },
                { step: "02", icon: <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-fuchsia-400 fill-fuchsia-400/50 mx-auto mb-4" />, title: "Player 2 Guesses", desc: "Your partner tries to guess your answers. How well do they really know you?" },
                { step: "03", icon: <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-fuchsia-400 mx-auto mb-4" />, title: "Compare & Score", desc: "See your compatibility score, category breakdowns, and personalized insights." },
              ].map((item) => (
                <div key={item.step} className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-xl p-6 sm:p-8 text-center hover:bg-white/[0.04] transition-all duration-500">
                  <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                    <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/10 to-transparent" />
                  </div>
                  <div className="relative z-[1]">
                    {item.icon}
                    <span className="inline-block px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black tracking-wider mb-3">
                      Step {item.step}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black mb-2">{item.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== SEO CONTENT ========== */}

        {/* What Is A Couple Quiz? */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">What Is A Couple Quiz?</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>A couple quiz is an interactive relationship game designed to test how well partners know each other. Unlike simple trivia, the LoveVerse Couple Quiz Challenge is a premium relationship experience that goes beyond surface-level questions. It explores the depths of your connection — from romantic preferences and personal habits to future aspirations and emotional understanding.</p>
                <p>Think of it as a Netflix-style relationship experience. The quiz is beautifully designed with smooth animations, a glassmorphism aesthetic, and an immersive question flow that makes discovering your compatibility feel like a premium event, not just another online test. Each question is carefully crafted to reveal something meaningful about your relationship.</p>
                <p>The game works in two phases. First, Player 1 answers questions about themselves honestly. Then Player 2 must guess those answers. The magic happens when both sets of responses are compared, generating a comprehensive compatibility score across multiple dimensions of your relationship. The result is a rich, detailed portrait of how well you truly know each other.</p>
                <p>What makes the LoveVerse Couple Quiz special is its holistic approach. Instead of just a single score, you get category breakdowns for Romance, Personal Knowledge, Future Goals, and Emotional Understanding. You also receive personalized insights, strengths, areas to improve, and tailored relationship advice — making it both entertaining and genuinely valuable for your relationship growth.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* Why Couple Quizzes Strengthen Relationships */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">Why Couple Quizzes Strengthen Relationships</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p><strong>Communication</strong> — Couple quizzes naturally encourage open dialogue. As you answer questions about preferences, dreams, and feelings, you create opportunities for conversations that might not happen in everyday life. The quiz format removes the awkwardness of asking personal questions and turns discovery into a fun, shared activity.</p>
                <p><strong>Trust</strong> — When your partner guesses your answers correctly, it reinforces a sense of being truly known and understood. This validation builds trust and deepens emotional intimacy. Each correct match is a small affirmation that your partner pays attention, listens, and cares about who you are as a person.</p>
                <p><strong>Understanding</strong> — Even the answers your partner gets wrong reveal something valuable. Incorrect guesses highlight areas where you have room to grow and learn about each other. This isn't about failure — it is about identifying opportunities for deeper connection and more meaningful conversations in the future.</p>
                <p><strong>Emotional Bonding</strong> — The shared experience of taking a couple quiz together creates a unique bonding moment. You laugh at surprising answers, feel touched by accurate guesses, and walk away with a renewed appreciation for your partner. This emotional bonding strengthens the foundation of your relationship and creates positive shared memories.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* How Well Should Couples Know Each Other? */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">How Well Should Couples Know Each Other?</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Every relationship is unique, and there is no universal standard for how well couples should know each other. However, research in relationship psychology suggests that couples who actively invest in understanding each other's inner worlds tend to have stronger, more resilient relationships. The key areas of knowledge include values, dreams, fears, preferences, and communication styles.</p>
                <p>A deep understanding of your partner goes beyond knowing their favorite color or food. It means understanding their emotional triggers, what makes them feel loved and valued, their long-term aspirations, and how they process difficult emotions. The LoveVerse Couple Quiz covers both surface-level preferences and deeper emotional territory to give you a comprehensive picture.</p>
                <p>Interestingly, many couples discover that they know each other well in some areas but have surprising blind spots in others. You might know your partner's favorite food perfectly but be completely off about their retirement dream. This is completely normal and part of the beautiful complexity of long-term relationships. The goal is not perfection but continuous discovery.</p>
                <p>What matters most is the willingness to keep learning. Partners who approach their relationship with curiosity and openness — who continue to ask questions and show interest in each other's evolving selves — build the strongest, most fulfilling connections. Our couple quiz is designed to support this journey of lifelong discovery.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* Best Questions For Couples */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">Best Questions For Couples</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p><strong>Romantic Questions</strong> — These explore the romantic dimension of your relationship. Questions about ideal date nights, most romantic memories, dream proposals, and love languages help couples understand each other's romantic needs and desires. Romantic questions keep the spark alive by revealing what makes each partner feel most loved and cherished.</p>
                <p><strong>Fun Questions</strong> — Lighthearted questions about favorite foods, colors, movies, singers, and hobbies add an element of playfulness to the quiz. These questions may seem simple, but they often reveal unexpected sides of your partner's personality. Fun questions create laughter and ease, making the quiz an enjoyable experience rather than a serious test.</p>
                <p><strong>Deep Questions</strong> — Questions about relationship strengths, fears, appreciation, and emotional triggers dive into the deeper waters of your connection. These questions encourage vulnerability and honest communication. They help partners understand not just what the other person likes, but who they are at their core.</p>
                <p><strong>Future Questions</strong> — Discussing dreams about houses, vacations, family, career goals, and retirement visions helps couples align their life paths. Future-oriented questions are crucial for long-term relationship success because they reveal whether partners are moving in the same direction and share similar visions for their life together.</p>
                <p>The best couple questions are those that strike a balance between all these categories. Our quiz features 25 questions carefully balanced across Romance, Personal, Future, and Relationship categories to provide comprehensive coverage while keeping the experience engaging and fun. Each question is designed to reveal something meaningful, whether it is a simple preference or a deep-seated value.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* Date Night Games For Couples */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">Date Night Games For Couples</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Date night games are an excellent way for couples to bond, laugh, and create meaningful memories together. Unlike passive activities like watching movies, interactive games encourage communication, teamwork, and genuine connection. The LoveVerse Couple Quiz Challenge is designed to be the perfect date night game, combining entertainment with relationship building.</p>
                <p>Other popular date night games include conversation card decks, two-player board games, cooking challenges, and relationship trivia. What makes our couple quiz unique is the two-phase format — one partner answers, the other guesses — which creates anticipation and surprise. The reveal moment when answers are compared is genuinely exciting and often leads to wonderful conversations.</p>
                <p>For the best date night experience, set the mood with candles or soft lighting, pour your favorite drinks, and take turns playing the quiz on your phone or laptop. The beautiful glassmorphism design and smooth animations create a premium feel that rivals any streaming service. After the quiz, use the personalized insights and advice as conversation starters for a deeper discussion about your relationship.</p>
                <p>Looking for more date night inspiration? Explore our <a href="/date-ideas" className="text-fuchsia-300 hover:text-fuchsia-200 underline">Date Ideas</a> collection for creative date night suggestions, check out our <a href="/love-games" className="text-fuchsia-300 hover:text-fuchsia-200 underline">Love Games</a> for more interactive couple activities, and browse our <a href="/proposal-ideas" className="text-fuchsia-300 hover:text-fuchsia-200 underline">Proposal Ideas</a> if you are planning a special moment. Don't miss our guide to <a href="/love-tools/relationship-compatibility-test" className="text-fuchsia-300 hover:text-fuchsia-200 underline">Communication In Relationships</a> for more insights on building a stronger connection.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/8 via-pink-500/5 to-transparent">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-3">
                {[
                  { q: "How do couple quizzes work?", a: "Couple quizzes work by having partners answer questions about each other separately. Player 1 answers questions about themselves, Player 2 guesses those answers, and then the results are compared to calculate a compatibility and knowledge score." },
                  { q: "Can couple quizzes improve relationships?", a: "Yes! Couple quizzes strengthen relationships by encouraging communication, revealing unknown preferences, sparking meaningful conversations, and helping partners understand each other on a deeper level." },
                  { q: "What are good questions for couples?", a: "Good questions for couples cover multiple areas including romance (favorite date nights), personal preferences (favorite food, color), future goals (dream house, vacation plans), and relationship insights (biggest strengths, favorite memories)." },
                  { q: "How well should couples know each other?", a: "While every relationship is unique, strong couples typically know each other's core preferences, values, dreams, and concerns. Our quiz helps identify areas where you connect deeply and areas where there is room to learn more." },
                  { q: "Are relationship quizzes accurate?", a: "Relationship quizzes provide a fun and insightful way to reflect on your connection. While they are not scientific measurements, they reveal meaningful patterns in how well partners understand each other and highlight areas for growth." },
                  { q: "What makes a strong relationship?", a: "Strong relationships are built on trust, communication, mutual respect, shared values, emotional support, quality time, and a willingness to grow together. Understanding each other deeply is a key component." },
                  { q: "Can quizzes improve communication?", a: "Absolutely. Quizzes encourage partners to ask questions they might not normally think of, creating opportunities for meaningful dialogue and deeper understanding of each other's thoughts and feelings." },
                  { q: "What are fun date night games?", a: "Popular date night games include couple quizzes, card game conversations, board games for two, cooking challenges, and relationship trivia. Our Couple Quiz Challenge is a premium digital option perfect for any date night." },
                  { q: "How many questions are in the couple quiz?", a: "The LoveVerse Couple Quiz Challenge features 25 carefully crafted questions across four categories: Romance, Personal, Future, and Relationship. This provides comprehensive coverage while keeping the experience engaging." },
                  { q: "How is the compatibility score calculated?", a: "The compatibility score is calculated by comparing Player 1's answers with Player 2's guesses. Each correct match earns points. Category scores are calculated separately to show strengths across Romance, Personal, Future, and Relationship areas." },
                  { q: "Can we retake the couple quiz?", a: "Yes! You can retake the quiz anytime. It is interesting to see how your scores change over time as you learn more about each other and your relationship grows." },
                  { q: "Is my quiz data stored or shared?", a: "No. All quiz data remains on your device and is never stored on our servers. Your answers and results are completely private unless you choose to share them." },
                  { q: "What do different score tiers mean?", a: "95-100% means Relationship Expert, 85-94% means Soulmate Energy, 70-84% means Strong Connection, 50-69% means Growing Together, and below 50% means Keep Learning About Each Other." },
                  { q: "Can we play with friends?", a: "The quiz is designed for romantic couples, but you can play with friends, siblings, or even coworkers to test how well they know you." },
                  { q: "How long does the quiz take?", a: "The full experience takes 10-15 minutes. Player 1 answers first (about 3-5 minutes), then Player 2 makes their guesses (about 5-7 minutes), followed by the reveal and results." },
                  { q: "What types of questions are included?", a: "Questions span four categories: Romance (date nights, love language), Personal (favorites, hobbies), Future (dreams, goals, family), and Relationship (strengths, communication, memories)." },
                  { q: "Can this replace couples therapy?", a: "No. While our quiz is a fun tool for connection, it is not a substitute for professional couples therapy or counseling. Use it as a conversation starter, not a diagnostic tool." },
                  { q: "Is the couple quiz free?", a: "Yes! The LoveVerse Couple Quiz Challenge is completely free to play. Take it unlimited times, share your results, and enjoy the premium experience at no cost." },
                  { q: "What device works best?", a: "Our quiz works perfectly on any device — smartphone, tablet, or desktop. It is designed to be played together in person, with each partner taking turns on the same device." },
                  { q: "What makes LoveVerse quiz special?", a: "LoveVerse offers a premium Netflix-style experience with beautiful glassmorphism design, animated score meters, detailed category breakdowns, personalized insights, an interactive question flow, and shareable result cards." },
                ].map((faq, i) => (
                  <div key={i} className="rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300"
                    >
                      <span className="text-sm sm:text-base font-bold pr-4">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-fuchsia-400 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                    </button>
                    {openFaq === i && (
                      <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                        <p className="text-white/50 text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- UNLOCK MORE GAMES ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-14">
              <h2 className="text-[32px] sm:text-[48px] leading-tight tracking-[-2px] font-black mb-4">
                Unlock More{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">LoveVerse Games</span>
              </h2>
              <p className="text-white/50 text-[15px] sm:text-[17px] max-w-6xl mx-auto font-medium">
                Explore our collection of premium relationship tools and games.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                { title: "Love Calculator", desc: "Calculate your love percentage", href: "/love-games/love-calculator", icon: <Heart className="w-6 h-6 text-fuchsia-300 fill-fuchsia-300/40" /> },
                { title: "Love Language Quiz", desc: "Discover your love language", href: "/love-tools/love-language-quiz", icon: <Sparkles className="w-6 h-6 text-fuchsia-300" /> },
                { title: "Soulmate Calculator", desc: "Find your soulmate match", href: "/love-tools/soulmate-calculator", icon: <Star className="w-6 h-6 text-amber-300 fill-amber-300/40" /> },
                { title: "Zodiac Compatibility", desc: "Check zodiac match scores", href: "/love-tools/zodiac-compatibility-calculator", icon: <Gem className="w-6 h-6 text-fuchsia-300" /> },
                { title: "Relationship Test", desc: "Test your relationship strength", href: "/love-tools/relationship-compatibility-test", icon: <ShieldCheck className="w-6 h-6 text-fuchsia-300" /> },
                { title: "Romantic Quotes", desc: "Express your love beautifully", href: "/quotes/romantic-love-quotes", icon: <Heart className="w-6 h-6 text-pink-300 fill-pink-300/40" /> },
              ].map((game) => (
                <a
                  key={game.title}
                  href={game.href}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-xl p-6 text-center hover:bg-white/[0.04] hover:border-fuchsia-400/20 transition-all duration-500"
                >
                  <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                    <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/10 to-transparent" />
                  </div>
                  <div className="relative z-[1]">
                    <div className="flex justify-center mb-4">{game.icon}</div>
                    <h3 className="text-base sm:text-lg font-black mb-1 group-hover:text-fuchsia-200 transition-colors">{game.title}</h3>
                    <p className="text-white/40 text-xs font-medium">{game.desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- FINAL CTA ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-8 sm:p-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 via-transparent to-amber-500/5" />
              <div className="relative z-[1]">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[28px] sm:text-[48px] leading-[1.1] tracking-[-2px] font-black mb-4">
                  Ready To Test Your{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Connection?
                  </span>
                </h2>
                <p className="text-white/50 text-[15px] sm:text-[17px] max-w-6xl mx-auto mb-8 font-medium">
                  Take the Couple Quiz Challenge now and discover how well you really know each other.
                </p>
                <button
                  onClick={() => { resetGame(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  className="inline-flex items-center justify-center gap-3 px-10 h-[60px] sm:h-[70px] rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.08em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] transition-all duration-300"
                >
                  <Heart className="w-5 h-5 fill-white" />
                  Start Quiz Now
                </button>
              </div>
            </div>
          </div>
        </section>
        <SectionDivider />
      </main>

      {/* ---------- GLOBAL STYLES ---------- */}
      <style jsx global>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-12px) rotate(3deg); }
          50% { transform: translateY(-20px) rotate(0deg); }
          75% { transform: translateY(-8px) rotate(-3deg); }
        }
        @keyframes float-slow-delay {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-16px) rotate(-4deg); }
          50% { transform: translateY(-24px) rotate(0deg); }
          75% { transform: translateY(-10px) rotate(4deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
        @keyframes pulse-slow-delay {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.08); }
        }
        .animate-float { animation: float-slow 8s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
        .animate-float-slow-delay { animation: float-slow-delay 12s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-pulse-slow-delay { animation: pulse-slow-delay 8s ease-in-out infinite; }
      `}</style>
    </>
  );
}