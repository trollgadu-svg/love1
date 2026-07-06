"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD } from "./constants";

export default function EmptyTimeline() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-20 gap-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        className="w-20 h-20 rounded-full flex items-center justify-center"
        style={{
          backgroundColor: `${LUXURY_GOLD}10`,
          border: `1px solid rgba(201, 168, 76, 0.3)`,
        }}
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={LUXURY_GOLD} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      </motion.div>

      <div className="text-center">
        <p className="font-serif text-lg font-medium mb-2" style={{ color: "rgba(245,240,235,0.6)" }}>
          No Milestones Yet
        </p>
        <p className="text-sm font-light" style={{ color: "rgba(245,240,235,0.4)" }}>
          The journey will be documented here as moments unfold.
        </p>
      </div>
    </motion.div>
  );
}