"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ProposalObjectProps {
  glowX: number;
  glowY: number;
}

/** A luxury ring presented in a spotlight — CSS/SVG only, no heavy 3D. */
export default function ProposalObject({ glowX, glowY }: ProposalObjectProps) {
  const reduce = useReducedMotion();

  return (
    <div className="perspective-container relative mx-auto flex h-[340px] w-full max-w-md items-center justify-center sm:h-[400px]">
      {/* Ambient pedestal glow follows the pointer */}
      <div
        aria-hidden="true"
        className="absolute h-64 w-64 rounded-full blur-[80px] transition-all duration-500"
        style={{
          background: "radial-gradient(circle, rgba(201,168,76,0.28) 0%, transparent 70%)",
          left: `${glowX}%`,
          top: `${glowY}%`,
          transform: "translate(-50%, -50%)",
        }}
      />

      <motion.div
        animate={reduce ? {} : { rotate: [0, 2, -2, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex flex-col items-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Ring */}
        <div className="relative flex h-40 w-40 items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute -inset-8 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(201,168,76,0.18) 0%, transparent 65%)",
            }}
          />
          <svg viewBox="0 0 120 120" className="h-full w-full" role="img" aria-label="A gold engagement ring">
            <defs>
              <linearGradient id="ring-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e6cc8a" />
                <stop offset="45%" stopColor="#c9a84c" />
                <stop offset="100%" stopColor="#8a6a2f" />
              </linearGradient>
              <linearGradient id="ring-sheen" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#fff" stopOpacity="0" />
                <stop offset="50%" stopColor="#fff" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="gem" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="60%" stopColor="#cdd6e6" />
                <stop offset="100%" stopColor="#7e8aa3" />
              </linearGradient>
            </defs>
            {/* band */}
            <circle cx="60" cy="72" r="30" fill="none" stroke="url(#ring-gold)" strokeWidth="6" />
            {/* diamond */}
            <path
              d="M60 22 L74 38 L60 58 L46 38 Z"
              fill="url(#gem)"
              stroke="url(#ring-gold)"
              strokeWidth="1.4"
            />
            <path d="M60 28 L67 38 L60 50 L53 38 Z" fill="#ffffff" opacity="0.7" />
            {/* light sweep */}
            <rect x="0" y="0" width="120" height="120" fill="url(#ring-sheen)" opacity="0.35" />
          </svg>
        </div>

        {/* Spotlight column */}
        <div className="relative mt-6 h-24 w-1.5 rounded-full bg-gradient-to-b from-[#e6cc8a]/70 to-transparent" />

        {/* Base */}
        <div className="mt-3 h-3 w-32 rounded-full bg-[#17120a] shadow-[0_6px_24px_rgba(0,0,0,0.6)]">
          <div className="mx-auto h-3 w-20 rounded-full bg-gradient-to-b from-[#c9a84c]/40 to-transparent" />
        </div>

        {/* Caption */}
        <p className="mt-6 text-center text-[11px] uppercase tracking-[0.3em] text-[#8f8271]">
          The moment, presented
        </p>
      </motion.div>
    </div>
  );
}
