"use client";

import NextImage from "next/image";
import { motion } from "framer-motion";
import { LUXURY_GOLD, GOLD_BORDER, GOLD_GLOW, WARM_WHITE } from "./constants";
import { useLuxuryMotion } from "./hooks/useLuxuryMotion";
import type { VideoItem } from "./types/MediaItem";
import { motionPresets } from "./constants/motionPresets";

interface MediaCardProps {
  video: VideoItem;
}

export default function MediaCard({ video }: MediaCardProps) {
  const { slideUp } = useLuxuryMotion({ spring: "LUXURY" });

  return (
    <motion.div
      variants={slideUp}
      initial="hidden"
      animate="visible"
      className="relative rounded-xl overflow-hidden cursor-pointer group"
      style={{
        border: `1px solid ${GOLD_BORDER}`,
        boxShadow: `0 4px 20px rgba(0,0,0,0.3)`,
      }}
      whileHover={{
        y: -4,
        scale: 1.02,
        boxShadow: `0 8px 30px ${GOLD_GLOW}`,
        transition: motionPresets.hover,
      }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video">
        <NextImage
          src={video.poster || video.src}
          alt={video.title || "Memory"}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />

        {/* Play icon */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: "rgba(201, 168, 76, 0.3)",
              border: `1px solid ${LUXURY_GOLD}`,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={LUXURY_GOLD} style={{ marginLeft: "2px" }}>
              <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-3" style={{ backgroundColor: "rgba(15,15,15,0.8)" }}>
        {video.title && (
          <p className="text-xs font-medium truncate" style={{ color: WARM_WHITE }}>
            {video.title}
          </p>
        )}
      </div>
    </motion.div>
  );
}
