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
    <div className="flex flex-col items-center lg:items-start gap-3">
      {/* Badge */}
      {badge && (
        <motion.div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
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
            className="text-[11px] font-semibold tracking-[0.08em] uppercase"
            style={{ color: LUXURY_GOLD }}
          >
            {badge}
          </span>
        </motion.div>
      )}

      {/* Title */}
      <motion.h2
        className="font-serif text-[clamp(1.8rem,4vw,3rem)] font-bold leading-[1.1] tracking-tight"
        style={{ color: WARM_WHITE }}
        initial={{ opacity: 0, y: 20 }}
        animate={
          titleVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 20 }
        }
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {title}
      </motion.h2>

      {/* Couple Names */}
      {coupleNames && (
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, y: 15, scale: 0.95 }}
          animate={
            namesVisible
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 15, scale: 0.95 }
          }
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span
            className="font-serif text-xl sm:text-2xl font-light tracking-wide"
            style={{ color: `${LUXURY_GOLD}CC` }}
          >
            {coupleNames}
          </span>
        </motion.div>
      )}
    </div>
  );
}