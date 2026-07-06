"use client";

import { motion } from "framer-motion";
import { Lock, Shield, Sparkles, Heart } from "lucide-react";
import { LUXURY_GOLD, GOLD_BORDER } from "./constants";

const badges = [
  { icon: Lock, label: "Private" },
  { icon: Shield, label: "Secure" },
  { icon: Sparkles, label: "Crafted with Love" },
  { icon: Heart, label: "Made by LoveVerse" },
];

export default function TrustBadges() {
  return (
    <motion.div
      className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.6 }}
    >
      {badges.map((badge, index) => (
        <motion.div
          key={badge.label}
          className="flex items-center gap-1.5"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 + index * 0.1, ease: "easeOut" }}
        >
          <badge.icon
            size={10}
            style={{ color: `${LUXURY_GOLD}99` }}
          />
          <span
            className="text-[11px] font-medium tracking-wide"
            style={{ color: "rgba(245, 240, 235, 0.5)" }}
          >
            {badge.label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}