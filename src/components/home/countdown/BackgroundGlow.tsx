"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, GOLD_GLOW, GOLD_GLOW_STRONG } from "./constants";

export default function BackgroundGlow() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent 40%, rgba(15,15,15,0.6) 100%)`,
        }}
      />

      {/* Warm gold ambient glow - top left */}
      <motion.div
        className="absolute top-[-200px] left-[-100px] w-[600px] h-[500px] rounded-full"
        style={{
          background: `radial-gradient(circle, ${GOLD_GLOW} 0%, transparent 70%)`,
        }}
        animate={{
          x: [0, 30, -20, 10, 0],
          y: [0, -20, 15, -10, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Warm gold ambient glow - top right */}
      <motion.div
        className="absolute top-[-150px] right-[-80px] w-[500px] h-[450px] rounded-full"
        style={{
          background: `radial-gradient(circle, ${GOLD_GLOW} 0%, transparent 70%)`,
        }}
        animate={{
          x: [0, -25, 15, -5, 0],
          y: [0, 15, -25, 5, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Spotlight glow - center */}
      <motion.div
        className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full"
        style={{
          background: `radial-gradient(circle, ${GOLD_GLOW_STRONG} 0%, ${GOLD_GLOW} 30%, transparent 70%)`,
        }}
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Bottom glow */}
      <motion.div
        className="absolute bottom-[-120px] left-[30%] w-[400px] h-[300px] rounded-full"
        style={{
          background: `radial-gradient(circle, ${GOLD_GLOW} 0%, transparent 60%)`,
        }}
        animate={{
          x: [0, 15, -25, 10, 0],
          y: [0, -10, 20, -15, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
        }}
      />
    </div>
  );
}