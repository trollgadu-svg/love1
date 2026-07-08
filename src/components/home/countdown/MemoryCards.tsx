"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, GOLD_BORDER } from "./constants";

interface MemoryCardData {
  label?: string;
  description?: string;
  icon?: string;
}

interface MemoryCardsProps {
  cards?: MemoryCardData[];
  visible: boolean;
}

export default function MemoryCards({ cards, visible }: MemoryCardsProps) {
  if (!cards?.length) return null;

  return (
    <div className="w-full max-w-[520px] mx-auto lg:mx-0 grid gap-3 sm:grid-cols-2">
      {cards.map((card, index) => (
        <motion.div
          key={card.label || index}
          className="group relative overflow-hidden rounded-xl p-4"
          style={{
            background: "linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02) 60%, rgba(201,168,76,0.03))",
            border: `1px solid ${GOLD_BORDER}`,
          }}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={
            visible
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 20, scale: 0.95 }
          }
          transition={{
            duration: 0.6,
            delay: index * 0.12,
            ease: [0.16, 1, 0.3, 1],
          }}
          whileHover={{
            y: -3,
            transition: { duration: 0.3, ease: "easeOut" },
          }}
        >
          {/* Hover shimmer */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent" />
          </div>

          {/* Icon */}
          {card.icon && (
            <span className="block text-lg mb-2">{card.icon}</span>
          )}

          {/* Label */}
          {card.label && (
            <h4
              className="text-sm font-semibold tracking-wide"
              style={{ color: LUXURY_GOLD }}
            >
              {card.label}
            </h4>
          )}

          {/* Description */}
          {card.description && (
            <p
              className="mt-1.5 text-xs leading-relaxed"
              style={{ color: "rgba(245, 240, 235, 0.6)" }}
            >
              {card.description}
            </p>
          )}
        </motion.div>
      ))}
    </div>
  );
}