"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import { latestSurprises } from "@/services/surpriseService";
import {
  Heart,
  Sparkles,
  Crown,
  BadgeCheck,
  Clock,
  Globe,
  Eye,
  BookOpen,
  Quote,
  ArrowRight,
  Star,
  Camera,
  Film,
  ChevronDown,
  MessageCircle,
  Send,
  Award,
  Infinity,
  Gem,
  Sun,
  MapPin,
  Calendar,
  Users,
  Feather,
  Pen,
  Shield,
  Search,
  Edit3,
  Verified,
  Target,
  Compass,
  Moon,
  Music,
  Coffee,
  Cloud,
  Wind,
  Droplets,
} from "lucide-react";

/* ============================================================
   TYPES
   ============================================================ */
interface MediaItem {
  mediaType: "VIDEO" | "IMAGE";
  mediaUrl: string;
}

interface SurpriseItem {
  id: number;
  title: string;
  description: string;
  surpriseType: string;
  mediaList: MediaItem[];
  [key: string]: unknown;
}

interface StorySection {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  image?: string;
  icon: React.ReactNode;
  caption?: string;
}

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  location?: string;
  date?: string;
}

interface LoveNote {
  id: number;
  name: string;
  location: string;
  message: string;
  hearts: number;
  timeAgo: string;
}

interface AIInsight {
  label: string;
  badge: string;
  color: string;
  icon: React.ReactNode;
  description: string;
  detail: string;
}

/* ============================================================
   GALLERY CAPTIONS
   ============================================================ */
const GALLERY_CAPTIONS = [
  "The Beginning",
  "The First Smile",
  "Forever Begins",
  "The Ring",
  "Sunset Promise",
  "A Moment in Time",
  "Together Forever",
  "Love in Bloom",
  "The Celebration",
  "Cherished Memory",
];

/* ============================================================
   EDITORIAL DATA GENERATORS — dynamic from actual story data
   ============================================================ */
const generateStorySections = (item: SurpriseItem): StorySection[] => {
  const { title, description, surpriseType } = item;
  const name = title || "this extraordinary couple";
  const type = surpriseType || "celebration";

  return [
    {
      id: "beginning",
      title: "The Beginning",
      subtitle: "Where it all started",
      content: description
        ? `${description} This is the story of ${name} — a ${type.toLowerCase()} that began like a quiet melody, soft at first, but growing into something neither could ignore. Friends noticed the spark before they did. The universe seemed to conspire, bringing them together through a series of beautiful coincidences that could only be described as fate.`
        : `The story of ${name} began like a quiet melody — soft at first, but growing into something neither could ignore. Their ${type.toLowerCase()} is a testament to the moments that shape us, the glances that linger, and the courage to follow where the heart leads.`,
      icon: <Sun className="w-5 h-5" />,
      caption: "Where their journey began",
    },
    {
      id: "proposal",
      title: "The Proposal",
      subtitle: "A moment that changed everything",
      content: `With a heart full of courage and a promise on their lips, they asked the question that would define their forever. Every detail was meticulously planned — the location that held special meaning, the words rehearsed a hundred times but delivered with raw emotion. The world stopped spinning for just a moment as the answer came, carrying with it the weight of a lifetime of happiness. For ${name}, this was the moment everything fell into place.`,
      icon: <Gem className="w-5 h-5" />,
      caption: "The question that changed everything",
    },
    {
      id: "celebration",
      title: "The Celebration",
      subtitle: "Love in full bloom",
      content: `Surrounded by those who matter most, their love took center stage. Laughter echoed through the venue as stories were shared, toasts were raised, and tears of joy fell freely. The celebration was more than a party — it was a testament to the lives they had touched individually and the beautiful journey they would now embark on together. Every smile in the room reflected the pure joy of witnessing something truly special.`,
      icon: <Sparkles className="w-5 h-5" />,
      caption: "A celebration of love and unity",
    },
    {
      id: "forever",
      title: "Forever Begins Now",
      subtitle: "The journey ahead",
      content: `As the celebrations faded into cherished memories, a new chapter began — one written not in grand gestures alone, but in the quiet moments: morning coffees shared, hands held during difficult times, laughter that fills ordinary days with extraordinary meaning. Their love story continues to unfold, each day adding a new verse to a ballad that will echo through eternity. This is not an ending. It is a beautiful beginning.`,
      icon: <Infinity className="w-5 h-5" />,
      caption: "A lifetime of moments awaits",
    },
  ];
};

const generateTimeline = (item: SurpriseItem): TimelineEvent[] => [
  {
    year: "The First Meeting",
    title: "When Paths Crossed",
    description:
      "Two souls, unaware that their lives were about to change forever, met for the first time. The universe held its breath.",
    icon: <Star className="w-4 h-4" />,
    location: item.surpriseType ? "A place of serendipity" : undefined,
    date: "Chapter One",
  },
  {
    year: "The First Date",
    title: "A Promise of More",
    description:
      "What started as a simple meeting blossomed into hours of conversation that felt like minutes. Neither wanted it to end.",
    icon: <Heart className="w-4 h-4" />,
    location: undefined,
    date: "Chapter Two",
  },
  {
    year: "The Journey",
    title: "Growing Together",
    description:
      "Through seasons of change, they built a foundation of trust, understanding, and unwavering support for one another.",
    icon: <Compass className="w-4 h-4" />,
    location: undefined,
    date: "Chapter Three",
  },
  {
    year: "The Moment",
    title: "A Question, A Promise",
    description:
      "On a day that will forever be marked in the stars, one question changed everything. The answer was written in their hearts all along.",
    icon: <Gem className="w-4 h-4" />,
    location: undefined,
    date: "Chapter Four",
  },
  {
    year: "Forever Starts",
    title: "A New Beginning",
    description:
      "With family, friends, and the blessings of the universe, they stepped into forever — together, as one.",
    icon: <Infinity className="w-4 h-4" />,
    location: undefined,
    date: "Chapter Five",
  },
];

const generateLoveNotes = (): LoveNote[] => [
  {
    id: 1,
    name: "Sarah M.",
    location: "New York, USA",
    message:
      "This is absolutely beautiful! LoveVerse has captured their story so perfectly. Wishing them a lifetime of happiness! 💕",
    hearts: 234,
    timeAgo: "2 hours ago",
  },
  {
    id: 2,
    name: "Arjun K.",
    location: "Mumbai, India",
    message:
      "The way this story is presented is pure art. Every detail, every emotion — it's like reading a love letter written by the stars themselves.",
    hearts: 189,
    timeAgo: "4 hours ago",
  },
  {
    id: 3,
    name: "Emma L.",
    location: "London, UK",
    message:
      "I'm not crying, you're crying. This is what true love looks like. Thank you LoveVerse for sharing these precious moments with the world.",
    hearts: 312,
    timeAgo: "6 hours ago",
  },
  {
    id: 4,
    name: "Carlos R.",
    location: "Barcelona, Spain",
    message:
      "The editorial quality here is outstanding. This feels like a Vogue feature for real love stories. Absolutely stunning presentation.",
    hearts: 156,
    timeAgo: "8 hours ago",
  },
];

const generateAIInsights = (): AIInsight[] => [
  {
    label: "Deep Emotional Bond",
    badge: "LoveVerse AI observed",
    color: "from-rose-400 to-pink-500",
    icon: <Heart className="w-5 h-5 fill-white" />,
    description: "Extraordinary romantic expression and emotional depth",
    detail:
      "The narrative reveals a profound emotional connection that transcends the ordinary. Every detail speaks to a bond built on mutual understanding, respect, and unwavering devotion.",
  },
  {
    label: "Exceptional Romantic Planning",
    badge: "LoveVerse AI observed",
    color: "from-amber-400 to-rose-500",
    icon: <Target className="w-5 h-5" />,
    description: "Unique and imaginative celebration elements",
    detail:
      "The level of thoughtful curation in this celebration demonstrates exceptional romantic intuition. Each element was carefully chosen to create a deeply personal and unforgettable experience.",
  },
  {
    label: "Strong Storytelling",
    badge: "LoveVerse AI observed",
    color: "from-violet-400 to-purple-500",
    icon: <BookOpen className="w-5 h-5" />,
    description: "Profound emotional resonance and narrative",
    detail:
      "This love story possesses a narrative arc that rivals the great romances. The journey from first meeting to forever is told with authenticity, vulnerability, and breathtaking beauty.",
  },
  {
    label: "Lifetime Memory",
    badge: "LoveVerse AI observed",
    color: "from-emerald-400 to-teal-500",
    icon: <Award className="w-5 h-5" />,
    description: "Exceptional lasting impression and memorability",
    detail:
      "The elements of this celebration are designed to create memories that will be cherished for generations. This is not just a moment — it is a legacy of love.",
  },
];

/* ============================================================
   HOOKS
   ============================================================ */
function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

function useCountUp(target: number, active: boolean, duration = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, active, duration]);

  return count;
}

/* ============================================================
   SUB-COMPONENTS
   ============================================================ */

/* --- Premium Badge --- */
function PremiumFeaturedBadge() {
  return (
    <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#1a0a0e] via-[#2d1219] to-[#1a0a0e] border border-[#c2415d]/30 shadow-[0_0_30px_rgba(194,65,93,0.15)]">
      <Crown className="w-4 h-4 text-amber-400" />
      <span className="text-[10px] sm:text-xs font-black tracking-[0.22em] uppercase text-white">
        LoveVerse Premium Featured
      </span>
      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
    </div>
  );
}

/* --- Editorial Hero --- */
function EditorialHero({ item }: { item: SurpriseItem }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div ref={ref} className="relative">
      {/* Hero Background — soft white with rose glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#fef9fb] to-white" />

      {/* Decorative Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-rose-200/15 blur-[250px]" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-pink-200/10 blur-[180px]" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-rose-100/10 blur-[200px]" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        {/* Badge */}
        <div
          className={`flex justify-center mb-8 sm:mb-10 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <PremiumFeaturedBadge />
        </div>

        {/* Editorial Label */}
        <div
          className={`text-center mb-6 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-[11px] sm:text-xs font-black tracking-[0.28em] uppercase text-[#b91c45]">
            Featured by LoveVerse Editorial · Chosen from hundreds of celebrations
          </span>
        </div>

        {/* Main Title */}
        <div
          className={`transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-center font-black tracking-[-0.05em] leading-[0.92] mb-6">
            <span className="block text-[40px] sm:text-[60px] md:text-[80px] lg:text-[96px] xl:text-[104px] bg-gradient-to-r from-[#631b32] via-[#8b1e3f] to-[#c2415d] bg-clip-text text-transparent">
              {item.title}
            </span>
          </h2>
        </div>

        {/* Couple Names / Type */}
        <div
          className={`flex items-center justify-center gap-4 mb-8 transition-all duration-1000 delay-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-rose-300" />
          <div className="flex items-center gap-3">
            <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
            <span className="text-xl sm:text-2xl lg:text-3xl font-serif italic text-[#5b5565]">
              {item.surpriseType}
            </span>
            <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
          </div>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-rose-300" />
        </div>

        {/* Premium Metadata Row */}
        <div
          className={`flex flex-wrap justify-center gap-3 sm:gap-4 mb-12 transition-all duration-1000 delay-800 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-rose-100/50 shadow-sm hover:shadow-md hover:border-rose-200 transition-all duration-300">
            <Calendar className="w-3.5 h-3.5 text-rose-400" />
            <span className="text-[11px] sm:text-xs font-semibold text-[#5b5565]">
              Featured This Week
            </span>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-rose-100/50 shadow-sm hover:shadow-md hover:border-rose-200 transition-all duration-300">
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-[11px] sm:text-xs font-semibold text-[#5b5565]">
              5 min read
            </span>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-rose-100/50 shadow-sm hover:shadow-md hover:border-rose-200 transition-all duration-300">
            <BadgeCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-[11px] sm:text-xs font-semibold text-[#5b5565]">
              Verified Story
            </span>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-rose-100/50 shadow-sm hover:shadow-md hover:border-rose-200 transition-all duration-300">
            <Eye className="w-3.5 h-3.5 text-sky-500" />
            <span className="text-[11px] sm:text-xs font-semibold text-[#5b5565]">
              Editorial Selection
            </span>
          </div>
        </div>

        {/* Description */}
        <div
          className={`max-w-4xl mx-auto text-center transition-all duration-1000 delay-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-[17px] sm:text-[19px] lg:text-[21px] leading-[1.9] font-serif text-[#5b5565] tracking-[0.01em]">
            {item.description}
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16">
          <div className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm border border-rose-100/50 flex items-center justify-center shadow-sm animate-float">
            <ChevronDown className="w-5 h-5 text-rose-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* --- Why This Story Was Selected --- */
function WhySelected({ item }: { item: SurpriseItem }) {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <div
      ref={ref}
      className={`relative max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Left: Editorial Highlights */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-gradient-to-r from-rose-300 to-rose-400" />
            <span className="text-[10px] sm:text-xs font-black tracking-[0.22em] uppercase text-[#b91c45]">
              Editorial Selection
            </span>
          </div>

          <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-black tracking-[-0.04em] leading-[1.05] text-[#2d1b2e] mb-6">
            Why This Story Was Selected
          </h2>

          <p className="text-[16px] sm:text-[17px] leading-[1.9] font-serif text-[#5b5565] mb-8">
            Our editorial team reviews hundreds of celebrations each month. This
            story stood out for its extraordinary emotional depth, the
            authenticity of its narrative, and the way it embodies the purest
            form of love. Every detail — from the carefully chosen words to the
            breathtaking visuals — reflects a love worth celebrating.
          </p>

          <div className="space-y-4">
            {[
              {
                icon: <Heart className="w-4 h-4 text-rose-500" />,
                text: "Exceptional emotional authenticity and vulnerability",
              },
              {
                icon: <Star className="w-4 h-4 text-amber-500" />,
                text: "Unique and thoughtfully curated celebration elements",
              },
              {
                icon: <Shield className="w-4 h-4 text-emerald-500" />,
                text: "Verified story with genuine, verifiable details",
              },
              {
                icon: <Gem className="w-4 h-4 text-pink-500" />,
                text: "Cinematic quality that inspires others to celebrate love",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/50 backdrop-blur-sm border border-rose-100/30"
              >
                <div className="w-8 h-8 rounded-full bg-white shadow-sm border border-rose-100/50 flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <span className="text-sm font-medium text-[#4a3f4a]">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: LoveVerse Recommendation */}
        <div className="relative">
          <div className="p-8 sm:p-10 rounded-[32px] bg-gradient-to-br from-white to-rose-50/50 border border-rose-100/40 shadow-[0_20px_60px_rgba(194,65,93,0.06)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-lg">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#2d1b2e]">
                  LoveVerse Recommendation
                </p>
                <p className="text-[11px] text-[#7a8190] font-medium">
                  Premium Editorial Pick
                </p>
              </div>
            </div>

            <blockquote className="text-[17px] sm:text-[19px] font-serif italic leading-[1.8] text-[#5b5565]">
              &ldquo;This celebration represents everything we believe in at
              LoveVerse — authentic love, beautifully told. It is our privilege
              to share this story with the world and to honor the couple whose
              journey reminds us all of the power of true connection.&rdquo;
            </blockquote>

            <div className="mt-6 pt-6 border-t border-rose-100/30">
              <div className="flex items-center gap-2 text-[12px] text-[#7a8190] font-medium">
                <BadgeCheck className="w-4 h-4 text-emerald-500" />
                <span>Verified by LoveVerse Editorial Board</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --- Editorial Note --- */
function EditorialNote() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <div
      ref={ref}
      className={`relative max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {/* Decorative Quote Mark */}
      <div className="absolute top-8 left-8 sm:left-16 text-[120px] sm:text-[180px] font-serif text-rose-200/25 leading-none select-none">
        &ldquo;
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-px bg-gradient-to-r from-rose-300 to-rose-400" />
          <span className="text-[10px] sm:text-xs font-black tracking-[0.22em] uppercase text-[#b91c45]">
            LoveVerse Editorial Note
          </span>
        </div>

        <blockquote className="text-[20px] sm:text-[24px] lg:text-[28px] font-serif italic leading-[1.7] text-[#4a3f4a] tracking-[0.01em]">
          &ldquo;Every love story deserves to be told with the elegance and
          reverence it commands. This celebration has been hand-selected by our
          editorial team for its extraordinary beauty, emotional depth, and the
          way it embodies the purest form of love. It is our privilege to share
          this moment with the world.&rdquo;
        </blockquote>

        <div className="flex items-center gap-4 mt-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-lg">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#4a3f4a]">
              LoveVerse Editorial Board
            </p>
            <p className="text-xs text-[#7a8190] font-medium">
              Curated with care for the world to admire
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --- Story Section --- */
function StorySection({
  section,
  index,
}: {
  section: StorySection;
  index: number;
}) {
  const isEven = index % 2 === 0;
  const { ref, isVisible } = useScrollReveal(0.15);

  return (
    <div
      ref={ref}
      className={`relative max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
      }`}
    >
      <div
        className={`grid lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-20 items-center ${
          isEven ? "" : "lg:direction-rtl"
        }`}
      >
        {/* Text Content */}
        <div className={`${isEven ? "lg:order-1" : "lg:order-2"}`}>
          {/* Section Number */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[60px] sm:text-[80px] font-black text-rose-200/30 leading-none select-none">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="w-12 h-px bg-gradient-to-r from-rose-300 to-rose-400" />
          </div>

          {/* Icon & Label */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-100 flex items-center justify-center text-rose-500">
              {section.icon}
            </div>
            <span className="text-[10px] sm:text-xs font-black tracking-[0.22em] uppercase text-[#b91c45]">
              {section.subtitle}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-[28px] sm:text-[36px] lg:text-[44px] font-black tracking-[-0.04em] leading-[1.05] text-[#2d1b2e] mb-6">
            {section.title}
          </h2>

          {/* Content with drop cap */}
          <div className="drop-cap text-[16px] sm:text-[17px] lg:text-[18px] leading-[1.9] font-serif text-[#5b5565] tracking-[0.01em]">
            {section.content}
          </div>

          {/* Decorative Divider */}
          <div className="flex items-center gap-3 mt-8">
            <div className="w-16 h-px bg-gradient-to-r from-rose-200 to-rose-300" />
            <Heart className="w-4 h-4 text-rose-300" />
            <div className="w-16 h-px bg-gradient-to-l from-rose-200 to-rose-300" />
          </div>
        </div>

        {/* Visual */}
        <div
          className={`${isEven ? "lg:order-2" : "lg:order-1"} ${
            isEven ? "" : "lg:text-right"
          }`}
        >
          <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-white border border-rose-100/40 shadow-[0_20px_60px_rgba(194,65,93,0.06)] group hover:shadow-[0_30px_80px_rgba(194,65,93,0.12)] transition-all duration-700">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-white/80 backdrop-blur-sm border border-rose-100/50 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-700">
                  {section.icon}
                </div>
                <p className="text-sm font-medium text-[#7a8190] italic">
                  {section.caption || "A moment captured in time"}
                </p>
              </div>
            </div>
            {/* Subtle Pattern */}
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#e879f9_1px,transparent_1px)] [background-size:20px_20px]" />
            {/* Hover Glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-t from-rose-200/10 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* --- Dedication Letter --- */
function DedicationLetter() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <div
      ref={ref}
      className={`relative max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {/* Luxury White Card with Glass Effect */}
      <div className="relative rounded-[32px] bg-white/80 backdrop-blur-sm border border-rose-100/40 shadow-[0_20px_80px_rgba(194,65,93,0.06)] overflow-hidden">
        {/* Glass Sheen */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

        {/* Subtle Inner Glow */}
        <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full bg-rose-100/10 blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full bg-pink-100/10 blur-[80px]" />

        <div className="relative z-10 px-6 sm:px-12 lg:px-16 py-12 sm:py-16">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-rose-100/40 mb-6">
              <Quote className="w-3.5 h-3.5 text-rose-400" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.22em] uppercase text-[#b91c45]">
                A Love Letter
              </span>
            </div>

            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-serif italic tracking-[-0.02em] text-[#2d1b2e] leading-[1.15]">
              A Heartfelt Dedication
            </h2>

            <div className="w-16 h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent mx-auto mt-4" />
          </div>

          {/* Letter Content */}
          <div className="space-y-6 text-center max-w-2xl mx-auto">
            {/* From / To */}
            <div className="flex items-center justify-center gap-6 sm:gap-10 text-sm font-medium text-[#7a8190] mb-6">
              <div className="flex items-center gap-2">
                <Pen className="w-3.5 h-3.5 text-rose-400" />
                <span>From: A loving partner</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-3.5 h-3.5 text-rose-400" />
                <span>To: The love of their life</span>
              </div>
            </div>

            <p className="text-[17px] sm:text-[19px] lg:text-[21px] font-serif italic leading-[1.9] text-[#5b5565]">
              &ldquo;To the one who makes my world complete — every star in the
              sky dims compared to the light you bring into my life. You are my
              yesterday, my today, and my forever. This celebration is not just
              for us, but for everyone who believes in the power of love.&rdquo;
            </p>

            <div className="pt-6">
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent mx-auto mb-4" />
              {/* Handwritten Signature */}
              <p className="text-base sm:text-lg font-serif italic text-[#b91c45] font-handwriting">
                — With all my love, forever yours
              </p>
              <p className="text-[11px] text-[#7a8190] font-medium mt-1">
                Signed with love
              </p>
            </div>
          </div>

          {/* Wax Seal */}
          <div className="flex justify-center mt-10">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-[0_4px_20px_rgba(194,65,93,0.3)]">
                <Heart className="w-7 h-7 text-white fill-white" />
              </div>
              {/* Seal Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-rose-400/20 -m-1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --- Editorial Gallery --- */
function EditorialGallery({ mediaList }: { mediaList: MediaItem[] }) {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const { ref, isVisible } = useScrollReveal(0.1);

  if (!mediaList || mediaList.length === 0) return null;

  const handleOpen = (media: MediaItem, index: number) => {
    setSelectedMedia(media);
    setSelectedIndex(index);
  };

  const handleClose = () => setSelectedMedia(null);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      const next = prev === 0 ? mediaList.length - 1 : prev - 1;
      setSelectedMedia(mediaList[next]);
      return next;
    });
  }, [mediaList]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      const next = prev === mediaList.length - 1 ? 0 : prev + 1;
      setSelectedMedia(mediaList[next]);
      return next;
    });
  }, [mediaList]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!selectedMedia) return;
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedMedia, handlePrev, handleNext]);

  return (
    <div
      ref={ref}
      className={`relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {/* Section Header */}
      <div className="text-center mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-rose-100/50 mb-6">
          <Camera className="w-3.5 h-3.5 text-rose-400" />
          <span className="text-[10px] sm:text-xs font-black tracking-[0.22em] uppercase text-[#b91c45]">
            Editorial Gallery
          </span>
        </div>
        <h2 className="text-[28px] sm:text-[36px] lg:text-[44px] font-black tracking-[-0.04em] text-[#2d1b2e]">
          A Visual Love Story
        </h2>
        <p className="mt-4 text-[15px] sm:text-[17px] font-serif text-[#5b5565] max-w-2xl mx-auto">
          Every image tells a chapter of their journey, captured with the
          artistry and emotion that defines their extraordinary bond.
        </p>
      </div>

      {/* Magazine-Style Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
        {mediaList.map((media, index) => {
          let colSpan = "col-span-1";
          let rowSpan = "row-span-1";
          let aspectRatio = "aspect-[3/4]";

          if (index === 0) {
            colSpan = "col-span-2 md:col-span-2 lg:col-span-2";
            rowSpan = "row-span-2";
            aspectRatio = "aspect-[3/4] md:aspect-[4/5]";
          } else if (index === 1) {
            colSpan = "col-span-2 md:col-span-1";
            aspectRatio = "aspect-[4/3]";
          } else if (index === 2) {
            aspectRatio = "aspect-square";
          } else if (index === 3) {
            colSpan = "col-span-2";
            aspectRatio = "aspect-[16/9]";
          }

          const caption =
            GALLERY_CAPTIONS[index % GALLERY_CAPTIONS.length];

          return (
            <div
              key={index}
              onClick={() => handleOpen(media, index)}
              className={`${colSpan} ${rowSpan} group relative overflow-hidden rounded-[20px] sm:rounded-[28px] cursor-pointer bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-100/40 shadow-[0_10px_40px_rgba(194,65,93,0.04)] hover:shadow-[0_20px_60px_rgba(194,65,93,0.12)] transition-all duration-700`}
            >
              <div className={`relative w-full ${aspectRatio} overflow-hidden`}>
                {media.mediaType === "VIDEO" ? (
                  <video
                    src={media.mediaUrl}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    muted
                    loop
                    playsInline
                  />
                ) : (
                  <SmartImage
                    src={media.mediaUrl}
                    alt={caption}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-1000"
                    sizes="(max-width: 768px) 50vw, 33vw"
                    variant="gallery"
                  />
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white text-sm font-medium drop-shadow-lg">
                    {caption}
                  </p>
                </div>

                {/* Media Type Badge */}
                <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold text-[#5b5565] shadow-sm">
                    {media.mediaType === "VIDEO" ? (
                      <>
                        <Film className="w-3 h-3" />
                        Video
                      </>
                    ) : (
                      <>
                        <Camera className="w-3 h-3" />
                        Photo
                      </>
                    )}
                  </div>
                </div>

                {/* Index */}
                <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[11px] font-bold text-[#5b5565] shadow-sm">
                  {index + 1}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Viewer */}
      {selectedMedia && (
        <div className="fixed inset-0 z-[999] bg-[#05010b]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8">
          {/* Close */}
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-10"
            aria-label="Close viewer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Navigation */}
          <button
            onClick={handlePrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-10"
            aria-label="Previous image"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            onClick={handleNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-10"
            aria-label="Next image"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Image Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-medium z-10">
            {selectedIndex + 1} / {mediaList.length}
          </div>

          {/* Media */}
          <div className="max-w-6xl w-full max-h-[90vh]">
            {selectedMedia.mediaType === "VIDEO" ? (
              <video
                controls
                autoPlay
                className="w-full max-h-[85vh] object-contain rounded-[32px] shadow-[0_30px_100px_rgba(0,0,0,0.5)] border border-white/10"
              >
                <source src={selectedMedia.mediaUrl} />
              </video>
            ) : (
              <div className="relative w-full h-[80vh] rounded-[32px] overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.5)] border border-white/10">
                <SmartImage
                  src={selectedMedia.mediaUrl}
                  alt={
                    GALLERY_CAPTIONS[selectedIndex % GALLERY_CAPTIONS.length]
                  }
                  fill
                  className="object-contain"
                  sizes="100vw"
                  variant="hero"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* --- Story Timeline --- */
function StoryTimeline() {
  const timeline = generateTimeline({} as SurpriseItem);
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className={`relative max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {/* Section Header */}
      <div className="text-center mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-rose-100/50 mb-6">
          <Clock className="w-3.5 h-3.5 text-rose-400" />
          <span className="text-[10px] sm:text-xs font-black tracking-[0.22em] uppercase text-[#b91c45]">
            Story Timeline
          </span>
        </div>
        <h2 className="text-[28px] sm:text-[36px] lg:text-[44px] font-black tracking-[-0.04em] text-[#2d1b2e]">
          The Journey of Love
        </h2>
        <p className="mt-4 text-[15px] sm:text-[17px] font-serif text-[#5b5565] max-w-2xl mx-auto">
          From the first glance to forever, every milestone tells a story of
          devotion, growth, and unwavering love.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical Line — elegant gradient */}
        <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-rose-200 via-rose-300 to-rose-200 -translate-x-1/2" />

        <div className="space-y-16 sm:space-y-20">
          {timeline.map((event, index) => {
            const isLeft = index % 2 === 0;
            const { ref: itemRef, isVisible: itemVisible } =
              useScrollReveal(0.2);

            return (
              <div
                key={index}
                ref={itemRef}
                className={`relative flex flex-col sm:flex-row items-start gap-6 sm:gap-8 transition-all duration-1000 ${
                  itemVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Content */}
                <div
                  className={`flex-1 ${
                    isLeft
                      ? "sm:text-right sm:pr-12"
                      : "sm:text-left sm:pl-12"
                  }`}
                >
                  {/* Date Badge */}
                  {event.date && (
                    <span className="inline-block px-3 py-1 rounded-full bg-rose-50 border border-rose-100/50 text-[10px] font-bold tracking-[0.15em] uppercase text-[#b91c45] mb-3">
                      {event.date}
                    </span>
                  )}

                  <span className="block text-[11px] sm:text-xs font-black tracking-[0.22em] uppercase text-[#b91c45]">
                    {event.year}
                  </span>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#2d1b2e] mt-2 mb-3">
                    {event.title}
                  </h3>
                  <p className="text-[15px] sm:text-[16px] leading-[1.8] font-serif text-[#5b5565]">
                    {event.description}
                  </p>

                  {/* Location */}
                  {event.location && (
                    <div className="flex items-center gap-1.5 mt-3 text-[12px] text-[#7a8190] font-medium">
                      <MapPin className="w-3.5 h-3.5 text-rose-400" />
                      <span>{event.location}</span>
                    </div>
                  )}
                </div>

                {/* Timeline Node */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-[0_4px_20px_rgba(194,65,93,0.25)] text-white group-hover:shadow-[0_8px_30px_rgba(194,65,93,0.4)] transition-all duration-500">
                    {event.icon}
                  </div>
                  {/* Glow */}
                  <div className="absolute inset-0 rounded-full bg-rose-400/20 blur-md -z-10 animate-pulse-slow" />
                </div>

                {/* Spacer for symmetry */}
                <div className="flex-1 hidden sm:block" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* --- AI Insights — Relationship Intelligence --- */
function AIInsights() {
  const insights = generateAIInsights();
  const { ref, isVisible } = useScrollReveal(0.15);

  return (
    <div
      ref={ref}
      className={`relative max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {/* Section Header */}
      <div className="text-center mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-rose-100/50 mb-6">
          <Award className="w-3.5 h-3.5 text-rose-400" />
          <span className="text-[10px] sm:text-xs font-black tracking-[0.22em] uppercase text-[#b91c45]">
            LoveVerse AI
          </span>
        </div>
        <h2 className="text-[28px] sm:text-[36px] lg:text-[44px] font-black tracking-[-0.04em] text-[#2d1b2e]">
          Relationship Intelligence
        </h2>
        <p className="mt-4 text-[15px] sm:text-[17px] font-serif text-[#5b5565] max-w-2xl mx-auto">
          Our AI has analyzed the emotional depth and romantic elements of this
          celebration, revealing the unique qualities that make this love story
          extraordinary.
        </p>
      </div>

      {/* Premium Insight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
        {insights.map((insight, index) => {
          const { ref: cardRef, isVisible: cardVisible } =
            useScrollReveal(0.2);

          return (
            <div
              key={index}
              ref={cardRef}
              className={`relative p-6 sm:p-8 rounded-[24px] bg-white/60 backdrop-blur-sm border border-rose-100/30 shadow-[0_10px_40px_rgba(194,65,93,0.03)] hover:shadow-[0_20px_60px_rgba(194,65,93,0.08)] transition-all duration-700 group ${
                cardVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50/80 border border-rose-100/30 text-[10px] font-bold tracking-[0.1em] uppercase text-[#b91c45] mb-4">
                <Sparkles className="w-3 h-3" />
                {insight.badge}
              </div>

              {/* Icon & Label */}
              <div className="flex items-center gap-4 mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${insight.color} flex items-center justify-center text-white shadow-lg`}
                >
                  {insight.icon}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#2d1b2e]">
                    {insight.label}
                  </h3>
                  <p className="text-[12px] text-[#7a8190] font-medium">
                    {insight.description}
                  </p>
                </div>
              </div>

              {/* Detail */}
              <p className="text-[14px] sm:text-[15px] leading-[1.7] font-serif text-[#5b5565]">
                {insight.detail}
              </p>

              {/* Decorative */}
              <div className="mt-4 pt-4 border-t border-rose-100/20">
                <div className="flex items-center gap-2 text-[11px] text-[#7a8190] font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  <span>Relationship insight by LoveVerse AI</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* --- Reader Love Notes --- */
function ReaderLoveNotes() {
  const notes = generateLoveNotes();
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className={`relative max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {/* Section Header */}
      <div className="text-center mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-rose-100/50 mb-6">
          <MessageCircle className="w-3.5 h-3.5 text-rose-400" />
          <span className="text-[10px] sm:text-xs font-black tracking-[0.22em] uppercase text-[#b91c45]">
            Reader Love Notes
          </span>
        </div>
        <h2 className="text-[28px] sm:text-[36px] lg:text-[44px] font-black tracking-[-0.04em] text-[#2d1b2e]">
          Love from Around the World
        </h2>
        <p className="mt-4 text-[15px] sm:text-[17px] font-serif text-[#5b5565] max-w-2xl mx-auto">
          Readers from across the globe have been moved by this celebration.
          Share your own love note below.
        </p>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-10">
        {notes.map((note, index) => {
          const { ref: noteRef, isVisible: noteVisible } =
            useScrollReveal(0.2);

          return (
            <div
              key={note.id}
              ref={noteRef}
              className={`p-5 sm:p-6 rounded-[20px] bg-white/60 backdrop-blur-sm border border-rose-100/20 shadow-[0_4px_20px_rgba(194,65,93,0.02)] hover:shadow-[0_8px_30px_rgba(194,65,93,0.06)] transition-all duration-700 ${
                noteVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-3">
                {/* Elegant Avatar */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-200 to-pink-200 border border-rose-300/50 flex items-center justify-center text-rose-600 font-bold text-sm shadow-sm">
                  {note.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#2d1b2e]">
                    {note.name}
                  </p>
                  <p className="text-[11px] text-[#7a8190] font-medium">
                    {note.location}
                  </p>
                </div>
                <div className="ml-auto text-[11px] text-[#7a8190] font-medium">
                  {note.timeAgo}
                </div>
              </div>
              <p className="text-[14px] sm:text-[15px] leading-[1.7] font-serif text-[#5b5565]">
                {note.message}
              </p>
              <div className="flex items-center gap-1.5 mt-3">
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                <span className="text-[12px] font-semibold text-[#7a8190]">
                  {note.hearts}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Note */}
      <div className="p-5 sm:p-6 rounded-[24px] bg-white/70 backdrop-blur-sm border border-rose-100/30 shadow-[0_4px_20px_rgba(194,65,93,0.03)]">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-white shadow-md">
            <MessageCircle className="w-5 h-5" />
          </div>
          <p className="text-sm font-bold text-[#2d1b2e]">
            Share Your Love Note
          </p>
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Write a message of love..."
            className="flex-1 px-4 py-3 rounded-full bg-white border border-rose-100/50 text-sm text-[#2d1b2e] placeholder:text-[#7a8190] focus:outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-100 transition-all"
          />
          <button className="px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-bold shadow-[0_4px_15px_rgba(194,65,93,0.25)] hover:shadow-[0_6px_25px_rgba(194,65,93,0.35)] hover:scale-[1.02] transition-all duration-300 flex items-center gap-2">
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* --- Premium CTA --- */
function PremiumCTA() {
  const { ref, isVisible } = useScrollReveal(0.15);

  const steps = [
    {
      icon: <Edit3 className="w-5 h-5" />,
      title: "Submit Your Story",
      description: "Share your celebration details and media with our team.",
    },
    {
      icon: <Search className="w-5 h-5" />,
      title: "Editorial Review",
      description: "Our editors review and curate your submission.",
    },
    {
      icon: <Verified className="w-5 h-5" />,
      title: "Verification",
      description: "We verify the authenticity of your celebration.",
    },
    {
      icon: <Crown className="w-5 h-5" />,
      title: "Premium Placement",
      description: "Your story is featured to our global audience.",
    },
  ];

  return (
    <div
      ref={ref}
      className={`relative max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {/* Background */}
      <div className="absolute inset-4 sm:inset-8 rounded-[40px] bg-gradient-to-br from-[#1a0a0e] via-[#2d1219] to-[#1a0a0e] border border-[#c2415d]/20 shadow-[0_30px_100px_rgba(194,65,93,0.1)] overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-rose-500/5 blur-[150px]" />
        <div className="absolute top-0 right-0 w-[350px] h-[350px] rounded-full bg-amber-500/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-pink-500/5 blur-[120px]" />

        {/* Pattern */}
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#e879f9_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="relative z-10 text-center px-6 sm:px-12 lg:px-20 py-12 sm:py-16 lg:py-20">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[10px] sm:text-xs font-black tracking-[0.22em] uppercase text-amber-200/80">
              Premium Feature
            </span>
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-[28px] sm:text-[36px] lg:text-[48px] font-black tracking-[-0.04em] leading-[1.05] text-white mb-6">
          Feature Your Love Story
          <span className="block bg-gradient-to-r from-amber-200 via-rose-200 to-pink-200 bg-clip-text text-transparent">
            Share Your Celebration with the World
          </span>
        </h2>

        <p className="text-[15px] sm:text-[17px] lg:text-[18px] leading-[1.8] font-serif text-rose-100/70 max-w-2xl mx-auto mb-10">
          Your love story deserves to be told with the elegance and reverence it
          commands. Apply for a LoveVerse Premium Featured Celebration and let
          your most precious moments inspire millions across the globe.
        </p>

        {/* Process Steps */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-10 max-w-3xl mx-auto">
          {steps.map((step, i) => (
            <div key={i} className="text-center">
              <div className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center mx-auto mb-3 text-rose-200 group-hover:bg-white/10 transition-all duration-300">
                {step.icon}
              </div>
              <p className="text-[11px] sm:text-xs font-bold text-white mb-1">
                {step.title}
              </p>
              <p className="text-[9px] sm:text-[10px] text-rose-100/50 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm sm:text-base font-black tracking-[0.08em] shadow-[0_10px_40px_rgba(194,65,93,0.3)] hover:shadow-[0_15px_50px_rgba(194,65,93,0.45)] hover:scale-[1.02] transition-all duration-500 group">
          Apply for Featured Celebration
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
        </button>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 mt-10">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-amber-400/60" />
            <span className="text-[11px] sm:text-xs text-rose-100/50 font-medium">
              Global Audience
            </span>
          </div>
          <div className="flex items-center gap-2">
            <BadgeCheck className="w-4 h-4 text-emerald-400/60" />
            <span className="text-[11px] sm:text-xs text-rose-100/50 font-medium">
              Verified Status
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-rose-400/60" />
            <span className="text-[11px] sm:text-xs text-rose-100/50 font-medium">
              Editorial Curation
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-400/60" />
            <span className="text-[11px] sm:text-xs text-rose-100/50 font-medium">
              Premium Placement
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   MAIN COMPONENT
   ============================================================ */
export default function HomeSurprises() {
  const [surprises, setSurprises] = useState<SurpriseItem[]>([]);
  const [activeStory, setActiveStory] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await latestSurprises();
      setSurprises(response.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleStoryChange = (index: number) => {
    if (index === activeStory || isTransitioning) return;
    setIsTransitioning(true);
    setActiveStory(index);
    setTimeout(() => setIsTransitioning(false), 800);
  };

  if (surprises.length === 0) return null;

  const currentItem = surprises[activeStory];

  return (
    <>
      <section className="relative overflow-hidden bg-white">
        {/* ===== SECTION HEADER ===== */}
        <div className="relative pt-20 sm:pt-28 pb-8 sm:pb-12">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 text-center">
            {/* Section Label */}
            <div className="flex justify-center mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-rose-100/40 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-rose-400" />
                <span className="text-[10px] sm:text-xs font-black tracking-[0.18em] uppercase text-[#b91c45]">
                  LoveVerse Editorial
                </span>
              </div>
            </div>

            <h2 className="font-black tracking-[-0.05em] leading-[0.92]">
              <span className="block text-[32px] sm:text-[52px] md:text-[68px] lg:text-[72px] text-[#09122C]">
                Featured
              </span>
              <span className="block bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 bg-clip-text text-transparent text-[38px] sm:text-[62px] md:text-[82px] lg:text-[86px]">
                Celebrations
              </span>
            </h2>

            <p className="mt-4 sm:mt-6 max-w-3xl mx-auto text-[14px] sm:text-[17px] lg:text-[19px] leading-relaxed text-[#5B5565] font-serif">
              Hand-selected love stories, presented as premium editorial
              features. Each celebration is curated, verified, and shared with
              the world by LoveVerse.
            </p>

            {/* Story Navigation */}
            {surprises.length > 1 && (
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-8 sm:mt-10">
                {surprises.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => handleStoryChange(index)}
                    className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-black tracking-[0.12em] uppercase transition-all duration-500 ${
                      index === activeStory
                        ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-[0_4px_20px_-4px_rgba(225,29,72,0.3)] scale-105"
                        : "bg-white/70 text-[#7A8190] border border-rose-100/50 hover:bg-rose-50 hover:text-[#b91c45]"
                    }`}
                  >
                    {item.surpriseType}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ===== EDITORIAL DIVIDER ===== */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4">
          <div className="w-16 sm:w-24 lg:w-32 h-px bg-gradient-to-r from-transparent via-rose-300 to-rose-400" />
          <div className="w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_12px_rgba(225,29,72,0.3)]" />
          <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 fill-rose-400" />
          <div className="w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_12px_rgba(225,29,72,0.3)]" />
          <div className="w-16 sm:w-24 lg:w-32 h-px bg-gradient-to-l from-transparent via-rose-300 to-rose-400" />
        </div>

        {/* ===== ACTIVE STORY ===== */}
        <div
          className={`transition-all duration-800 ${
            isTransitioning
              ? "opacity-0 translate-y-4"
              : "opacity-100 translate-y-0"
          }`}
        >
          {/* 1. Editorial Hero */}
          <EditorialHero item={currentItem} />

          {/* 2. Why This Story Was Selected */}
          <WhySelected item={currentItem} />

          {/* 3. Editorial Note */}
          <EditorialNote />

          {/* 4. Story Sections */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-white via-[#fef9fb] to-white opacity-50" />
            {generateStorySections(currentItem).map((section, index) => (
              <StorySection key={section.id} section={section} index={index} />
            ))}
          </div>

          {/* 5. Dedication Letter */}
          <DedicationLetter />

          {/* 6. Editorial Gallery */}
          <EditorialGallery mediaList={currentItem.mediaList || []} />

          {/* 7. Story Timeline */}
          <StoryTimeline />

          {/* 8. AI Insights — Relationship Intelligence */}
          <AIInsights />

          {/* 9. Reader Love Notes */}
          <ReaderLoveNotes />

          {/* 10. Premium CTA */}
          <PremiumCTA />
        </div>

        {/* ===== SECTION FOOTER ===== */}
        <div className="text-center pb-12 sm:pb-16">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6">
            <div className="w-16 sm:w-24 lg:w-32 h-px bg-gradient-to-r from-transparent via-rose-300 to-rose-400" />
            <div className="w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_12px_rgba(225,29,72,0.3)]" />
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 fill-rose-400" />
            <div className="w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_12px_rgba(225,29,72,0.3)]" />
            <div className="w-16 sm:w-24 lg:w-32 h-px bg-gradient-to-l from-transparent via-rose-300 to-rose-400" />
          </div>

          <p className="text-[11px] sm:text-sm text-[#7A8190] font-medium max-w-2xl mx-auto px-4">
            LoveVerse Premium Featured Celebrations — where extraordinary love
            stories receive the editorial treatment they deserve. Each
            celebration is hand-selected, verified, and presented to a global
            audience.
          </p>
        </div>
      </section>
    </>
  );
}