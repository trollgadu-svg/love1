"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE } from "./constants";

interface RevealHeadingProps {
  badge?: string;
  title: string;
  coupleNames?: string;
  badgeVisible: boolean;
  titleVisible: boolean;
  namesVisible: boolean;
}

export default function RevealHeading({
  badge,
  title,
  coupleNames,
  badgeVisible,
  titleVisible,
  namesVisible,
}: RevealHeadingProps) {
  return (
    <div className="flex flex-col items-center lg:items-start gap-4">
      {/* Badge */}
      {badge && (
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
          style={{
            backgroundColor: "rgba(201, 168, 76, 0.08)",
            border: "1px solid rgba(201, 168, 76, 0.2)",
          }}
          initial={{ opacity: 0, y: -8, scale: 0.95 }}
          animate={
            badgeVisible
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: -8, scale: 0.95 }
          }
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span
            className="text-[10px] font-semibold tracking-[0.12em] uppercase"
            style={{ color: LUXURY_GOLD }}
          >
            {badge}
          </span>
        </motion.div>
      )}

      {/* Title - editorial serif with refined spacing */}
      <div className="relative">
        <motion.h2
          className="font-serif text-[clamp(1.8rem,5vw,3.2rem)] font-bold leading-[1.08] tracking-tight"
          style={{ color: WARM_WHITE }}
          initial={{ opacity: 0, y: 20 }}
          animate={
            titleVisible
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 20 }
          }
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h2>
        {/* Subtle underline accent */}
        <motion.div
          className="absolute -bottom-2 left-0 h-px"
          style={{
            background: `linear-gradient(90deg, ${LUXURY_GOLD}, transparent)`,
          }}
          initial={{ width: "0%" }}
          animate={titleVisible ? { width: "40%" } : { width: "0%" }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        />
      </div>

      {/* Couple Names */}
      {coupleNames && (
        <motion.div
          className="flex items-center gap-3 mt-1"
          initial={{ opacity: 0, y: 15, scale: 0.95 }}
          animate={
            namesVisible
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 15, scale: 0.95 }
          }
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="h-px w-6" style={{ background: LUXURY_GOLD }} />
          <span
            className="font-serif text-lg sm:text-xl font-light tracking-wider"
            style={{ color: `${LUXURY_GOLD}CC` }}
          >
            {coupleNames}
          </span>
          <span className="h-px w-6" style={{ background: LUXURY_GOLD }} />
        </motion.div>
      )}
    </div>
  );
}