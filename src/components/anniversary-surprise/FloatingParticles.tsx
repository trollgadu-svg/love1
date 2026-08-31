"use client";

import { motion } from "framer-motion";

interface Particle {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

const particles: Particle[] = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  size: 2 + (i % 5),
  delay: (i % 10) * 0.6,
  duration: 8 + (i % 7),
  color: i % 3 === 0 ? "bg-rose-300/40" : i % 3 === 1 ? "bg-purple-300/30" : "bg-amber-200/40",
}));

export default function FloatingParticles({ count = 28 }: { count?: number }) {
  const visible = particles.slice(0, count);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {visible.map((p) => (
        <motion.span
          key={p.id}
          className={`dust-particle absolute rounded-full ${p.color}`}
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{
            y: [0, -40, 0],
            x: [0, 12, 0],
            opacity: [0, 0.5, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}