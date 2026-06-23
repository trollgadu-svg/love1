"use client";

import { useState, useEffect } from "react";
import { LoveLetter } from "@/data/loveLetters";
import { ArrowRight, Heart, BookOpen, Flame, Sparkles, Smile, Star, Feather } from "lucide-react";

interface Props {
  letter: LoveLetter;
  index: number;
  featured?: boolean;
  onReadMore: (letter: LoveLetter) => void;
}

function getPreview(content: string, wordLimit: number = 60): string {
  const words = content.split(/\s+/);
  if (words.length <= wordLimit) return content;
  return words.slice(0, wordLimit).join(" ") + "...";
}

const categoryImages: Record<string, string> = {
  girlfriend: "bg-gradient-to-br from-rose-100/80 to-pink-50/80",
  boyfriend: "bg-gradient-to-br from-blue-100/80 to-indigo-50/80",
  wife: "bg-gradient-to-br from-amber-100/80 to-orange-50/80",
  husband: "bg-gradient-to-br from-emerald-100/80 to-teal-50/80",
};

export default function LoveLetterCard({ letter, index, featured = false, onReadMore }: Props) {
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const indexStr = String(index).padStart(2, "0");
  const wordLimit = featured
    ? windowWidth < 768 ? 70 : 90
    : windowWidth < 768 ? 45 : 60;
  const preview = getPreview(letter.content, wordLimit);

  const recipientKey = letter.recipient.toLowerCase();
  const gradientBg = categoryImages[recipientKey] || "bg-gradient-to-br from-[#F5F0EB] to-white";

  const toneIcons: Record<string, React.ReactNode> = {
    romantic: <Heart className="w-3.5 h-3.5 text-[#C9A96E]" />,
    passionate: <Flame className="w-3.5 h-3.5 text-[#C9A96E]" />,
    grateful: <Star className="w-3.5 h-3.5 text-[#C9A96E]" />,
    tender: <Feather className="w-3.5 h-3.5 text-[#C9A96E]" />,
    emotional: <Heart className="w-3.5 h-3.5 text-[#C9A96E]" fill="currentColor" />,
    reflective: <Sparkles className="w-3.5 h-3.5 text-[#C9A96E]" />,
    playful: <Smile className="w-3.5 h-3.5 text-[#C9A96E]" />,
    proud: <Star className="w-3.5 h-3.5 text-[#C9A96E]" fill="currentColor" />,
  };

  return (
    <article
      className={`group relative bg-gradient-to-b from-white to-[#FFFCF8] backdrop-blur-xl border border-[#EFE7DB] rounded-[28px] shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:shadow-[0_30px_80px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-500 before:absolute before:inset-0 before:opacity-[0.02] before:bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.03)_10px,rgba(0,0,0,0.03)_20px)] ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      {/* Top Banner Accent */}
      <div className={`h-2 w-full ${gradientBg} relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.03)_10px,rgba(0,0,0,0.03)_20px)]" />
      </div>

     

      <div className="relative p-5 sm:p-8">
        {/* Mobile badge inside content */}
        <div className="sm:hidden inline-flex mb-3">
          <div className="bg-gradient-to-r from-[#D4AF37] to-[#F7E7A1] px-3 py-1 rounded-full shadow-sm">
            <span className="text-[8px] font-bold text-[#1A1A2E] uppercase tracking-[0.15em]">LoveVerse</span>
          </div>
        </div>

        {/* Header Row: Index + Tone - merged tighter */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-mono text-[#C9A96E] font-semibold tracking-tight">
            {indexStr}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">
              {letter.occasion}
            </span>
            <span className="text-sm flex items-center">{toneIcons[letter.tone] || <Heart className="w-3.5 h-3.5 text-[#C9A96E]" />}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className={`font-bold text-[#1A1A2E] font-playfair leading-tight mb-3 ${
          featured ? "text-xl sm:text-3xl lg:text-4xl" : "text-xl sm:text-2xl"
        }`}>
          {letter.title}
        </h3>

        {/* Meta Tags */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <span className="text-[10px] uppercase tracking-[0.15em] text-[#C9A96E] font-medium border border-[#EFE7DB] px-2.5 py-0.5 rounded-full">
            {letter.tone}
          </span>
          <span className="text-[10px] uppercase tracking-[0.15em] text-gray-400 font-medium border border-[#EFE7DB] px-2.5 py-0.5 rounded-full">
            {letter.length}
          </span>
        </div>

        {/* Decorative Divider */}
        <div className="relative mb-5">
          <div className="h-px bg-gradient-to-r from-[#EFE7DB] via-[#D4AF37]/30 to-transparent" />
          <Heart className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 text-[#C9A96E]/40 bg-white/80 px-1" />
        </div>

        {/* Preview Content - Short, Premium */}
        <div className="relative mb-6">
          <span className="absolute -top-1 -left-1 text-2xl text-[#C9A96E]/15 font-serif leading-none">&ldquo;</span>
          <div className="pt-2 pl-3">
            <p className="text-gray-500 leading-[1.9] font-serif text-sm whitespace-pre-line line-clamp-4">
              {preview}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-4 border-t border-[#EFE7DB]">
          <button
            onClick={() => onReadMore(letter)}
            className="flex items-center gap-2 px-4 py-2 bg-[#1A1A2E] text-white rounded-full text-[11px] font-medium hover:bg-[#2A2A4E] transition-all duration-300 group/btn"
          >
            <BookOpen className="w-3 h-3" />
            Read Full Letter
            <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
          </button>
          <span className="text-[10px] text-gray-300 ml-auto">
            {letter.content.split(/\s+/).length} words
          </span>
        </div>
      </div>
    </article>
  );
}