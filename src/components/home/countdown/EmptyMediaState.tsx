"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD } from "./constants";

export default function EmptyMediaState() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-20 gap-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Elegant placeholder icon */}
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
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke={LUXURY_GOLD}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M23 7l-7 5 7 5V7z" />
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
        </svg>
      </motion.div>

      {/* Message */}
      <div className="text-center">
        <p
          className="font-serif text-lg font-medium mb-2"
          style={{ color: "rgba(245,240,235,0.6)" }}
        >
          No Memories Yet
        </p>
        <p className="text-sm font-light" style={{ color: "rgba(245,240,235,0.4)" }}>
          Your precious moments will appear here.
        </p>
      </div>
    </motion.div>
  );
}