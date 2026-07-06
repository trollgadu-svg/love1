"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, RotateCcw, Share2 } from "lucide-react";
import { LUXURY_GOLD, GOLD_GLOW } from "./constants";
import { luxuryInteractions, motionPresets } from "./constants/motionPresets";

interface RevealButtonsProps {
  visible: boolean;
  options?: {
    share?: boolean;
    download?: boolean;
    replay?: boolean;
  };
}

const buttonVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.2,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
};

export default function RevealButtons({ visible, options }: RevealButtonsProps) {
  const openMemories = () => {
    document.getElementById("surprise-memories")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const shareSurprise = async () => {
    const shareData = {
      title: document.title || "A LoveVerse Surprise",
      text: "Open this LoveVerse surprise.",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      await navigator.clipboard?.writeText(window.location.href);
    } catch {
      // Sharing can be cancelled by the visitor; no UI interruption needed.
    }
  };

  const downloadSurprise = () => {
    window.print();
  };

  const replaySurprise = () => {
    window.location.reload();
  };

  const buttons = [
    { label: "Open Memories", icon: ArrowRight, primary: true, onClick: openMemories },
    options?.share
      ? { label: "Share Surprise", icon: Share2, primary: false, onClick: shareSurprise }
      : null,
    options?.download
      ? { label: "Download", icon: Download, primary: false, onClick: downloadSurprise }
      : null,
    options?.replay
      ? { label: "Replay", icon: RotateCcw, primary: false, onClick: replaySurprise }
      : null,
  ].filter(Boolean) as Array<{
    label: string;
    icon: typeof ArrowRight;
    primary: boolean;
    onClick: () => void;
  }>;

  return (
    <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
      {buttons.map((btn, i) => (
        <motion.button
          key={btn.label}
          type="button"
          className="group relative inline-flex items-center gap-2.5 px-5 py-3 sm:px-6 rounded-xl text-sm font-semibold tracking-wide overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0F]"
          style={
            btn.primary
              ? {
                  background: `linear-gradient(135deg, ${LUXURY_GOLD}, #B8942E, ${LUXURY_GOLD})`,
                  color: "#0F0F0F",
                  boxShadow: `0 4px 16px ${GOLD_GLOW}`,
                }
              : {
                  backgroundColor: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(201, 168, 76, 0.2)",
                  color: LUXURY_GOLD,
                }
          }
          variants={buttonVariants}
          initial="hidden"
          animate={visible ? "visible" : "hidden"}
          custom={i}
          onClick={btn.onClick}
          whileHover={{
            y: -2,
            boxShadow: btn.primary
              ? `0 8px 24px ${GOLD_GLOW}`
              : "0 4px 16px rgba(201, 168, 76, 0.1)",
            transition: motionPresets.hover,
          }}
          whileTap={luxuryInteractions.tap}
        >
          {btn.primary && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)`,
                transform: "skewX(-20deg)",
              }}
              animate={{ x: ["-100%", "200%"] }}
              transition={{ ...motionPresets.slow, duration: 3, repeat: Infinity, delay: 1 }}
            />
          )}
          <span className="relative z-10">{btn.label}</span>
          <btn.icon
            size={14}
            className="relative z-10 group-hover:translate-x-0.5 transition-transform"
          />
        </motion.button>
      ))}
    </div>
  );
}
