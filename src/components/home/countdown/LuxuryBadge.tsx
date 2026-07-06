"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, GOLD_BORDER } from "./constants";
import { Gift } from "lucide-react";

interface LuxuryBadgeProps {
  text?: string;
}

export default function LuxuryBadge({ text = "Upcoming Surprise" }: LuxuryBadgeProps) {
  return (
    <motion.div
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
      style={{
        backgroundColor: "rgba(201, 168, 76, 0.08)",
        border: `1px solid ${GOLD_BORDER}`,
      }}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Gift size={12} style={{ color: LUXURY_GOLD }} />
      <span
        className="text-[11px] font-semibold tracking-[0.08em] uppercase"
        style={{ color: LUXURY_GOLD }}
      >
        {text}
      </span>
    </motion.div>
  );
}