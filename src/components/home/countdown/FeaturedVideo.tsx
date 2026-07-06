"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { LUXURY_GOLD, GOLD_GLOW, GOLD_BORDER } from "./constants";
import type { VideoItem } from "./types/MediaItem";
import { luxuryInteractions, motionPresets } from "./constants/motionPresets";

interface FeaturedVideoProps {
  video: VideoItem;
}

export default function FeaturedVideo({ video }: FeaturedVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const [showEmbed, setShowEmbed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isEmbedUrl = /player\.cloudinary\.com\/embed|youtube\.com\/embed|youtu\.be|vimeo\.com/i.test(video.src);

  const handlePlay = () => {
    if (isEmbedUrl) {
      setShowEmbed(true);
    } else {
      videoRef.current?.play();
    }
    setIsPlaying(true);
    setShowOverlay(false);
  };

  const handlePosterClick = () => {
    handlePlay();
  };

  return (
    <motion.div
      className="relative w-full rounded-2xl overflow-hidden"
      style={{
        border: `1px solid ${GOLD_BORDER}`,
        boxShadow: `0 4px 30px ${GOLD_GLOW}`,
      }}
    >
      <div className="relative aspect-video">
        {isEmbedUrl ? (
          showEmbed ? (
            <iframe
              src={video.src}
              title={video.title || "Video memory"}
              className="h-full w-full"
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage: video.poster ? `url(${video.poster})` : undefined,
                backgroundColor: "rgba(15,15,15,0.9)",
              }}
            />
          )
        ) : (
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            className="w-full h-full object-cover"
            playsInline
            controls={isPlaying}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => {
              setIsPlaying(false);
              setShowOverlay(true);
            }}
          />
        )}

        {/* Play overlay */}
        {showOverlay && !isPlaying && (
          <motion.button
            type="button"
            className="absolute inset-0 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70 focus-visible:ring-inset"
            style={{
              backgroundColor: "rgba(15,15,15,0.4)",
              backdropFilter: "blur(4px)",
            }}
            onClick={handlePosterClick}
            whileHover={{ scale: 1.01, transition: motionPresets.hover }}
            whileTap={luxuryInteractions.tap}
            aria-label={`Play ${video.title || "video memory"}`}
          >
            <motion.div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: "rgba(201, 168, 76, 0.2)",
                border: `2px solid ${LUXURY_GOLD}`,
                boxShadow: `0 0 40px ${GOLD_GLOW}`,
              }}
              whileHover={{ scale: 1.1 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ ...motionPresets.slow, duration: 2, repeat: Infinity }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ color: LUXURY_GOLD, marginLeft: "3px" }}>
                <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
              </svg>
            </motion.div>
          </motion.button>
        )}

        {/* Video info */}
        {video.title && (
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
            <p className="text-sm font-medium text-white">{video.title}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
