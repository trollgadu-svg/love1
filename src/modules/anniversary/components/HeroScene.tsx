"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { Camera, Heart, Sparkles } from "lucide-react";

export function AmbientParticles() {
  const reduced = useReducedMotion();
  const dots = [
    { x: "8%", y: "22%", s: 3, d: 0 },
    { x: "85%", y: "30%", s: 4, d: 1.2 },
    { x: "70%", y: "12%", s: 2, d: 2.1 },
    { x: "15%", y: "72%", s: 3, d: 0.6 },
    { x: "90%", y: "66%", s: 3, d: 1.8 },
    { x: "40%", y: "88%", s: 2, d: 2.6 },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-[#c9a84c]/40"
          style={{ left: p.x, top: p.y, width: p.s, height: p.s }}
          animate={reduced ? undefined : { y: [0, -28, 0], opacity: [0, 0.7, 0] }}
          transition={{ duration: 7, delay: p.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export function InteractiveCard() {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 });

  return (
    <div
      className="relative"
      style={{ perspective: 1200 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        rotateY.set(px * 8);
        rotateX.set(-py * 8);
      }}
      onMouseLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full max-w-md rounded-[2rem] border border-[#c9a84c]/25 bg-white/70 p-8 shadow-[0_40px_80px_rgba(93,35,51,0.14)] backdrop-blur-xl"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#fff9f5]/80 to-[#f2e6d8]/60"
        />
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8b3a5a]">
              Emma <span className="mx-1 text-[#c9a84c]">•</span> Daniel
            </span>
            <Camera className="h-4 w-4 text-[#c9a84c]" />
          </div>

          <div className="mt-6 flex items-center justify-center">
            <div className="relative h-36 w-32 overflow-hidden rounded-2xl border border-[#c9a84c]/30 bg-gradient-to-br from-[#e9d9b4] to-[#c9a84c]/50">
              <Heart className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-white/70" />
              <Sparkles className="absolute right-2 top-2 h-4 w-4 text-white/80" />
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="font-playfair text-xl italic text-[#171717]">Still you.</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#8b3a5a]/70">
              5 wonderful years
            </p>
          </div>

          <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-[#c9a84c]/40 to-transparent" />

          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="rounded-full border border-[#8b3a5a]/20 bg-[#8b3a5a]/5 px-3 py-1 text-[11px] font-medium text-[#8b3a5a]">
              Our Story
            </span>
            <span className="rounded-full border border-[#c9a84c]/25 bg-[#c9a84c]/10 px-3 py-1 text-[11px] font-medium text-[#a5792f]">
              Your Song
            </span>
            <span className="rounded-full border border-[#171717]/15 px-3 py-1 text-[11px] font-medium text-[#171717]/70">
              ♪
            </span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.0 }}
        className="mt-6 text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#c9a84c]/30 bg-white/70 px-4 py-2 text-xs font-medium text-[#6d6455] backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c9a84c]" />
          Your love story, digitally reimagined
        </span>
      </motion.div>
    </div>
  );
}