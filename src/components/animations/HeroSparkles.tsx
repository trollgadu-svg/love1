"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SPARKLE_COUNT = 10;

function createSparklePositions() {
  return Array.from({ length: SPARKLE_COUNT }).map(() => {
    const left = 8 + Math.random() * 84;
    const top = 8 + Math.random() * 72;
    const size = 8 + Math.random() * 16;
    const delay = Math.random() * 3;
    const duration = 4 + Math.random() * 3;
    const hue = 330 + Math.random() * 18;

    return {
      left: `${left}%`,
      top: `${top}%`,
      size,
      delay,
      duration,
      hue,
    };
  });
}

export default function HeroSparkles() {
  const [sparkles, setSparkles] = useState<
    { left: string; top: string; size: number; delay: number; duration: number; hue: number }[] | null
  >(null);
  const [mounted, setMounted] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const positions = createSparklePositions();
    setSparkles(positions);
    setMounted(true);
    if (typeof window !== "undefined") {
      // debug: confirm client mount
      console.debug("HeroSparkles mounted", positions.length);
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!mounted || !sparkles) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {sparkles.map(({ left, top, size, delay, duration, hue }, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full shadow-[0_0_24px_rgba(255,92,148,0.35)]"
          style={{
            left,
            top,
            width: `${size}px`,
            height: `${size}px`,
            background: `radial-gradient(circle at 30% 30%, hsla(${hue}, 100%, 88%, 0.95), hsla(${hue}, 90%, 70%, 0.2) 55%, transparent 90%)`,
          }}
          initial={{ opacity: 0, y: 0, scale: 0.3 }}
          animate={{
            opacity: [0, 0.8, 0.4, 0],
            y: [0, -12, -6, 0],
            scale: [0.3, 1.05, 0.95, 1],
          }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
      ))}

      <motion.span
        className="pointer-events-none absolute inset-x-0 top-14 flex justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.08, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <span className="hidden sm:block text-[84px] md:text-[110px] lg:text-[132px] font-black tracking-[0.35em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#ff5d8f] via-[#ff7fa8] to-[#ffc7de] opacity-10 select-none">
          loveverse
        </span>
      </motion.span>
    </div>
  );
}
