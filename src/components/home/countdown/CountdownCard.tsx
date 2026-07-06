"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { GOLD_BORDER, GOLD_GLOW, WARM_WHITE } from "./constants";
import type { CountdownCardProps } from "./types";
import { motionPresets } from "./constants/motionPresets";

function CountdownCard({ value, label, ariaLabel, delay = 0 }: CountdownCardProps) {
  const displayValue = String(value).padStart(2, "0");

  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      <motion.div
        className="relative flex flex-col items-center justify-center w-[68px] h-[78px] sm:w-[88px] sm:h-[96px] rounded-xl sm:rounded-2xl overflow-hidden"
        style={{
          background: "linear-gradient(155deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02) 42%, rgba(201,168,76,0.035))",
          border: `1px solid ${GOLD_BORDER}`,
          backdropFilter: "blur(12px)",
          boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 -18px 36px rgba(0,0,0,0.18), 0 10px 28px rgba(0, 0, 0, 0.26)`,
        }}
        whileHover={{
          y: -2,
          borderColor: "rgba(201, 168, 76, 0.4)",
          boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 8px 30px ${GOLD_GLOW}`,
          transition: motionPresets.hover,
        }}
        role="timer"
        aria-label={ariaLabel}
        suppressHydrationWarning
      >
        {/* Inner glow */}
        <div
          className="absolute inset-0 rounded-xl sm:rounded-2xl pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, rgba(201, 168, 76, 0.06) 0%, transparent 70%)`,
          }}
        />

        <div
          className="absolute left-3 right-3 top-2 h-px pointer-events-none"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)",
          }}
        />

        {/* Value */}
        <motion.span
          key={displayValue}
          className="font-serif text-[28px] sm:text-[36px] font-bold leading-none tracking-tight"
          style={{ color: WARM_WHITE }}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={motionPresets.fast}
          suppressHydrationWarning
        >
          {displayValue}
        </motion.span>

        {/* Label */}
        <span
          className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] uppercase mt-1"
          style={{ color: "rgba(201, 168, 76, 0.6)" }}
        >
          {label}
        </span>
      </motion.div>
    </motion.div>
  );
}

export default memo(CountdownCard);
