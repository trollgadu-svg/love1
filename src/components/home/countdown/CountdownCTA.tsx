"use client";

import { motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import { LUXURY_GOLD, GOLD_GLOW } from "./constants";
import { motionPresets, luxuryInteractions } from "./constants/motionPresets";

interface CountdownCTAProps {
  label?: string;
  helperText?: string;
  onClick?: () => void;
}

export default function CountdownCTA({
  label = "View Surprise Countdown",
  helperText = "Crafted exclusively for someone special",
  onClick,
}: CountdownCTAProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <motion.button
        type="button"
        className="group relative inline-flex items-center gap-3 px-7 py-3.5 sm:px-8 sm:py-4 rounded-2xl text-sm font-semibold tracking-wide overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0F]"
        style={{
          background: `linear-gradient(135deg, ${LUXURY_GOLD}, #B8942E, ${LUXURY_GOLD})`,
          color: "#0F0F0F",
          boxShadow: `0 4px 20px ${GOLD_GLOW}, 0 1px 0 rgba(255, 255, 255, 0.15) inset`,
        }}
        whileHover={{
          y: -2,
          boxShadow: `0 8px 30px ${GOLD_GLOW}, 0 1px 0 rgba(255, 255, 255, 0.2) inset`,
          transition: motionPresets.hover,
        }}
        whileTap={luxuryInteractions.tap}
        onClick={onClick}
        aria-label={label}
      >
        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)`,
            transform: "skewX(-20deg)",
          }}
          animate={{
            x: ["-100%", "200%"],
          }}
          transition={{ ...motionPresets.slow, duration: 3, repeat: Infinity, delay: 1 }}
        />

        <span className="relative z-10">{label}</span>
        <motion.div
          className="relative z-10 flex items-center"
          animate={{ x: [0, 3, 0] }}
          transition={{ ...motionPresets.slow, duration: 1.5, repeat: Infinity }}
        >
          <ArrowRight size={16} />
        </motion.div>
      </motion.button>

      <motion.p
        className="text-[12px] font-light tracking-wide"
        style={{ color: "rgba(245, 240, 235, 0.4)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <Heart size={10} className="inline mr-1" style={{ color: `${LUXURY_GOLD}66` }} />
        {helperText}
      </motion.p>
    </div>
  );
}
