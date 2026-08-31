"use client";

import { motion } from "framer-motion";
import { Pause, Play, RotateCcw, X } from "lucide-react";

interface DemoChromeProps {
  label: string;
  step: number;
  total: number;
  progress: number;
  playing: boolean;
  onToggle: () => void;
  onRestart: () => void;
  onClose: () => void;
  children: React.ReactNode;
}

/** Shared header, progress bar and transport controls for the proposal demos. */
export default function DemoChrome({
  label,
  step,
  total,
  progress,
  playing,
  onToggle,
  onRestart,
  onClose,
  children,
}: DemoChromeProps) {
  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-[#c9a84c]/20 bg-[#0d0912]">
      <div className="flex items-center justify-between border-b border-white/8 px-5 py-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c9a84c]">
          {label}
        </span>
        <span className="text-xs tabular-nums text-[#8f8271]">
          {String(step + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      <div aria-hidden="true" className="h-1 w-full bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-[#c9a84c] to-[#e6cc8a]"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      <div className="px-5 py-8 sm:px-9">{children}</div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 px-5 py-4">
        <div className="flex items-center gap-2">
          <IconButton onClick={onToggle} label={playing ? "Pause" : "Play"}>
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </IconButton>
          <IconButton onClick={onRestart} label="Restart">
            <RotateCcw className="h-4 w-4" />
          </IconButton>
          <span className="ml-1 hidden text-[11px] uppercase tracking-wider text-[#8f8271] sm:inline">
            {playing ? "Playing" : "Paused"}
          </span>
        </div>
        <button
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-[#c9bda9] transition-colors hover:border-white/25 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
          Close demo
        </button>
      </div>
    </div>
  );
}

function IconButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-[#f4efe6] transition-colors hover:border-[#c9a84c]/50 hover:bg-[#c9a84c]/10"
    >
      {children}
    </button>
  );
}
