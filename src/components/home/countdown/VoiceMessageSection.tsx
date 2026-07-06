"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, GOLD_BORDER, GOLD_GLOW } from "./constants";
import { useLuxuryMotion } from "./hooks/useLuxuryMotion";
import VoiceMessageCard from "./VoiceMessageCard";
import type { VoiceMessage } from "./types/MediaItem";

interface VoiceMessageSectionProps {
  messages: VoiceMessage[];
}

export default function VoiceMessageSection({ messages }: VoiceMessageSectionProps) {
  const { slideUp } = useLuxuryMotion({ spring: "LUXURY" });

  return (
    <motion.section variants={slideUp} initial="hidden" animate="visible">
      <h4
        className="font-serif text-lg font-semibold mb-6"
        style={{ color: "rgba(245,240,235,0.8)" }}
      >
        Voice Messages
      </h4>

      <div className="flex flex-col gap-4">
        {messages.map((msg) => (
          <VoiceMessageCard key={msg.id} message={msg} />
        ))}
      </div>
    </motion.section>
  );
}