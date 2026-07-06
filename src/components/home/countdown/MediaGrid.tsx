"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, GOLD_BORDER, GOLD_GLOW } from "./constants";
import { useLuxuryMotion } from "./hooks/useLuxuryMotion";
import MediaCard from "./MediaCard";
import type { VideoItem } from "./types/MediaItem";

interface MediaGridProps {
  videos: VideoItem[];
}

export default function MediaGrid({ videos }: MediaGridProps) {
  const { slideUp } = useLuxuryMotion({ spring: "LUXURY" });

  return (
    <motion.section variants={slideUp} initial="hidden" animate="visible">
      <h4
        className="font-serif text-lg font-semibold mb-6"
        style={{ color: "rgba(245,240,235,0.8)" }}
      >
        More Memories
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos.map((video) => (
          <MediaCard key={video.id} video={video} />
        ))}
      </div>
    </motion.section>
  );
}