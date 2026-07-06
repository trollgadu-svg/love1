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
      className="pt-4"
      initial={{ opacity: 0, y: 10 }}
      animate={
        visible
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 10 }
      }
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <span
        className="font-serif text-lg italic tracking-wide"
        style={{ color: `${LUXURY_GOLD}CC` }}
      >
        {text}
      </span>
    </motion.div>
  );
}