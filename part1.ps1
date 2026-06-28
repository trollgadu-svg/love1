$path = "c:\Users\saiww\loveverse-frontend\src\components\landing\LoveLetterGeneratorSection.tsx"
$content = @"
"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Sparkles, ArrowRight, CheckCircle2, Copy, ChevronRight, Star, MessageCircle, Gem, PenLine, Wand2 } from "lucide-react";

const floatingChips = [
  { label: "Romantic", icon: Heart },
  { label: "Personalized", icon: Sparkles },
  { label: "Anniversary", icon: Gem },
  { label: "Long Distance", icon: MessageCircle },
];

const TYPING_LINES = [
  "Dear Emily,","","Every sunrise reminds me of the way",
  "your smile lights up the world. There",
  "are no words that could truly capture",
  "what you mean to me, but I'll spend",
  "a lifetime trying to show you.","",
  "You are my today and all of my",
  "tomorrows. Every moment with you",
  "feels like a beautiful dream I never",
  "want to wake up from.","",
  "Forever yours,","Alex",
];

const featureStrip = [
  { label: "AI Personalized", icon: Wand2 },
  { label: "Instant Generation", icon: Sparkles },
  { label: "100% Free", icon: CheckCircle2 },
  { label: "Copy With One Click", icon: Copy },
];

const quickLinks = [
  { label: "Love Letters for Girlfriend", href: "/love-letters/for-girlfriend" },
  { label: "Love Letters for Boyfriend", href: "/love-letters/for-boyfriend" },
  { label: "Love Letters for Wife", href: "/love-letters/for-wife" },
  { label: "Love Letters for Husband", href: "/love-letters/for-husband" },
  { label: "Anniversary Letters", href: "/love-letter-generator?occasion=anniversary" },
  { label: "Apology Letters", href: "/love-letter-generator?occasion=apology" },
  { label: "Long Distance Letters", href: "/love-letter-generator?recipient=long-distance" },
  { label: "Proposal Letters", href: "/love-letter-generator?occasion=engagement" },
  { label: "Deep Love Letters", href: "/love-letter-generator?tone=deep" },
];

function TypingAnimation() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const containerRef = useRef(null);

  useEffect(() => {
    if (visibleLines >= TYPING_LINES.length) return;
    const line = TYPING_LINES[visibleLines];
    if (!line || currentChar >= line.length) {
      const timeout = setTimeout(() => { setVisibleLines((p) => p + 1); setCurrentChar(0); }, 180);
      return () => clearTimeout(timeout);
    }
    const timeout = setTimeout(() => setCurrentChar((p) => p + 1), 18 + Math.random() * 12);
    return () => clearTimeout(timeout);
  }, [visibleLines, currentChar]);

  useEffect(() => {
    const interval = setInterval(() => setShowCursor((p) => !p), 530);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (containerRef.current) containerRef.current.scrollTop = containerRef.current.scrollHeight;
  }, [visibleLines, currentChar]);

  return (
    <div ref={containerRef} className="relative h-[220px] sm:h-[280px] overflow-y-auto pr-2">
      {TYPING_LINES.slice(0, visibleLines).map((line, i) => (
        <div key={i} className="text-sm sm:text-base leading-[1.8] sm:leading-[2] text-white/80 font-light">{line || "\u00A0"}</div>
      ))}
      {visibleLines < TYPING_LINES.length && (
        <div className="text-sm sm:text-base leading-[1.8] sm:leading-[2] text-white/80 font-light">
          {TYPING_LINES[visibleLines]?.slice(0, currentChar) || ""}
          <span className={`inline-block w-[2px] h-[18px] sm:h-[22px] bg-white align-middle ml-0.5 transition-opacity ${showCursor ? "opacity-100" : "opacity-0"}`} />
        </div>
      )}
      {visibleLines < TYPING_LINES.length && (
        <div className="mt-3 flex items-center gap-2 text-[11px] sm:text-xs text-white/40 font-mono">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Generating...
        </div>
      )}
      {visibleLines >= TYPING_LINES.length && (
        <div className="mt-3 flex items-center gap-2 text-[11px] sm:text-xs text-emerald-400/60 font-medium">
          <CheckCircle2 className="w-3 h-3" /> Completed
        </div>
      )}
    </div>
  );
}
"@
Set-Content -Path $path -Value $content
