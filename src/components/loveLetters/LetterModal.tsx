"use client";

import { useEffect, useCallback } from "react";
import { LoveLetter } from "@/data/loveLetters";
import { X, Heart, Copy, Bookmark } from "lucide-react";
import toast from "react-hot-toast";

interface Props {
  letter: LoveLetter | null;
  onClose: () => void;
}

export default function LetterModal({ letter, onClose }: Props) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (letter) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [letter, handleKeyDown]);

  if (!letter) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(letter.content);
      toast.success("Letter copied to clipboard!");
    } catch {
      toast.error("Failed to copy.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFFCF8] rounded-[32px] border border-[#EFE7DB] shadow-[0_40px_80px_rgba(0,0,0,0.12)]">
        {/* Gold Foil Badge */}
        <div className="absolute top-0 right-0">
          <div className="bg-gradient-to-r from-[#D4AF37] to-[#F7E7A1] px-4 py-1.5 rounded-bl-[20px] rounded-tr-[32px]">
            <span className="text-[10px] font-bold text-[#1A1A2E] uppercase tracking-[0.15em]">LoveVerse</span>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 border border-[#EFE7DB] text-gray-400 hover:text-[#1A1A2E] transition-all z-10"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-8 sm:p-12">
          {/* Header */}
          <div className="mb-8">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] font-semibold mb-3">
              Love Letter
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] font-playfair leading-tight mb-3">
              {letter.title}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
              <span className="capitalize bg-[#F5F0EB] px-3 py-1 rounded-full">{letter.tone}</span>
              <span className="capitalize bg-[#F5F0EB] px-3 py-1 rounded-full">{letter.occasion}</span>
              <span className="capitalize bg-[#F5F0EB] px-3 py-1 rounded-full">{letter.length}</span>
            </div>
          </div>

          {/* Decorative Line */}
          <div className="relative mb-8">
            <div className="h-px bg-gradient-to-r from-[#D4AF37]/40 via-[#F7E7A1]/60 to-transparent" />
            <Heart className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 text-[#C9A96E] bg-[#FFFCF8] px-1" />
          </div>

          {/* Letter Content */}
          <div className="text-gray-700 leading-[2.1] font-serif text-[15px] sm:text-[17px] whitespace-pre-line">
            {letter.content}
          </div>

          {/* Signature */}
          <div className="mt-10 pt-8 border-t border-[#EFE7DB]">
            <p className="text-sm text-gray-400 font-poppins">Yours truly,</p>
            <p className="text-base font-semibold text-[#1A1A2E] font-playfair mt-1">LoveVerse</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 mt-8 pt-6 border-t border-[#EFE7DB]">
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#1A1A2E] text-white rounded-full text-xs font-medium hover:bg-[#2A2A4E] transition-all"
            >
              <Copy className="w-3.5 h-3.5" />
              Copy Letter
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 border border-[#EFE7DB] text-[#1A1A2E] rounded-full text-xs font-medium hover:border-[#C9A96E] transition-all">
              <Bookmark className="w-3.5 h-3.5" />
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}