"use client";

import { motion, LayoutGroup } from "framer-motion";
import { Image, Play, Mic, Calendar, Heart } from "lucide-react";
import { LUXURY_GOLD, GOLD_BORDER, GOLD_GLOW } from "./constants";
import type { MemoryTab } from "./types/MemoryExperience";
import { luxuryInteractions, motionPresets } from "./constants/motionPresets";

interface MemoryTabsProps {
  activeTab: MemoryTab;
  onTabChange: (tab: MemoryTab) => void;
  availableTabs: MemoryTab[];
}

const tabConfig: Record<MemoryTab, { label: string; icon: React.ComponentType<{ size?: number; className?: string }> }> = {
  gallery: { label: "Gallery", icon: Image },
  timeline: { label: "Timeline", icon: Calendar },
  videos: { label: "Videos", icon: Play },
  voice: { label: "Voice", icon: Mic },
  wishes: { label: "Wishes", icon: Heart },
};

export default function MemoryTabs({ activeTab, onTabChange, availableTabs }: MemoryTabsProps) {
  return (
    <LayoutGroup id="memory-tabs">
      <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
        {availableTabs.map((tab) => {
          const config = tabConfig[tab];
          const IconComponent = config.icon;
          const isActive = activeTab === tab;
          return (
            <motion.button
              key={tab}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0F]"
              style={{
                backgroundColor: isActive ? `${LUXURY_GOLD}15` : "rgba(255,255,255,0.03)",
                border: `1px solid ${isActive ? `${LUXURY_GOLD}44` : GOLD_BORDER}`,
                color: isActive ? LUXURY_GOLD : "rgba(245,240,235,0.6)",
              }}
              onClick={() => onTabChange(tab)}
              whileHover={{ y: -1, transition: motionPresets.hover }}
              whileTap={luxuryInteractions.tap}
              layout
            >
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-xl"
                  layoutId="active-tab"
                  style={{
                    background: `radial-gradient(ellipse at 50% 0%, ${GOLD_GLOW} 0%, transparent 70%)`,
                  }}
                  transition={motionPresets.hover}
                />
              )}
              <IconComponent size={14} className="relative z-10" />
              <span className="relative z-10">{config.label}</span>
            </motion.button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}