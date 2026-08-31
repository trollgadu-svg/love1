"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Lock, ArrowRight, X } from "lucide-react";
import { INSTAGRAM_URL } from "../data/config";

interface VaultEntry {
  id: string;
  label: string;
  emoji: string;
  text: string;
  gradient: string;
}

const vaultEntries: VaultEntry[] = [
  {
    id: "first-day",
    label: "Our First Day",
    emoji: "\u2615",
    text: "September, a rainy street, and one umbrella. I still remember your exact laugh.",
    gradient: "from-[#4b3a52] to-[#2c2a38]",
  },
  {
    id: "favorites",
    label: "Our Favorite Memories",
    emoji: "\u2661",
    text: "The rooftop, the fireworks, the 2 a.m. conversations that made everything okay.",
    gradient: "from-[#5d2333] to-[#3a1a24]",
  },
  {
    id: "photos",
    label: "Our Photos",
    emoji: "\u2296",
    text: "Hundreds of frames. My favorite is the one where we're laughing for no reason.",
    gradient: "from-[#7a6a8f] to-[#2c2a38]",
  },
  {
    id: "song",
    label: "Our Song",
    emoji: "\u266a",
    text: "It played the night we met. Now it only ever reminds me of home, which is you.",
    gradient: "from-[#8b3a5a] to-[#5d2333]",
  },
  {
    id: "story",
    label: "Our Story",
    emoji: "\u2726",
    text: "Neither of us saw it coming. Everyone else did. You'll always be my favorite plot twist.",
    gradient: "from-[#4b3a52] to-[#7a6a8f]",
  },
  {
    id: "future",
    label: "Our Future",
    emoji: "\u2600",
    text: "The plans we keep folding into one another. I'll be there for all of them.",
    gradient: "from-[#a5792f] to-[#5d2333]",
  },
];

export default function MemoryVaultDemo() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = vaultEntries.find((e) => e.id === activeId) ?? null;

  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-[#c9a84c]/25 bg-[#1c1b24] text-[#f2e6d8]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#5d2333] via-[#c9a84c]/50 to-[#2c2a38]" />
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c9a84c]">
          <Lock className="h-3.5 w-3.5" /> The Memory Vault
        </span>
        <span className="text-xs text-white/40">A private place for us</span>
      </div>

      <div className="relative px-6 py-8 sm:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {vaultEntries.map((entry) => (
            <button
              key={entry.id}
              onClick={() => setActiveId(activeId === entry.id ? null : entry.id)}
              className={`group rounded-xl border px-3 py-5 text-center transition-all ${
                activeId === entry.id
                  ? "border-[#c9a84c]/60 bg-[#c9a84c]/10"
                  : "border-white/10 bg-white/[0.03] hover:border-[#c9a84c]/40 hover:bg-[#c9a84c]/5"
              }`}
              aria-pressed={activeId === entry.id}
              aria-label={`Open ${entry.label}`}
            >
              <span className="block text-2xl transition-transform group-hover:scale-110">
                {entry.emoji}
              </span>
              <span className="mt-2 block text-xs font-medium text-[#f2e6d8]/80">
                {entry.label}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {active && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4 }}
              className={`relative mt-5 overflow-hidden rounded-xl bg-gradient-to-br ${active.gradient} p-6 min-h-28`}
            >
              <X
                className="absolute right-3 top-3 h-4 w-4 cursor-pointer text-white/50 hover:text-white"
                onClick={() => setActiveId(null)}
              />
              <p className="text-[11px] uppercase tracking-[0.25em] text-white/60">{active.label}</p>
              <p className="mt-2 font-playfair text-[15px] italic leading-relaxed text-white/90">
                {active.text}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {!active && (
          <p className="mt-5 text-center text-xs text-white/40">
            Tap a memory to open it. Some memories deserve their own place.
          </p>
        )}

        <div className="mt-6 flex justify-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#c9a84c] px-6 py-2.5 text-sm font-semibold text-[#2c2a38] transition-colors hover:bg-[#d4b555]"
          >
            Create This Experience <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}