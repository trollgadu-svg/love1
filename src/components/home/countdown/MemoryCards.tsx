"use client";

import { motion } from "framer-motion";
import { Image, Play, Mic, Calendar, Heart } from "lucide-react";
import { LUXURY_GOLD, GOLD_BORDER, GOLD_GLOW, WARM_WHITE } from "./constants";
import type { MemoryCard } from "./types/RevealContent";
import { luxuryInteractions, motionPresets } from "./constants/motionPresets";

interface MemoryCardsProps {
  cards?: MemoryCard[];
  visible: boolean;
}

const iconMap: Record<string, React.ElementType> = {
  gallery: Image,
  video: Play,
  voice: Mic,
  timeline: Calendar,
  wishes: Heart,
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      delay: i * 0.15,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
};

export default function MemoryCards({ cards, visible }: MemoryCardsProps) {
  if (!cards || cards.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
      {cards.map((card, i) => {
        const Icon = iconMap[card.type] || Heart;
        return (
          <motion.button
            key={card.type}
            className="flex items-center gap-2.5 px-4 py-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0F]"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.03)",
              border: `1px solid ${GOLD_BORDER}`,
              backdropFilter: "blur(8px)",
            }}
            variants={cardVariants}
            initial="hidden"
            animate={visible ? "visible" : "hidden"}
            custom={i}
            whileHover={{
              y: -2,
              borderColor: `${LUXURY_GOLD}66`,
              boxShadow: `0 4px 16px ${GOLD_GLOW}`,
              transition: motionPresets.hover,
            }}
            whileTap={luxuryInteractions.tap}
            onClick={card.onClick}
            aria-label={card.label}
          >
            <Icon size={14} className="text-[#C9A84C]" />
            <span className="text-xs font-medium" style={{ color: WARM_WHITE }}>
              {card.label}
            </span>
            {card.count !== undefined && (
              <span
                className="text-[10px] px-1.5 py-0.5 rounded-full"
                style={{
                  backgroundColor: `${LUXURY_GOLD}15`,
                  color: LUXURY_GOLD,
                }}
              >
                {card.count}
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
