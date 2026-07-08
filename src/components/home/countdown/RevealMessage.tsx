"use client";

import { motion } from "framer-motion";

interface RevealMessageProps {
  paragraphs: string[] | undefined;
  visible: boolean;
}

export default function RevealMessage({ paragraphs, visible }: RevealMessageProps) {
  if (!paragraphs?.length) return null;

  return (
    <div className="w-full max-w-[520px] mx-auto lg:mx-0 space-y-5">
      {paragraphs.map((text, index) => (
        <motion.p
          key={text}
          className="text-sm sm:text-base leading-[1.85] tracking-wide font-light"
          style={{ color: "rgba(245, 240, 235, 0.7)" }}
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={
            visible
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 16, filter: "blur(6px)" }
          }
          transition={{
            duration: 0.8,
            delay: index * 0.2,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {text}
        </motion.p>
      ))}
    </div>
  );
}