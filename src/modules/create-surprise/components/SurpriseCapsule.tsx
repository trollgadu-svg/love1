"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Heart, Gem, Mail } from "lucide-react";

export type CapsuleVariant = "birthday" | "anniversary" | "proposal";

interface CapsuleConfig {
  glow: string;
  seam: string;
  shell: string;
  inner: React.ReactNode;
  label: string;
}

/** Original LoveVerse "Surprise Capsule" — a glass keepsake that holds a
 *  floating memory card, a sealed letter and a soft light. The inner scene
 *  changes subtly with the selected experience. Pure CSS/SVG, no images. */
export default function SurpriseCapsule({ variant }: { variant: CapsuleVariant }) {
  const reduce = useReducedMotion();

  const config: Record<CapsuleVariant, CapsuleConfig> = {
    birthday: {
      glow: "rgba(246,193,92,0.32)",
      seam: "linear-gradient(120deg,#F6C15C,#E8796B)",
      shell: "linear-gradient(160deg,rgba(253,246,238,0.14),rgba(253,246,238,0.04))",
      label: "CELEBRATE",
      inner: <Heart className="h-7 w-7 text-[#F6C15C]" />,
    },
    anniversary: {
      glow: "rgba(201,168,76,0.3)",
      seam: "linear-gradient(120deg,#C9A84C,#B76E79)",
      shell: "linear-gradient(160deg,rgba(247,241,230,0.14),rgba(247,241,230,0.04))",
      label: "REMEMBER",
      inner: <Mail className="h-7 w-7 text-[#C9A84C]" />,
    },
    proposal: {
      glow: "rgba(216,196,154,0.3)",
      seam: "linear-gradient(120deg,#D8C49A,#5D2333)",
      shell: "linear-gradient(160deg,rgba(244,239,230,0.12),rgba(244,239,230,0.03))",
      label: "ASK",
      inner: <Gem className="h-7 w-7 text-[#D8C49A]" />,
    },
  };

  const cfg = config[variant];

  return (
    <div className="relative select-none" role="img" aria-label={`LoveVerse Surprise Capsule — ${cfg.label} mode`}>
      {/* Soft halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: `radial-gradient(circle, ${cfg.glow} 0%, transparent 65%)`,
        }}
      />

      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
        style={{ filter: reduce ? undefined : "drop-shadow(0 30px 60px rgba(0,0,0,0.45))" }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-56 w-44 sm:h-64 sm:w-48"
        >
          {/* Capsule shell */}
          <div
            className="absolute inset-0 rounded-[6rem/5rem] border border-white/15"
            style={{
              background: cfg.shell,
              boxShadow:
                "inset 0 2px 24px rgba(255,255,255,0.06), inset 0 -12px 32px rgba(0,0,0,0.25)",
            }}
          />
          {/* Seam */}
          <div
            aria-hidden="true"
            className="absolute left-3 right-3 top-1/2 h-[3px] -translate-y-1/2 rounded-full opacity-80"
            style={{ background: cfg.seam }}
          />
          {/* Cap */}
          <div className="absolute -top-3 left-1/2 h-10 w-24 -translate-x-1/2 rounded-full border border-white/15 bg-white/[0.06]" />

          {/* Inner: floating memory card */}
          <motion.div
            animate={reduce ? undefined : { y: [0, -7, 0], rotate: [0, 2.5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-[30%] w-20 -translate-x-1/2 rounded-md border border-white/20 bg-[#FDF6EE] p-2 shadow-xl"
            style={{ transform: "translateX(-50%) rotate(-4deg)" }}
          >
            <div
              aria-hidden="true"
              className="flex h-16 w-full items-center justify-center rounded-sm"
              style={{ background: cfg.seam }}
            >
              {cfg.inner}
            </div>
            <div className="mt-1.5 space-y-1">
              <div className="h-1 w-full rounded-full bg-black/15" />
              <div className="h-1 w-2/3 rounded-full bg-black/10" />
            </div>
          </motion.div>

          {/* Floating letter */}
          <motion.div
            animate={reduce ? undefined : { y: [0, 6, 0], rotate: [4, -2, 4] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="absolute bottom-[22%] right-1/2 mr-6 h-9 w-12 rounded-sm border border-[#B76E79]/20 bg-[#F1E7D3] p-1.5 shadow-lg"
            style={{ transform: "rotate(7deg)" }}
          >
            <div className="h-full w-full rounded-[2px] bg-gradient-to-br from-[#5D2333]/70 to-[#B76E79]/60" />
          </motion.div>

          {/* Sparkles around the capsule */}
          <Sparkles
            aria-hidden="true"
            className="absolute -left-4 top-8 h-4 w-4"
            style={{ color: cfg.seam }}
          />
          <motion.span
            aria-hidden="true"
            animate={reduce ? undefined : { opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -right-3 bottom-10 h-2 w-2 rounded-full"
            style={{ background: "#C9A84C" }}
          />
        </motion.div>
      </motion.div>

      <p
        className="mt-8 text-center text-[10px] font-semibold uppercase tracking-[0.45em]"
        style={{ color: "#A0927E" }}
      >
        {cfg.label}
      </p>
    </div>
  );
}