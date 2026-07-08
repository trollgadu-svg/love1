"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD } from "./constants";

interface RevealSignatureProps {
  text?: string;
  visible: boolean;
}

export default function RevealSignature({ text, visible }: RevealSignatureProps) {
  if (!text) return null;

  return (
    <motion.div
      className="flex items-center gap-3"
      initial={{ opacity: 0, y: 12 }}
      animate={
        visible
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 12 }
      }
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
    >
      <span className="h-px w-8" style={{ background: `linear-gradient(90deg, ${LUXURY_GOLD}, transparent)` }} />
      <span
        className="font-serif text-base italic tracking-wider"
        style={{ color: LUXURY_GOLD }}
      >
        {text}
      </span>
    </motion.div>
  );
}