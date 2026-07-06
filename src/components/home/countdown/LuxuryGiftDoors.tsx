"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, GOLD_BORDER } from "./constants";
import { RevealPhase } from "./types/RevealState";
import { motionPresets } from "./constants/motionPresets";

interface LuxuryGiftDoorsProps {
  phase: RevealPhase;
  children?: React.ReactNode;
}

export default function LuxuryGiftDoors({ phase, children }: LuxuryGiftDoorsProps) {
  const isOpening = phase === RevealPhase.BOX_OPENING ||
    phase === RevealPhase.LIGHT_BLOOM ||
    phase === RevealPhase.READY_FOR_PHASE_2B;

  const isAfter = phase === RevealPhase.LIGHT_BLOOM ||
    phase === RevealPhase.READY_FOR_PHASE_2B;

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-2xl"
      style={{
        perspective: "1200px",
        background: "linear-gradient(145deg, rgba(38, 34, 28, 0.98), rgba(17, 17, 17, 0.99) 54%, rgba(9, 9, 9, 1))",
        border: `1px solid ${GOLD_BORDER}`,
        boxShadow: "0 24px 70px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255, 238, 178, 0.2), inset 0 -24px 44px rgba(0,0,0,0.28)",
      }}
    >
      <div
        className="absolute inset-x-4 top-3 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,238,178,0.45), transparent)",
        }}
      />

      {/* Left door */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1/2 z-20 origin-left"
        style={{
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
          backgroundColor: "rgba(20, 20, 20, 0.98)",
          borderRight: `0.5px solid ${GOLD_BORDER}`,
          borderTopLeftRadius: "16px",
          borderBottomLeftRadius: "16px",
        }}
        animate={
          isOpening
            ? {
                rotateY: -110,
                opacity: isAfter ? 0.3 : 1,
              }
            : {
                rotateY: 0,
                opacity: 1,
              }
        }
        transition={motionPresets.hover}
      >
        {/* Embossed pattern */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <div
            className="w-12 h-12 rounded-full border-2"
            style={{ borderColor: LUXURY_GOLD }}
          />
        </div>
      </motion.div>

      {/* Right door */}
      <motion.div
        className="absolute right-0 top-0 bottom-0 w-1/2 z-20 origin-right"
        style={{
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
          backgroundColor: "rgba(20, 20, 20, 0.98)",
          borderLeft: `0.5px solid ${GOLD_BORDER}`,
          borderTopRightRadius: "16px",
          borderBottomRightRadius: "16px",
        }}
        animate={
          isOpening
            ? {
                rotateY: 110,
                opacity: isAfter ? 0.3 : 1,
              }
            : {
                rotateY: 0,
                opacity: 1,
              }
        }
        transition={motionPresets.hover}
      >
        {/* Embossed pattern */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <div
            className="w-12 h-12 rounded-full border-2"
            style={{ borderColor: LUXURY_GOLD }}
          />
        </div>
      </motion.div>

      {/* Interior content - children (light bloom, particles, etc) */}
      {children}
    </div>
  );
}
