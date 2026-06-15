"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const HEART_COUNT = 28;

function createHeartPositions() {
  return Array.from({ length: HEART_COUNT }).map((_, index) => {
    const left = ((index * 12) % 100) + Math.random() * 8;
    const size = 18 + Math.round(Math.random() * 18);
    const delay = (index * 0.35) % 4;

    return {
      left: `${left}%`,
      size,
      delay,
    };
  });
}

export default function FloatingHearts() {
  const [positions, setPositions] = useState<
    { left: string; size: number; delay: number }[] | null
  >(null);
  const [visible, setVisible] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const p = createHeartPositions();
    setPositions(p);
    setVisible(true);

    if (typeof window !== "undefined") {
      console.debug("FloatingHearts mounted", p.length);
    }

    const timer = window.setTimeout(() => setVisible(false), 10000);
    return () => window.clearTimeout(timer);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!visible || !positions) return null;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">

      {positions.map(({ left, size, delay }, index) => (
        <motion.div
          key={index}
          initial={{
            y: "110vh",
            opacity: 0,
            scale: 0.5,
            rotate: -10,
          }}
          animate={{
            y: "-15vh",
            opacity: [0, 0.85, 0],
            scale: [0.5, 1.05, 0.75],
            rotate: [-10, 10, -5],
          }}
          transition={{
            duration: 8,
            repeat: 0,
            delay,
            ease: "easeInOut",
          }}
          style={{
            left,
          }}
          className="absolute text-pink-400"
        >
          <span style={{ fontSize: `${size}px` }}>❤️</span>
        </motion.div>
      ))}
    </div>
  );
}