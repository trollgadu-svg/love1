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
  Moon,
  Sun,
  Stars,
  MapPin,
  User,
  CalendarDays,
  ArrowLeft,
  ChevronRight,
  Quote,
  Menu,
  X,
} from "lucide-react";

/* ---------- INITIAL DATA ---------- */
const INITIALS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const PERSONALITY_DATA: Record<string, { personality: string; traits: string[]; emoji: string }> = {
  A: { personality: "People connected to the letter A are natural leaders — ambitious, confident, and inspiring. They approach relationships with passion and determination, always striving to create meaningful connections.", traits: ["Ambitious", "Confident", "Inspiring"], emoji: "🌟" },
  B: { personality: "Those with the initial B are warm-hearted and deeply intuitive. They value emotional connections and have a natural ability to create harmony in relationships.", traits: ["Warm-Hearted", "Intuitive", "Harmonious"], emoji: "💝" },
  C: { personality: "People connected to C are creative souls with vibrant energy. They bring artistry and imagination into relationships, making every moment feel magical and unique.", traits: ["Creative", "Vibrant", "Artistic"], emoji: "🎨" },
  D: { personality: "Those with initial D are dependable and grounded partners. Loyalty is their strongest virtue, and they build relationships on a foundation of trust and consistency.", traits: ["Dependable", "Grounded", "Loyal"], emoji: "🛡️" },
  E: { personality: "E-initialed individuals are compassionate communicators. They express love through words and gestures, and their empathetic nature makes them deeply understanding partners.", traits: ["Compassionate", "Communicative", "Empathetic"], emoji: "💬" },
  F: { personality: "People with initial F are free-spirited adventurers. They bring excitement and spontaneity to relationships, inspiring their partners to embrace life's beautiful moments.", traits: ["Free-Spirited", "Adventurous", "Spontaneous"], emoji: "🦋" },
  G: { personality: "Those connected to G are generous and giving souls. They find joy in making their partners happy and create relationships filled with warmth and abundance.", traits: ["Generous", "Giving", "Warm"], emoji: "🎁" },
  H: { personality: "H-initialed people are honest and humble partners. They value integrity above all and create safe, trusting spaces where love can flourish naturally.", traits: ["Honest", "Humble", "Trustworthy"], emoji: "🤝" },
  I: { personality: "Those with initial I are imaginative romantics. They see the world through a lens of possibility and bring endless creativity and wonder to their relationships.", traits: ["Imaginative", "Romantic", "Creative"], emoji: "✨" },
  J: { personality: "J-initialed individuals are joyful and magnetic. Their positive energy draws people in, and they light up every room with their warm, infectious spirit.", traits: ["Joyful", "Magnetic", "Positive"], emoji: "☀️" },
  K: { personality: "People with initial K are kind-hearted and deeply caring. They possess a gentle strength that makes them both nurturing and protective partners.", traits: ["Kind-Hearted", "Caring", "Gentle"], emoji: "💗" },
  L: { personality: "Those connected to L are loyal lovers who believe in forever. They invest deeply in relationships and are committed to building lasting, meaningful bonds.", traits: ["Loyal", "Committed", "Devoted"], emoji: "💎" },
  M: { personality: "People connected to the letter M often appear thoughtful, loyal and emotionally grounded. They value meaningful relationships and tend to build strong long-term connections.", traits: ["Thoughtful", "Loyal", "Grounded"], emoji: "🌙" },
  N: { personality: "N-initialed individuals are nurturing and intuitive. They have a natural gift for understanding their partner's needs and creating a safe, supportive environment.", traits: ["Nurturing", "Intuitive", "Supportive"], emoji: "🌿" },
  O: { personality: "Those with initial O are optimistic and open-hearted. They approach love with enthusiasm and believe in the power of positive energy to overcome any challenge.", traits: ["Optimistic", "Open-Hearted", "Enthusiastic"], emoji: "🌈" },
  P: { personality: "P-initialed people are passionate and playful. They bring excitement and joy to relationships while maintaining a deep emotional connection with their partner.", traits: ["Passionate", "Playful", "Emotional"], emoji: "🔥" },
  Q: { personality: "Those connected to Q are quietly confident and charismatic. They lead with grace and have a natural ability to make their partners feel truly special.", traits: ["Quietly Confident", "Charismatic", "Graceful"], emoji: "👑" },
  R: { personality: "R-initialed individuals are romantic realists. They balance dreamy romance with practical wisdom, creating relationships that are both magical and stable.", traits: ["Romantic", "Realistic", "Wise"], emoji: "💫" },
  S: { personality: "People with initial S are soulful and sensitive. They feel deeply and love passionately, creating profound emotional connections with their partners.", traits: ["Soulful", "Sensitive", "Passionate"], emoji: "🌊" },
  T: { personality: "T-initialed individuals are trustworthy and tender. They are the rock in their relationships — reliable, caring, and always there when needed.", traits: ["Trustworthy", "Tender", "Reliable"], emoji: "🏔️" },
  U: { personality: "Those with initial U are understanding and unique. They celebrate individuality in relationships and create space for both partners to grow.", traits: ["Understanding", "Unique", "Accepting"], emoji: "🌈" },
  V: { personality: "V-initialed people are vibrant and versatile. They bring colorful energy to relationships and adapt beautifully to life's changing seasons.", traits: ["Vibrant", "Versatile", "Colorful"], emoji: "✨" },
  W: { personality: "Those connected to W are wise and wonderful partners. They bring depth, insight, and a sense of wonder to every aspect of their relationships.", traits: ["Wise", "Wonderful", "Insightful"], emoji: "🌟" },
  X: { personality: "X-initialed individuals are extraordinary and expressive. They march to their own beat and inspire their partners to embrace their true selves.", traits: ["Extraordinary", "Expressive", "Unique"], emoji: "⭐" },
  Y: { personality: "People with initial Y are yearning and youthful at heart. They approach love with curiosity and enthusiasm, always seeking deeper connection.", traits: ["Yearning", "Youthful", "Curious"], emoji: "🌱" },
  Z: { personality: "Z-initialed people are zealous and dynamic. They pour their whole heart into relationships and inspire their partners with their unwavering passion.", traits: ["Zealous", "Dynamic", "Passionate"], emoji: "⚡" },
};

const ARCHETYPES = [
  { name: "The Loyal Companion", traits: ["Supportive", "Trustworthy", "Committed"], emoji: "🛡️" },
  { name: "The Adventurer", traits: ["Exciting", "Spontaneous", "Curious"], emoji: "🗺️" },
  { name: "The Romantic Dreamer", traits: ["Affectionate", "Creative", "Passionate"], emoji: "💭" },
  { name: "The Wise Intellectual", traits: ["Thoughtful", "Analytical", "Insightful"], emoji: "📚" },
];

const TIMELINE_EVENTS = [
  { time: "Today", icon: "💫" },
  { time: "New Opportunity", icon: "🌅" },
  { time: "Unexpected Connection", icon: "✨" },
  { time: "Growing Chemistry", icon: "🔥" },
  { time: "Meaningful Relationship", icon: "💖" },
];

const COSMIC_INSIGHTS = [
  { label: "Emotional Connection", value: "Strong Potential", color: "#D4AF37" },
  { label: "Communication", value: "Excellent Match", color: "#A855F7" },
  { label: "Shared Values", value: "Promising Alignment", color: "#FF4D8D" },
  { label: "Long-Term Potential", value: "High Possibility", color: "#D4AF37" },
];

const TRAITS = [
  { name: "Loyalty", desc: "Values commitment." },
  { name: "Communication", desc: "Prefers honest conversations." },
  { name: "Emotional Intelligence", desc: "Understands feelings deeply." },
  { name: "Ambition", desc: "Driven and motivated." },
  { name: "Humor", desc: "Enjoys lighthearted moments." },
  { name: "Romance", desc: "Expresses affection naturally." },
  { name: "Adventure", desc: "Seeks new experiences." },
];

const RELATIONSHIP_STATUSES = ["Single", "Talking Stage", "Dating", "Complicated", "Prefer Not To Say"];
const RELATIONSHIP_VALUES = ["Trust", "Loyalty", "Romance", "Adventure", "Communication"];

/* ---------- ALGORITHM ---------- */
function predictInitial(name: string, birthDate: string, status: string, value: string): string {
  let seed = 0;
  const n = name.trim().toLowerCase();
  for (let i = 0; i < n.length; i++) {
    seed += n.charCodeAt(i) * (i + 1);
  }

  // Add birth date influence
  const dateNum = parseInt(birthDate.replace(/-/g, "")) || 0;
  seed += dateNum % 1000;

  // Add status influence
  seed += status.length * 7;

  // Add value influence
  seed += value.length * 11;

  const index = Math.abs(seed) % 26;
  return INITIALS[index];
}

function calculateCompatibilityScore(name: string, initial: string): number {
  const n = name.trim().toLowerCase();
  let score = 0;

  // Name length contributes
  score += Math.min(20, n.length * 3);

  // First letter match
  if (n[0]?.toUpperCase() === initial) score += 25;

  // Vowel-consonant balance
  const vowels = "aeiou";
  const vCount = n.split("").filter((c) => vowels.includes(c)).length;
  score += Math.min(20, vCount * 5);

  // Initial energy
  const letterVal = initial.charCodeAt(0) - 65;
  score += Math.min(25, Math.round((letterVal / 26) * 25));

  // Add some magic
  score += Math.abs(n.length - initial.charCodeAt(0)) % 10;

  return Math.min(100, Math.max(1, score));
}

function generatePersonalMessage(initial: string, name: string, value: string): string {
  const messages = [
    `Your romantic journey is uniquely yours. The initial ${initial} represents a connection that may bring emotional growth, meaningful experiences and unforgettable moments. Keep your heart open to new possibilities.`,
    `The cosmos has aligned to reveal ${initial} as your soulmate's initial. This letter carries the energy of ${value.toLowerCase()} — a quality that will shape your future relationship in beautiful ways.`,
    `As the stars whisper your destiny, the letter ${initial} emerges as a symbol of the love that awaits you. Your journey toward ${value.toLowerCase()} and deep connection is just beginning.`,
    `The universe has spoken through the initial ${initial}. This is not just a letter — it is the beginning of a love story built on ${value.toLowerCase()}, trust, and timeless connection.`,
  ];
  const idx = Math.abs(name.length + initial.charCodeAt(0) + value.length) % messages.length;
  return messages[idx];
}

/* ---------- COMPONENTS ---------- */

const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`}>
    {icon}
  </div>
);

const GlassCard = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`relative overflow-hidden rounded-3xl md:rounded-[42px] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.4)] ${className}`}>
    <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
      <div className="absolute inset-0 rounded-[inherit]" style={{ background: "linear-gradient(to bottom, rgba(212,175,55,0.2), rgba(212,175,55,0.05), transparent)" }} />
    </div>
    <div className="absolute inset-0 rounded-[inherit]" style={{ background: "rgba(255,255,255,0.03)" }} />
    <div className="relative z-[1]">{children}</div>
  </div>
);

const CosmicBadge = ({ children }: { children: ReactNode }) => (
  <div className="inline-flex items-center gap-2 rounded-full border px-4 py-2 backdrop-blur-xl mb-4 md:mb-6" style={{ borderColor: "rgba(212,175,55,0.2)", background: "rgba(255,255,255,0.05)" }}>
    <Sparkles className="w-3 h-3 md:w-4 md:h-4" style={{ color: "#D4AF37" }} />
    <span className="text-[10px] uppercase tracking-[0.4em] md:text-xs font-medium" style={{ color: "rgba(212,175,55,0.8)" }}>
      {children}
    </span>
  </div>
);

const SectionTitle = ({ children, gradient = "from-[#D4AF37] via-[#FF4D8D] to-[#A855F7]" }: { children: ReactNode; gradient?: string }) => (
  <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight text-center mb-6 md:mb-10">
    <span className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>{children}</span>
  </h2>
);

const LoadingDots = () => {
  const [dots, setDots] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setDots((d) => (d + 1) % 4), 400);
    return () => clearInterval(interval);
  }, []);
  return <span>{".".repeat(dots)}</span>;
};

/* ---------- MAIN PAGE ---------- */
export default function SoulmateInitialPredictorPage() {
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [status, setStatus] = useState("");
  const [value, setValue] = useState("");
  const [step, setStep] = useState<"inputs" | "loading" | "result">("inputs");
  const [predictedInitial, setPredictedInitial] = useState("");
  const [loadingPhase, setLoadingPhase] = useState(0);
  const [showInitial, setShowInitial] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const resultRef = useRef<HTMLDivElement>(null);

  const loadingPhases = [
    "Analyzing Personality",
    "Reading Romantic Energy",
    "Exploring Destiny Patterns",
    "Finding Your Match",
    "Prediction Ready",
  ];

  const handleBeginJourney = () => {
    if (!name.trim() || !birthDate || !status || !value) return;
    setStep("loading");
    setShowInitial(false);

    let phase = 0;
    setLoadingPhase(0);

    const phaseInterval = setInterval(() => {
      phase++;
      if (phase < loadingPhases.length) {
        setLoadingPhase(phase);
      } else {
        clearInterval(phaseInterval);
        const initial = predictInitial(name, birthDate, status, value);
        setPredictedInitial(initial);
        setStep("result");

        setTimeout(() => {
          setShowInitial(true);
          resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 300);
      }
    }, 700);

    // Safety timeout
    setTimeout(() => {
      clearInterval(phaseInterval);
      if (phase < loadingPhases.length) {
        const initial = predictInitial(name, birthDate, status, value);
        setPredictedInitial(initial);
        setStep("result");
        setTimeout(() => {
          setShowInitial(true);
          resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 300);
      }
    }, 4000);
  };

  const resetAll = () => {
    setName("");
    setBirthDate("");
    setStatus("");
    setValue("");
    setStep("inputs");
    setPredictedInitial("");
    setShowInitial(false);
  };

  const handleShare = (platform?: string) => {
    const shareText = `✨ My predicted soulmate initial is ${predictedInitial} ✨\n\nDiscover yours on LoveVerse.`;
    const url = "https://www.myloveverse.com/love-tools/soulmate-initial-predictor";

    if (platform === "whatsapp") {
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText + "\n\n" + url)}`, "_blank");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(shareText)}&u=${encodeURIComponent(url)}`, "_blank");
    } else if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText + "\n\n" + url)}`, "_blank");
    } else if (platform === "telegram") {
      window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(shareText)}`, "_blank");
    } else {
      navigator.clipboard.writeText(shareText + "\n\n" + url).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(() => {
        navigator.clipboard.writeText(shareText + "\n\n" + url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const personalityData = predictedInitial ? PERSONALITY_DATA[predictedInitial] : null;
  const compatibilityScore = predictedInitial ? calculateCompatibilityScore(name, predictedInitial) : 0;
  const archetype = ARCHETYPES[Math.abs((name.length + (predictedInitial?.charCodeAt(0) || 0)) % ARCHETYPES.length)];
  const personalMessage = predictedInitial ? generatePersonalMessage(predictedInitial, name, value) : "";

  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Soulmate Initial Predictor",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description: "Reveal your soulmate's predicted initial and unlock a personalized love destiny reading. Discover romantic insights, personality matches and future relationship possibilities with LoveVerse.",
            url: "https://www.myloveverse.com/love-tools/soulmate-initial-predictor",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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
              { "@type": "ListItem", position: 3, name: "Soulmate Initial Predictor", item: "https://www.myloveverse.com/love-tools/soulmate-initial-predictor" },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Use the Soulmate Initial Predictor",
            description: "Follow these simple steps to discover your soulmate's predicted initial.",
            step: [
              { "@type": "HowToStep", position: 1, name: "Enter Your Name", text: "Type your first name into the input field." },
              { "@type": "HowToStep", position: 2, name: "Enter Birth Date", text: "Select your birth date for personalized predictions." },
              { "@type": "HowToStep", position: 3, name: "Choose Relationship Status", text: "Select your current relationship status." },
              { "@type": "HowToStep", position: 4, name: "Choose Relationship Value", text: "Select your biggest relationship value." },
              { "@type": "HowToStep", position: 5, name: "Begin Prediction Journey", text: "Click the button and wait for your soulmate initial reveal." },
            ],
          }),
        }}
      />

      <main className="relative overflow-hidden text-white min-h-screen" style={{ background: "#040814" }}>
        {/* ===== CONSTELLATION STARS BG ===== */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Floating elements */}
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: "rgba(212,175,55,0.3)", fill: "rgba(212,175,55,0.1)" }} />} className="top-[5%] left-[3%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-5 sm:h-5" style={{ color: "rgba(168,85,247,0.2)" }} />} className="top-[10%] right-[6%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<Heart className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: "rgba(255,77,141,0.15)" }} />} className="top-[18%] left-[15%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: "rgba(212,175,55,0.2)" }} />} className="top-[25%] left-[12%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Diamond className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: "rgba(212,175,55,0.15)" }} />} className="top-[35%] right-[3%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<Crown className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: "rgba(212,175,55,0.2)" }} />} className="top-[42%] left-[5%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-5 sm:h-5" style={{ color: "rgba(255,255,255,0.1)", fill: "rgba(255,255,255,0.05)" }} />} className="top-[50%] left-[2%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Heart className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: "rgba(255,77,141,0.15)" }} />} className="top-[55%] right-[10%] animate-float-slow-delay hidden md:block" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: "rgba(168,85,247,0.2)" }} />} className="top-[65%] left-[20%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Moon className="w-3 h-3 sm:w-5 sm:h-5" style={{ color: "rgba(212,175,55,0.2)" }} />} className="top-[70%] right-[8%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: "rgba(168,85,247,0.2)" }} />} className="top-[80%] right-[4%] animate-float-slow-delay hidden md:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: "rgba(212,175,55,0.15)" }} />} className="top-[90%] left-[15%] animate-float-slow hidden sm:block" />

          {/* Gradient orbs */}
          <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px]" style={{ background: "rgba(212,175,55,0.06)", filter: "blur(120px)" }} />
          <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px]" style={{ background: "rgba(168,85,247,0.06)", filter: "blur(120px)" }} />
          <div className="absolute top-[30%] left-[35%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px]" style={{ background: "rgba(212,175,55,0.04)", filter: "blur(100px)" }} />
        </div>

        {/* ========== HERO SECTION ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 pt-16 pb-10">
          <div className="max-w-6xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-center">
              {/* LEFT */}
              <div className="text-center lg:text-left">
                <CosmicBadge>LoveVerse Destiny Experience</CosmicBadge>

                <h1 className="text-[2.5rem] sm:text-5xl md:text-7xl lg:text-8xl xl:text-[100px] font-black tracking-[-0.04em] leading-[0.9] mb-3 sm:mb-4">
                  <span className="text-white">Soulmate Initial</span>
                  <br />
                  <span className="bg-gradient-to-r from-[#D4AF37] via-[#FF4D8D] to-[#A855F7] bg-clip-text text-transparent">
                    Predictor
                  </span>
                </h1>

                <p className="text-sm sm:text-lg md:text-xl text-white/60 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium mb-2 sm:mb-3">
                  Find the first letter of your soulmate, explore soulmate initials compatibility, and reveal your romantic destiny with a playful free prediction.
                </p>
                <p className="text-xs sm:text-sm text-white/40 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium mb-6 sm:mb-8">
                  Enter your details and begin a beautifully crafted journey into love, compatibility and future relationship possibilities.
                </p>

                <button
                  onClick={() => {
                    document.getElementById("inputs-section")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[0.15em] transition-all duration-500 hover:scale-105 shadow-[0_0_40px_rgba(212,175,55,0.3)]"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #A855F7)",
                    color: "#000",
                  }}
                >
                  <Sparkles className="w-4 h-4" />
                  Reveal My Soulmate Initial
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                {/* Trust indicators */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-6 mt-6 sm:mt-8 text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: "#D4AF37" }} />
                    Free to Use
                  </span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <Zap className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: "#A855F7" }} />
                    Instant Results
                  </span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: "#FF4D8D" }} />
                    Entertainment
                  </span>
                </div>
              </div>

              {/* RIGHT - Preview Card */}
              <div className="max-w-md mx-auto lg:mx-0 lg:ml-auto w-full block">
                <div className="relative overflow-hidden rounded-3xl border p-8 text-center backdrop-blur-2xl" style={{ borderColor: "rgba(212,175,55,0.15)", background: "rgba(255,255,255,0.03)" }}>
                  <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                    <div className="absolute inset-0 rounded-[inherit]" style={{ background: "linear-gradient(to bottom, rgba(212,175,55,0.2), rgba(168,85,247,0.1), transparent)" }} />
                  </div>
                  <div className="relative z-[2]">
                    <p className="text-[10px] font-black tracking-[0.3em] uppercase mb-6" style={{ color: "rgba(212,175,55,0.6)" }}>
                      ━━━━━━━━━━━━━━━━━━━
                    </p>
                    <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.2)" }}>
                      <Moon className="w-8 h-8" style={{ color: "#D4AF37" }} />
                    </div>
                    <p className="text-xs font-bold tracking-wider uppercase mb-2" style={{ color: "rgba(212,175,55,0.7)" }}>
                      Your Soulmate Initial
                    </p>
                    <p className="text-[120px] font-black leading-none mb-2 bg-gradient-to-r from-[#D4AF37] via-[#FF4D8D] to-[#A855F7] bg-clip-text text-transparent">
                      ?
                    </p>
                    <p className="text-sm text-white/40">Complete the journey to reveal</p>
                    <p className="text-[10px] font-black tracking-[0.3em] uppercase mt-6" style={{ color: "rgba(212,175,55,0.6)" }}>
                      ━━━━━━━━━━━━━━━━━━━
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Scroll indicator */}
            <div className="flex flex-col items-center mt-8 sm:mt-12 animate-bounce">
              <div className="w-[1px] h-8 sm:h-10" style={{ background: "linear-gradient(to bottom, rgba(212,175,55,0.4), transparent)" }} />
            </div>
          </div>
        </section>

        {/* ========== INPUTS SECTION ========== */}
        <section id="inputs-section" className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20 scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-5 sm:p-10 md:p-14">
              <div className="text-center mb-6 sm:mb-10">
                <CosmicBadge>Destiny Input Experience</CosmicBadge>
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight mt-3 sm:mt-4">
                  <span className="bg-gradient-to-r from-[#D4AF37] via-[#FF4D8D] to-[#A855F7] bg-clip-text text-transparent">
                    Enter Your Details
                  </span>
                </h2>
                <p className="text-white/40 text-xs sm:text-sm mt-1 sm:mt-2">Each answer shapes your unique destiny prediction</p>
              </div>

              <div className="space-y-4 sm:space-y-6">
                {/* Input 1: Name */}
                <div>
                  <label className="block text-white/50 text-xs font-bold uppercase tracking-wider mb-1.5 sm:mb-2">
                    <User className="w-3.5 h-3.5 inline mr-1.5" style={{ color: "#D4AF37" }} />
                    Your First Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your first name"
                    className="w-full px-4 sm:px-5 h-[48px] sm:h-[52px] rounded-2xl text-white text-sm sm:text-base font-medium placeholder:text-white/20 focus:outline-none transition-all duration-300"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#fff" }}
                    onFocus={(e) => { e.target.style.borderColor = "rgba(212,175,55,0.4)"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.background = "rgba(255,255,255,0.04)"; }}
                  />
                </div>

                {/* Input 2: Birth Date */}
                <div>
                  <label className="block text-white/50 text-xs font-bold uppercase tracking-wider mb-1.5 sm:mb-2">
                    <CalendarDays className="w-3.5 h-3.5 inline mr-1.5" style={{ color: "#A855F7" }} />
                    Birth Date
                  </label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full px-4 sm:px-5 h-[48px] sm:h-[52px] rounded-2xl text-white text-sm sm:text-base font-medium focus:outline-none transition-all duration-300"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#fff", colorScheme: "dark" }}
                    onFocus={(e) => { e.target.style.borderColor = "rgba(212,175,55,0.4)"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.background = "rgba(255,255,255,0.04)"; }}
                  />
                </div>

                {/* Input 3: Relationship Status */}
                <div>
                  <label className="block text-white/50 text-xs font-bold uppercase tracking-wider mb-1.5 sm:mb-2">
                    <Heart className="w-3.5 h-3.5 inline mr-1.5" style={{ color: "#FF4D8D" }} />
                    Relationship Status
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                    {RELATIONSHIP_STATUSES.map((s) => (
                      <button
                        key={s}
                        onClick={() => setStatus(s)}
                        className="px-2 sm:px-3 py-2.5 sm:py-3 rounded-2xl text-[10px] sm:text-sm font-bold uppercase tracking-wider transition-all duration-300"
                        style={{
                          background: status === s ? "rgba(212,175,55,0.15)" : "rgba(255,255,255,0.04)",
                          border: `1px solid ${status === s ? "rgba(212,175,55,0.4)" : "rgba(255,255,255,0.08)"}`,
                          color: status === s ? "#D4AF37" : "rgba(255,255,255,0.6)",
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input 4: Relationship Value */}
                <div>
                  <label className="block text-white/50 text-xs font-bold uppercase tracking-wider mb-1.5 sm:mb-2">
                    <Star className="w-3.5 h-3.5 inline mr-1.5" style={{ color: "#D4AF37" }} />
                    Biggest Relationship Value
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                    {RELATIONSHIP_VALUES.map((v) => (
                      <button
                        key={v}
                        onClick={() => setValue(v)}
                        className="px-2 sm:px-3 py-2.5 sm:py-3 rounded-2xl text-[10px] sm:text-sm font-bold uppercase tracking-wider transition-all duration-300"
                        style={{
                          background: value === v ? "rgba(168,85,247,0.15)" : "rgba(255,255,255,0.04)",
                          border: `1px solid ${value === v ? "rgba(168,85,247,0.4)" : "rgba(255,255,255,0.08)"}`,
                          color: value === v ? "#A855F7" : "rgba(255,255,255,0.6)",
                        }}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={handleBeginJourney}
                  disabled={!name.trim() || !birthDate || !status || !value}
                  className="w-full inline-flex items-center justify-center gap-3 px-6 sm:px-8 h-[50px] sm:h-[56px] rounded-full font-black tracking-[0.08em] uppercase text-xs sm:text-sm transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 mt-3 sm:mt-4"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #A855F7)",
                    color: "#000",
                    boxShadow: "0 10px 30px rgba(212,175,55,0.25)",
                  }}
                >
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                  Begin Prediction Journey
                </button>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== LOADING SECTION ========== */}
        {step === "loading" && (
          <section className="relative px-4 sm:px-6 lg:px-10 pb-20">
            <div className="max-w-6xl mx-auto">
              <GlassCard className="p-8 sm:p-16 text-center">
                {/* Animated cosmic circle */}
                <div className="relative w-28 h-28 sm:w-40 sm:h-40 mx-auto mb-6 sm:mb-8">
                  <div className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ background: "rgba(212,175,55,0.3)" }} />
                  <div className="absolute inset-0 rounded-full animate-spin border-4 border-t-transparent" style={{ borderColor: "rgba(212,175,55,0.3) rgba(168,85,247,0.3) rgba(255,77,141,0.3) transparent", animationDuration: "3s" }} />
                  <div className="absolute inset-4 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.03)" }}>
                    <Moon className="w-8 h-8 sm:w-12 sm:h-12" style={{ color: "#D4AF37" }} />
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  {loadingPhases.map((phase, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 transition-all duration-500"
                      style={{
                        opacity: idx === loadingPhase ? 1 : idx < loadingPhase ? 0.5 : 0.2,
                        transform: `translateX(${idx === loadingPhase ? 0 : idx < loadingPhase ? -10 : 10}px)`,
                      }}
                    >
                      <div
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm shrink-0"
                        style={{
                          background: idx <= loadingPhase ? "linear-gradient(135deg, #D4AF37, #A855F7)" : "rgba(255,255,255,0.05)",
                          color: idx <= loadingPhase ? "#000" : "rgba(255,255,255,0.3)",
                        }}
                      >
                        {idx < loadingPhase ? "✓" : idx === loadingPhase ? "⟡" : "○"}
                      </div>
                      <span className="font-bold text-xs sm:text-sm" style={{ color: idx === loadingPhase ? "#fff" : idx < loadingPhase ? "rgba(212,175,55,0.7)" : "rgba(255,255,255,0.3)" }}>
                        {phase}{idx === loadingPhase && <LoadingDots />}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-6 sm:mt-8 text-xs" style={{ color: "rgba(212,175,55,0.6)" }}>Calculating cosmic alignment...</p>
              </GlassCard>
            </div>
          </section>
        )}

        {/* ========== RESULT SECTION ========== */}
        {step === "result" && predictedInitial && (
          <section ref={resultRef} className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20 scroll-mt-20">
            <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
              {/* MAIN RESULT CARD */}
              <GlassCard className="p-6 sm:p-12 md:p-16 text-center">
                <CosmicBadge>Your Destiny Revealed</CosmicBadge>

                {/* Initial Reveal */}
                <div className="my-6 sm:my-12">
                  <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] mb-3 sm:mb-4" style={{ color: "rgba(212,175,55,0.6)" }}>
                    Your Soulmate Initial
                  </p>
                  <div className="relative inline-block" style={{ filter: showInitial ? "none" : "blur(20px)" }}>
                  {showInitial ? (
                      <p className="text-[80px] sm:text-[140px] md:text-[180px] lg:text-[220px] font-black leading-none bg-gradient-to-r from-[#D4AF37] via-[#FF4D8D] to-[#A855F7] bg-clip-text text-transparent animate-glow">
                        {predictedInitial}
                      </p>
                    ) : (
                      <p className="text-[80px] sm:text-[140px] md:text-[180px] lg:text-[220px] font-black leading-none text-white/10">
                        ?
                      </p>
                    )}
                  </div>

                  {showInitial && (
                    <div className="animate-fadeIn">
                      <p className="text-base sm:text-xl mt-3 sm:mt-4 font-light italic" style={{ color: "rgba(212,175,55,0.8)" }}>
                        ✦ A mysterious connection awaits ✦
                      </p>
                      <p className="text-sm sm:text-base mt-1 sm:mt-2 text-white/50">
                        Your predicted soulmate initial is <strong style={{ color: "#D4AF37" }}>{predictedInitial}</strong>.
                      </p>
                    </div>
                  )}
                </div>

                {/* Compatibility Score */}
                {showInitial && (
                  <div className="animate-fadeIn mt-6 sm:mt-8 pt-6 sm:pt-8 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                    <div className="inline-flex items-center gap-3 px-4 sm:px-6 py-3 sm:py-4 rounded-2xl backdrop-blur-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(212,175,55,0.15)" }}>
                      <div className="text-center">
                        <div className="flex items-center justify-center">
                          <span className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-[#D4AF37] via-[#FF4D8D] to-[#A855F7] bg-clip-text text-transparent">
                            {compatibilityScore}%
                          </span>
                        </div>
                        <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1" style={{ color: "rgba(212,175,55,0.6)" }}>
                          Cosmic Match Potential
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </GlassCard>

              {/* SOULMATE PERSONALITY READING */}
              {showInitial && personalityData && (
                <GlassCard className="p-6 sm:p-12">
                  <div className="text-center mb-6 sm:mb-8">
                    <CosmicBadge>Soulmate Personality Reading</CosmicBadge>
                    <h3 className="text-xl sm:text-3xl font-black mt-3 sm:mt-4">
                      <span className="bg-gradient-to-r from-[#D4AF37] to-[#A855F7] bg-clip-text text-transparent">
                        Initial {predictedInitial} — {personalityData.emoji}
                      </span>
                    </h3>
                  </div>

                  <div className="max-w-6xl mx-auto">
                    <p className="text-white/70 text-sm sm:text-base leading-relaxed text-center mb-4 sm:mb-6">
                      {personalityData.personality}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                      {personalityData.traits.map((trait, idx) => (
                        <span
                          key={idx}
                          className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider"
                          style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.2)", color: "#D4AF37" }}
                        >
                          {trait}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 sm:mt-8 p-4 sm:p-6 rounded-2xl" style={{ background: "rgba(168,85,247,0.05)", border: "1px solid rgba(168,85,247,0.1)" }}>
                      <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-2" style={{ color: "#A855F7" }}>Romantic Energy</p>
                      <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                        Your future relationship may be built on trust, communication and emotional security. The energy of {predictedInitial} brings depth and meaning to your love journey.
                      </p>
                    </div>
                  </div>
                </GlassCard>
              )}

              {/* SOULMATE ARCHETYPE */}
              {showInitial && (
                <GlassCard className="p-6 sm:p-12">
                  <div className="text-center mb-6 sm:mb-8">
                    <CosmicBadge>Soulmate Archetype</CosmicBadge>
                  </div>
                  <div className="max-w-md mx-auto p-6 sm:p-8 rounded-3xl text-center" style={{ background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.15)" }}>
                    <span className="text-3xl sm:text-5xl block mb-3 sm:mb-4">{archetype.emoji}</span>
                    <h4 className="text-lg sm:text-2xl font-black mb-2 sm:mb-3" style={{ color: "#D4AF37" }}>{archetype.name}</h4>
                    <div className="flex flex-wrap justify-center gap-2">
                      {archetype.traits.map((t, idx) => (
                        <span key={idx} className="px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.7)" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              )}

              {/* LOVE DESTINY TIMELINE */}
              {showInitial && (
                <GlassCard className="p-6 sm:p-12">
                  <div className="text-center mb-6 sm:mb-8">
                    <CosmicBadge>Love Destiny Timeline</CosmicBadge>
                  </div>
                  <div className="max-w-md mx-auto space-y-0">
                    {TIMELINE_EVENTS.map((event, idx) => (
                      <div key={idx} className="flex items-start gap-3 sm:gap-4">
                        <div className="flex flex-col items-center">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-base sm:text-lg shrink-0" style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.2)" }}>
                            {event.icon}
                          </div>
                          {idx < TIMELINE_EVENTS.length - 1 && (
                            <div className="w-[1px] h-6 sm:h-8" style={{ background: "linear-gradient(to bottom, rgba(212,175,55,0.3), rgba(168,85,247,0.3))" }} />
                          )}
                        </div>
                        <div className="py-1 sm:py-2">
                          <p className="font-bold text-sm sm:text-base text-white/80">{event.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-center text-[10px] sm:text-xs mt-4 sm:mt-6 text-white/40 italic">* For entertainment purposes only</p>
                </GlassCard>
              )}

              {/* COSMIC COMPATIBILITY INSIGHTS */}
              {showInitial && (
                <GlassCard className="p-6 sm:p-12">
                  <div className="text-center mb-6 sm:mb-8">
                    <CosmicBadge>Cosmic Compatibility Insights</CosmicBadge>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {COSMIC_INSIGHTS.map((insight, idx) => (
                      <div key={idx} className="p-4 sm:p-5 rounded-2xl text-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                        <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-2 text-white/40">{insight.label}</p>
                        <p className="font-black text-base sm:text-lg" style={{ color: insight.color }}>{insight.value}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              )}

              {/* SOULMATE TRAITS */}
              {showInitial && (
                <GlassCard className="p-6 sm:p-12">
                  <div className="text-center mb-6 sm:mb-8">
                    <CosmicBadge>Soulmate Traits</CosmicBadge>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                    {TRAITS.map((trait, idx) => (
                      <div key={idx} className="p-3 sm:p-4 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                        <p className="font-bold text-xs sm:text-sm mb-0.5 sm:mb-1" style={{ color: "#D4AF37" }}>{trait.name}</p>
                        <p className="text-[10px] sm:text-xs text-white/50">{trait.desc}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              )}

              {/* MYSTICAL DESTINY MESSAGE */}
              {showInitial && (
                <GlassCard className="p-6 sm:p-12 text-center">
                  <CosmicBadge>Mystical Destiny Message</CosmicBadge>
                  <div className="max-w-xl mx-auto mt-4 sm:mt-6 p-5 sm:p-8 rounded-3xl" style={{ background: "rgba(212,175,55,0.04)", border: "1px solid rgba(212,175,55,0.1)" }}>
                    <Quote className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-3 sm:mb-4" style={{ color: "rgba(212,175,55,0.3)" }} />
                    <p className="text-white/70 text-sm sm:text-base leading-relaxed italic">
                      {personalMessage}
                    </p>
                  </div>
                </GlassCard>
              )}

              {/* SHARE SECTION */}
              {showInitial && (
                <GlassCard className="p-6 sm:p-12 text-center">
                  <CosmicBadge>Share Your Result</CosmicBadge>
                  <p className="text-white/50 text-xs sm:text-sm mt-1 sm:mt-2 mb-4 sm:mb-6">
                    My predicted soulmate initial is {predictedInitial} ✨
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                    <button onClick={() => handleShare("whatsapp")} className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 h-[38px] sm:h-[44px] rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105" style={{ background: "rgba(37,211,102,0.15)", border: "1px solid rgba(37,211,102,0.3)", color: "#25D366" }}>
                      <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                      WhatsApp
                    </button>
                    <button onClick={() => handleShare("facebook")} className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 h-[38px] sm:h-[44px] rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105" style={{ background: "rgba(59,89,152,0.15)", border: "1px solid rgba(59,89,152,0.3)", color: "#3B5998" }}>
                      <Facebook className="w-3 h-3 sm:w-4 sm:h-4" />
                      Facebook
                    </button>
                    <button onClick={() => handleShare("twitter")} className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 h-[38px] sm:h-[44px] rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105" style={{ background: "rgba(29,161,242,0.15)", border: "1px solid rgba(29,161,242,0.3)", color: "#1DA1F2" }}>
                      <Twitter className="w-3 h-3 sm:w-4 sm:h-4" />
                      X
                    </button>
                    <button onClick={() => handleShare("telegram")} className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 h-[38px] sm:h-[44px] rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105" style={{ background: "rgba(0,136,204,0.15)", border: "1px solid rgba(0,136,204,0.3)", color: "#0088CC" }}>
                      <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                      Telegram
                    </button>
                    <button onClick={() => handleShare()} className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 h-[38px] sm:h-[44px] rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105" style={{ background: "rgba(212,175,55,0.15)", border: "1px solid rgba(212,175,55,0.3)", color: "#D4AF37" }}>
                      {copied ? <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" /> : <Link className="w-3 h-3 sm:w-4 sm:h-4" />}
                      {copied ? "Copied!" : "Copy Link"}
                    </button>
                  </div>

                  {/* Reset Button */}
                  <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                    <button
                      onClick={resetAll}
                      className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 h-[44px] sm:h-[52px] rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105"
                      style={{ border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.7)" }}
                    >
                      <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4" />
                      Try Again
                    </button>
                  </div>
                </GlassCard>
              )}
            </div>
          </section>
        )}

        {/* ========== SEO CONTENT SECTION 1 ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-12 md:p-16">
              <h2 className="text-xl sm:text-3xl md:text-4xl font-black tracking-tight mb-4 sm:mb-6">
                <span className="bg-gradient-to-r from-[#D4AF37] via-[#FF4D8D] to-[#A855F7] bg-clip-text text-transparent">
                  What Is A Soulmate Initial Predictor?
                </span>
              </h2>
              <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm leading-relaxed text-white/50">
                <p>A <strong className="text-white/80">Soulmate Initial Predictor</strong> is an entertaining and mystical tool designed to predict the first initial of your future soulmate. Unlike random letter generators, LoveVerse's <strong className="text-white/80">soulmate initial test</strong> creates a personalized destiny experience by analyzing the information you provide—your name, birth date, relationship status, and relationship values—to generate a uniquely meaningful prediction.</p>
                
                <p>This <strong className="text-white/80">future partner initial predictor</strong> combines cosmic-inspired algorithms with personality insights to deliver more than just a letter. It provides a complete <strong className="text-white/80">soulmate name predictor</strong> experience that includes personality readings, archetype analysis, love destiny timelines, cosmic compatibility insights, and mystical messages tailored to your predicted initial.</p>
                
                <p>What makes this <strong className="text-white/80">future love predictor</strong> special is the depth of the experience. While other tools simply generate a letter and move on, LoveVerse offers a comprehensive journey that explores the personality traits associated with each initial, the romantic energy you might share, and the type of soulmate you're destined to meet. The <strong className="text-white/80">soulmate calculator</strong> goes beyond surface-level predictions to create a narrative that feels personal and meaningful.</p>
                
                <p>As a popular <strong className="text-white/80">soulmate quiz</strong> and <strong className="text-white/80">love prediction test</strong>, this tool taps into the universal curiosity about future relationships. Whether you're single and wondering who you might meet, in a relationship and curious about cosmic connections, or simply exploring for fun, the <strong className="text-white/80">romantic destiny quiz</strong> offers an engaging way to think about love and compatibility.</p>
                
                <p>The <strong className="text-white/80">future relationship predictor</strong> uses a multi-factor algorithm that considers:</p>
                <ul className="space-y-1.5 sm:space-y-2 pl-3 sm:pl-4">
                  {[
                    "Name energy and letter patterns that create unique vibrational signatures",
                    "Birth date influences based on cosmic and numerological principles",
                    "Relationship status context to frame your prediction in your current life phase",
                    "Personal values alignment that shapes the type of partner you attract",
                    "Archetypal patterns that reveal the fundamental nature of your soulmate connection",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-1.5 sm:gap-2">
                      <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 mt-0.5 shrink-0" style={{ color: "#D4AF37" }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 sm:mt-6 p-4 sm:p-5 rounded-2xl" style={{ background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.1)" }}>
                  <p className="text-[10px] sm:text-xs italic text-white/40">
                    This predictor is designed for entertainment purposes only and should not be considered a scientific or psychic prediction. It's a fun way to explore the possibilities of love and connection.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== SEO CONTENT SECTION 2 ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-12 md:p-16">
              <h2 className="text-xl sm:text-3xl md:text-4xl font-black tracking-tight mb-4 sm:mb-6">
                <span className="bg-gradient-to-r from-[#D4AF37] via-[#FF4D8D] to-[#A855F7] bg-clip-text text-transparent">
                  Why People Love Soulmate Predictions
                </span>
              </h2>
              <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm leading-relaxed text-white/50">
                <p>There's something magical about the idea of discovering who your future partner might be. <strong className="text-white/80">Soulmate predictions</strong> tap into a universal human curiosity about love, connection, and destiny. Here's why millions of people around the world are drawn to tools like the <strong className="text-white/80">future partner test</strong> and <strong className="text-white/80">who is my soulmate</strong> experiences.</p>

                <p><strong className="text-white/80">Curiosity and Hope:</strong> At the heart of every soulmate prediction tool is the beautiful human desire to understand our romantic future. The question <strong className="text-white/80">"who is my soulmate"</strong> is one of the most asked questions about love, and tools like our initial predictor provide a fun, engaging way to explore that curiosity.</p>

                <p><strong className="text-white/80">Relationship Exploration:</strong> Whether you're single, dating, or in a committed relationship, exploring your soulmate initial can spark meaningful conversations. Single people might use it as a <strong className="text-white/80">love prediction test</strong> to get excited about future possibilities, while couples can use it as a fun activity to deepen their connection.</p>

                <p><strong className="text-white/80">Romance and Entertainment:</strong> Life can be serious, and sometimes we need a little magic. The <strong className="text-white/80">romantic destiny quiz</strong> experience provides a delightful escape into a world of cosmic connections, personality insights, and romantic possibilities. It's entertainment that feeds the heart and imagination.</p>

                <p><strong className="text-white/80">Personality Discovery:</strong> The <strong className="text-white/80">future relationship predictor</strong> doesn't just generate a letter—it explores the personality traits, archetypes, and emotional energies associated with that initial. This adds a layer of depth and personalization that makes the experience feel meaningful and insightful.</p>

                <p><strong className="text-white/80">Self-Discovery:</strong> By asking about your values, relationship status, and preferences, the experience becomes as much about understanding yourself as it is about predicting your future partner. This self-reflective aspect makes the <strong className="text-white/80">soulmate initial test</strong> a journey of personal insight as well as romantic curiosity.</p>

                <p><strong className="text-white/80">Shareability:</strong> In the age of social media, finding out your soulmate initial is a perfect shareable moment. "My predicted soulmate initial is M ✨" is the kind of fun, engaging content that sparks conversations, invites friends to try it themselves, and creates viral moments. The <strong className="text-white/80">soulmate calculator</strong> results are designed to be visually stunning and easy to share across WhatsApp, Instagram, Facebook, X, and Telegram.</p>

                <p><strong className="text-white/80">Future Possibilities:</strong> There's something inherently hopeful about looking toward the future. The <strong className="text-white/80">future partner test</strong> frames romantic possibilities in a positive, exciting light. It reminds us that love is full of beautiful possibilities and that the best chapters of our love stories may still be waiting to be written.</p>

                <p><strong className="text-white/80">Cosmic Connection:</strong> Many people find comfort and excitement in the idea that the universe plays a role in bringing soulmates together. The cosmic theme of our predictor—with its constellation backgrounds, golden glow animations, and mystical glassmorphism design—creates an atmosphere that feels both luxurious and spiritually meaningful.</p>

                <p>Ultimately, people love <strong className="text-white/80">soulmate predictions</strong> because they combine entertainment, hope, personality exploration, and sharing in a beautifully packaged experience. It's not about taking the result too seriously—it's about enjoying the journey, sparking conversations, and keeping your heart open to love's beautiful possibilities.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== FAQ SECTION ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-12 md:p-16">
              <SectionTitle>Frequently Asked Questions</SectionTitle>

              <div className="space-y-2 sm:space-y-3">
                {[
                  { q: "Is the Soulmate Initial Predictor accurate?", a: "This tool is designed for entertainment and fun. The prediction is generated based on a creative algorithm that considers your name, birth date, relationship status, and values to create a personalized result. While it's not scientifically validated, many users find the insights surprisingly thoughtful and enjoy sharing their results with friends." },
                  { q: "How is the initial generated?", a: "The prediction uses a fun algorithm based on the information you provide. It combines name energy analysis, birth date numerology, relationship context, and personal values to calculate a personalized soulmate initial. Each factor contributes uniquely to create a result that feels tailored to you." },
                  { q: "Can I get a different result?", a: "Yes. Results may vary based on the information you provide. If you use different details—such as your full name instead of your first name, or a different relationship status—you may receive a different prediction. We encourage you to try multiple times for fun and see which initial resonates with you." },
                  { q: "Is my data stored?", a: "No. The Soulmate Initial Predictor processes all information entirely in your browser. We do not store, save, or transmit any of the personal information you enter. Your privacy is completely protected, and you can use the tool with complete peace of mind." },
                  { q: "Can I share my result?", a: "Absolutely! In fact, we encourage it. The whole experience is designed to be shared. Use our built-in sharing buttons to post your result on WhatsApp, Instagram Stories, Facebook, X (Twitter), or Telegram. You can also copy the link to share anywhere. Your friends will love discovering their own soulmate initials." },
                  { q: "Is the tool free?", a: "Yes. The Soulmate Initial Predictor is completely free to use. There are no hidden charges, subscription fees, or limitations. Simply visit LoveVerse, enter your details, and discover your predicted soulmate initial instantly. No registration or login required." },
                  { q: "How is this different from other soulmate initials generators?", a: "Most soulmate predictors simply give you a letter and say 'done.' LoveVerse offers a complete luxury destiny experience: a prediction reveal animation, personalized personality reading, soulmate archetype analysis, love destiny timeline, cosmic compatibility insights, soulmate traits, and a mystical destiny message. It's a comprehensive romantic journey, not just a letter generator." },
                ].map((faq, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl overflow-hidden transition-all duration-300"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    <button
                      onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                      className="w-full flex items-center justify-between p-3 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300"
                    >
                      <span className="text-xs sm:text-base font-bold pr-3 sm:pr-4 text-white/70">{faq.q}</span>
                      <span className="text-base sm:text-lg shrink-0 transition-transform duration-300" style={{ color: "#D4AF37", transform: activeFaq === idx ? "rotate(45deg)" : "rotate(0deg)" }}>
                        +
                      </span>
                    </button>
                    <div
                      className="overflow-hidden transition-all duration-300"
                      style={{ maxHeight: activeFaq === idx ? "300px" : "0px", opacity: activeFaq === idx ? 1 : 0 }}
                    >
                      <p className="px-3 sm:px-6 pb-3 sm:pb-6 text-xs sm:text-sm leading-relaxed text-white/40">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== RELATED TOOLS ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-12">
              <SectionTitle>Related Love Tools</SectionTitle>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
                {[
                  { name: "Soulmate Quiz", href: "/love-tools/soulmate-calculator", icon: "💖" },
                  { name: "Love Percentage Calculator", href: "/love-tools/love-percentage-calculator", icon: "💕" },
                  { name: "Crush Compatibility Test", href: "/love-tools/crush-compatibility-test", icon: "💘" },
                  { name: "Marriage Compatibility Test", href: "/love-tools/marriage-compatibility-test", icon: "💍" },
                  { name: "Relationship Readiness Test", href: "/love-tools/relationship-readiness-test", icon: "💫" },
                  { name: "Love Language Quiz", href: "/love-tools/love-language-quiz", icon: "💬" },
                  { name: "Attachment Style Test", href: "/attachment-style-test", icon: "🔗" },
                  { name: "Flirting Style Quiz", href: "/love-tools/flirting-style-quiz", icon: "✨" },
                  { name: "Anniversary Calculator", href: "/love-tools/first-kiss-calculator", icon: "🎂" },
                ].map((tool, idx) => (
                  <a
                    key={idx}
                    href={tool.href}
                    className="p-3 sm:p-4 rounded-2xl text-center transition-all duration-300 hover:scale-105"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    <span className="text-xl sm:text-2xl block mb-1 sm:mb-2">{tool.icon}</span>
                    <span className="text-[10px] sm:text-xs font-bold text-white/70">{tool.name}</span>
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== CTA ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl md:rounded-[48px] p-8 sm:p-16 md:p-20 text-center" style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.1), rgba(168,85,247,0.08), rgba(212,175,55,0.05))", border: "1px solid rgba(212,175,55,0.1)" }}>
              <div className="absolute -top-20 -right-20 w-40 sm:w-80 h-40 sm:h-80 rounded-full" style={{ background: "rgba(212,175,55,0.05)", filter: "blur(120px)" }} />
              <div className="absolute -bottom-20 -left-20 w-40 sm:w-80 h-40 sm:h-80 rounded-full" style={{ background: "rgba(168,85,247,0.05)", filter: "blur(120px)" }} />
              <div className="relative z-10">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full mx-auto mb-3 sm:mb-6 flex items-center justify-center" style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.2)" }}>
                  <Moon className="w-6 h-6 sm:w-10 sm:h-10" style={{ color: "#D4AF37" }} />
                </div>
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight mb-2 sm:mb-4">
                  <span className="bg-gradient-to-r from-[#D4AF37] via-[#FF4D8D] to-[#A855F7] bg-clip-text text-transparent">
                    Ready to Discover Your Destiny?
                  </span>
                </h2>
                <p className="text-white/50 text-xs sm:text-sm max-w-xl mx-auto mb-5 sm:mb-8">
                  Reveal your soulmate's initial and unlock a complete destiny reading. Free, private, and beautifully crafted.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                  <button
                    onClick={() => {
                      setStep("inputs");
                      setTimeout(() => document.getElementById("inputs-section")?.scrollIntoView({ behavior: "smooth" }), 100);
                    }}
                    className="group inline-flex items-center gap-2 px-6 sm:px-8 h-[46px] sm:h-[52px] rounded-full font-bold uppercase tracking-[0.12em] text-[10px] sm:text-sm transition-all duration-500 hover:scale-105"
                    style={{ background: "linear-gradient(135deg, #D4AF37, #A855F7)", color: "#000", boxShadow: "0 10px 30px rgba(212,175,55,0.3)" }}
                  >
                    <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                    Reveal My Soulmate Initial
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <a
                    href="/love-tools"
                    className="inline-flex items-center gap-2 px-6 sm:px-8 h-[46px] sm:h-[52px] rounded-full font-bold uppercase tracking-[0.12em] text-[10px] sm:text-sm transition-all duration-500 hover:scale-105"
                    style={{ border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.7)" }}
                  >
                    Explore All Tools
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <style jsx>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.8s ease-out forwards;
          }
          @keyframes glow {
            0%, 100% {
              filter: drop-shadow(0 0 40px rgba(212,175,55,0.3)) drop-shadow(0 0 80px rgba(212,175,55,0.15));
            }
            50% {
              filter: drop-shadow(0 0 60px rgba(212,175,55,0.5)) drop-shadow(0 0 120px rgba(212,175,55,0.25));
            }
          }
          .animate-glow {
            animation: glow 2s ease-in-out infinite;
          }
        `}</style>
      </main>
    </>
  );
}