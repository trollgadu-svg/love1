"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE } from "./constants";
import { useLuxuryMotion } from "./hooks/useLuxuryMotion";
import { MEDIA_SECTION_BADGE, MEDIA_SECTION_HEADING, MEDIA_SECTION_DESCRIPTION } from "./constants/mediaConfig";
import FeaturedVideo from "./FeaturedVideo";
import VoiceMessageSection from "./VoiceMessageSection";
import MediaGrid from "./MediaGrid";
import type { VideoItem, VoiceMessage, MediaCollection } from "./types/MediaItem";

interface LuxuryMediaSectionProps {
  visible: boolean;
  media: MediaCollection;
}

export default function LuxuryMediaSection({ visible, media }: LuxuryMediaSectionProps) {
  const { slideUp, stagger } = useLuxuryMotion({ spring: "LUXURY" });

  if (!visible) return null;

  return (
    <div className="w-full">
      {/* Section Header */}
      <motion.div
        className="flex flex-col items-center lg:items-start gap-3 mb-12"
        variants={slideUp}
        initial="hidden"
        animate={visible ? "visible" : "hidden"}
      >
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{
            backgroundColor: "rgba(201, 168, 76, 0.08)",
            border: "1px solid rgba(201, 168, 76, 0.2)",
          }}
        >
          <span className="text-[11px] font-semibold tracking-[0.08em] uppercase" style={{ color: LUXURY_GOLD }}>
            {MEDIA_SECTION_BADGE}
          </span>
        </div>

        <h3
          className="font-serif text-[clamp(1.5rem,3vw,2.2rem)] font-bold leading-[1.1]"
          style={{ color: WARM_WHITE }}
        >
          {MEDIA_SECTION_HEADING}
        </h3>

        <p className="text-sm font-light" style={{ color: "rgba(245,240,235,0.5)" }}>
          {MEDIA_SECTION_DESCRIPTION}
        </p>
      </motion.div>

      {/* Featured Video */}
      {media.videos.length > 0 && (
        <motion.div variants={stagger} initial="hidden" animate={visible ? "visible" : "hidden"}>
          <FeaturedVideo video={media.videos[0]} />
        </motion.div>
      )}

      {/* Voice Messages */}
      {media.voiceMessages.length > 0 && (
        <motion.div
          className="mt-16"
          variants={stagger}
          initial="hidden"
          animate={visible ? "visible" : "hidden"}
        >
          <VoiceMessageSection messages={media.voiceMessages} />
        </motion.div>
      )}

      {/* Media Grid */}
      {media.videos.length > 1 && (
        <motion.div
          className="mt-16"
          variants={stagger}
          initial="hidden"
          animate={visible ? "visible" : "hidden"}
        >
          <MediaGrid videos={media.videos.slice(1)} />
        </motion.div>
      )}
    </div>
  );
}