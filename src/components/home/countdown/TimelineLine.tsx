"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD } from "./constants";

interface TimelineLineProps {
  totalNodes: number;
  activeIndex: number;
}

export default function TimelineLine({ totalNodes, activeIndex }: TimelineLineProps) {
  const progress = totalNodes > 0 ? (activeIndex + 1) / totalNodes : 0;

  return (
    <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden lg:block">
      {/* Background line */}
      <div
        className="absolute inset-0 w-full"
        style={{ backgroundColor: "rgba(201, 168, 76, 0.15)" }}
      />

      {/* Animated progress line */}
      <motion.div
        className="absolute top-0 left-0 w-full"
        style={{ backgroundColor: LUXURY_GOLD }}
        initial={{ height: "0%" }}
        animate={{ height: `${progress * 100}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  );
}