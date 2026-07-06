"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, GOLD_BORDER, GOLD_GLOW } from "./constants";

interface RevealPhotoProps {
  src?: string;
  alt?: string;
  visible: boolean;
}

export default function RevealPhoto({ src, alt = "Surprise photo", visible }: RevealPhotoProps) {
  if (!src) return null;

  return (
    <motion.div
      className="relative w-full max-w-[320px] mx-auto rounded-2xl overflow-hidden"
      style={{
        border: `1px solid ${GOLD_BORDER}`,
        boxShadow: `0 8px 40px ${GOLD_GLOW}, 0 0 0 1px rgba(201, 168, 76, 0.1) inset`,
      }}
      initial={{ opacity: 0, scale: 1.08, y: 20 }}
      animate={
        visible
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 1.08, y: 20 }
      }
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {/* Glass reflection overlay */}
      <div
        className="absolute inset-0 z-10 pointer-events-none rounded-2xl"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%, rgba(255,255,255,0.03) 100%)",
        }}
      />

      {/* Image with blur reveal */}
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-auto object-cover rounded-2xl"
        style={{ filter: visible ? "blur(0px)" : "blur(20px)" }}
        animate={{ filter: visible ? "blur(0px)" : "blur(20px)" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      {/* Subtle breathing animation */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{ boxShadow: `inset 0 0 30px ${GOLD_GLOW}` }}
        animate={{ opacity: [0, 0.3, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}