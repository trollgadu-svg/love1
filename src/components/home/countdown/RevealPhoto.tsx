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
      className="relative w-full max-w-[340px] mx-auto"
      initial={{ opacity: 0, scale: 1.08, y: 20 }}
      animate={
        visible
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 1.08, y: 20 }
      }
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {/* Museum-grade floating frame */}
      <div
        className="relative rounded-[1.25rem] overflow-hidden"
        style={{
          padding: "3px",
          background: "linear-gradient(135deg, rgba(201,168,76,0.35), rgba(201,168,76,0.08) 30%, rgba(201,168,76,0.05) 60%, rgba(201,168,76,0.2) 100%)",
          boxShadow: `0 20px 60px rgba(0,0,0,0.25), 0 0 80px ${GOLD_GLOW}, 0 0 0 1px rgba(201,168,76,0.12)`,
        }}
      >
        {/* Top edge reflection */}
        <div className="pointer-events-none absolute top-0 left-[15%] right-[15%] h-px z-20" 
          style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)" }} 
        />

        {/* Inner frame */}
        <div className="relative rounded-[1.15rem] overflow-hidden bg-black/20">
          {/* Glass reflection overlay */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 45%, rgba(255,255,255,0.03) 100%)",
            }}
          />

          {/* Image with blur reveal */}
          <motion.img
            src={src}
            alt={alt}
            className="w-full h-auto object-cover"
            style={{ filter: visible ? "blur(0px)" : "blur(20px)" }}
            animate={{ filter: visible ? "blur(0px)" : "blur(20px)" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />

          {/* Subtle breathing glow */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{ boxShadow: `inset 0 0 40px ${GOLD_GLOW}` }}
            animate={{ opacity: [0, 0.35, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Bottom gradient fade */}
          <div className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.3), transparent)" }}
          />
        </div>
      </div>

      {/* Soft reflection below frame */}
      <motion.div
        className="absolute -bottom-6 left-[10%] right-[10%] h-4 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(201,168,76,0.1) 0%, transparent 70%)",
        }}
        animate={{ opacity: visible ? [0.4, 0.7, 0.4] : 0 }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}