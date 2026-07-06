"use client";

import { useMemo, useState, useRef } from "react";
import { motion } from "framer-motion";
import { LUXURY_GOLD, GOLD_BORDER, WARM_WHITE } from "./constants";
import type { VoiceMessage } from "./types/MediaItem";
import { createSeededRandom, seededRange } from "./utils/deterministic";
import { motionPresets } from "./constants/motionPresets";

interface VoiceMessageCardProps {
  message: VoiceMessage;
}

function Waveform({ bars, isPlaying }: { bars: number[]; isPlaying: boolean }) {
  return (
    <div className="flex items-center gap-[2px] h-8">
      {bars.map((bar, i) => (
        <motion.div
          key={i}
          className="w-[3px] rounded-full"
          style={{
            backgroundColor: isPlaying ? LUXURY_GOLD : `${LUXURY_GOLD}66`,
            minHeight: "2px",
          }}
          animate={
            isPlaying
              ? {
                  height: [bar * 0.3, bar, bar * 0.3],
                }
              : { height: bar * 0.3 }
          }
          transition={{
            duration: 0.6 + (i % 5) * 0.1,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function VoiceMessageCard({ message }: VoiceMessageCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const bars = useMemo(() => {
    if (message.waveform?.length) return message.waveform;

    const random = createSeededRandom(`voice-waveform-${message.id || message.src}`);
    return Array.from({ length: 48 }, () => seededRange(random, 8, 24));
  }, [message.id, message.src, message.waveform]);

  const handleToggle = () => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      audioRef.current?.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <motion.div
      className="flex items-center gap-4 p-4 rounded-xl"
      style={{
        backgroundColor: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(201, 168, 76, 0.15)",
      }}
      whileHover={{
        y: -2,
        borderColor: "rgba(201, 168, 76, 0.3)",
        transition: motionPresets.hover,
      }}
    >
      <audio ref={audioRef} src={message.src} onEnded={() => setIsPlaying(false)} />

      {/* Play button */}
      <motion.button
        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
        style={{
          backgroundColor: "rgba(201, 168, 76, 0.15)",
          border: `1px solid ${GOLD_BORDER}`,
        }}
        onClick={handleToggle}
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill={LUXURY_GOLD}>
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill={LUXURY_GOLD} style={{ marginLeft: "2px" }}>
            <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
          </svg>
        )}
      </motion.button>

      {/* Waveform */}
      <div className="flex-1 min-w-0">
        <Waveform bars={bars} isPlaying={isPlaying} />
      </div>

      {/* Info */}
      <div className="text-right flex-shrink-0">
        {message.title && (
          <p className="text-xs font-medium truncate" style={{ color: WARM_WHITE }}>
            {message.title}
          </p>
        )}
        {message.duration && (
          <p className="text-[10px]" style={{ color: "rgba(245,240,235,0.4)" }}>
            {Math.floor(message.duration / 60)}:{(message.duration % 60).toString().padStart(2, "0")}
          </p>
        )}
      </div>
    </motion.div>
  );
}
