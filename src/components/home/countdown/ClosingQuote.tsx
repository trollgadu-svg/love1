"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE } from "./constants";
import { CLOSING_QUOTE, CLOSING_SIGNATURE } from "./constants/timelineConfig";

interface ClosingQuoteProps {
  quote?: {
    text: string;
    signature: string;
  };
}

export default function ClosingQuote({ quote }: ClosingQuoteProps) {
  const text = quote?.text || CLOSING_QUOTE;
  const signature = quote?.signature || CLOSING_SIGNATURE;

  return (
    <motion.div
      className="flex flex-col items-center text-center gap-6 py-16 sm:py-20"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {/* Elegant divider */}
      <motion.div
        className="w-16 h-px"
        style={{ backgroundColor: LUXURY_GOLD }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      {/* Quote */}
      <motion.p
        className="font-serif text-lg sm:text-xl md:text-2xl font-light italic leading-relaxed max-w-2xl"
        style={{ color: "rgba(245,240,235,0.7)" }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        &ldquo;{text}&rdquo;
      </motion.p>

      {/* Signature */}
      <motion.p
        className="text-sm font-medium tracking-wider"
        style={{ color: LUXURY_GOLD }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        {signature}
      </motion.p>
    </motion.div>
  );
}
