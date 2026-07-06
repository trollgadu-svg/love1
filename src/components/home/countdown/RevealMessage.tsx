"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE } from "./constants";

interface RevealMessageProps {
  paragraphs?: string[];
  visible: boolean;
}

const easeOut = [0.25, 0.46, 0.45, 0.94] as const;

const paragraphVariant = {
  hidden: { opacity: 0, y: 15 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.4,
      ease: easeOut,
    },
  }),
};

export default function RevealMessage({ paragraphs, visible }: RevealMessageProps) {
  if (!paragraphs || paragraphs.length === 0) return null;

  return (
    <div className="max-w-[480px] space-y-4">
      {paragraphs.map((text, i) => (
        <motion.p
          key={i}
          className="text-sm sm:text-base leading-relaxed font-light"
          style={{ color: "rgba(245, 240, 235, 0.75)" }}
          variants={paragraphVariant}
          initial="hidden"
          animate={visible ? "visible" : "hidden"}
          custom={i}
        >
          {text}
        </motion.p>
      ))}
    </div>
  );
}