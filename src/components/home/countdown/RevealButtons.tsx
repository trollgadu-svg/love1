"use client";

import { motion } from "framer-motion";
import { RotateCcw, Share2, Download } from "lucide-react";

interface RevealButtonsProps {
  visible: boolean;
  options?: {
    share?: boolean;
    download?: boolean;
    replay?: boolean;
  };
}

export default function RevealButtons({ options, visible }: RevealButtonsProps) {
  if (!options) return null;

  const actions = [
    { label: "Replay", icon: RotateCcw, show: true },
    { label: "Share", icon: Share2, show: options.share },
    { label: "Download", icon: Download, show: options.download },
  ].filter((action) => action.show);

  if (!actions.length) return null;

  return (
    <motion.div
      className="flex flex-wrap items-center gap-3"
      initial={{ opacity: 0, y: 16 }}
      animate={
        visible
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 16 }
      }
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
    >
      {actions.map((action, index) => (
        <motion.button
          key={action.label}
          type="button"
          className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70"
          style={
            index === 0
              ? {
                  background: "linear-gradient(135deg, #C9A84C, #B8942E, #C9A84C)",
                  color: "#0F0F0F",
                  boxShadow: "0 4px 16px rgba(201,168,76,0.2)",
                }
              : {
                  backgroundColor: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(201,168,76,0.2)",
                  color: "#C9A84C",
                }
          }
          whileHover={{
            y: -3,
            boxShadow: "0 8px 28px rgba(201,168,76,0.35), 0 0 40px rgba(201,168,76,0.1)",
          }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Shimmer overlay for primary button */}
          {index === 0 && (
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
                backgroundSize: "200% 100%",
                animation: "gold-shimmer-hover 1.5s ease-in-out infinite",
              }}
            />
          )}
          <action.icon size={15} />
          <span className="relative z-10">{action.label}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}